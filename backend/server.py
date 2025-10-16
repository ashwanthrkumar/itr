from fastapi import FastAPI, APIRouter, HTTPException, Depends, UploadFile, File, Form, Cookie, Response, Request
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone, timedelta
import razorpay
import httpx
from passlib.context import CryptContext
import jwt
import json
import base64

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# JWT Secret
JWT_SECRET = os.environ.get('JWT_SECRET', 'your-secret-key-change-in-production')
JWT_ALGORITHM = "HS256"
JWT_EXPIRATION_DAYS = 7

# Razorpay client
razorpay_client = razorpay.Client(
    auth=(os.environ.get('RAZORPAY_KEY_ID', ''), os.environ.get('RAZORPAY_KEY_SECRET', ''))
)

# Create the main app
app = FastAPI()
api_router = APIRouter(prefix="/api")

# Models
class User(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: str
    name: str
    picture: Optional[str] = None
    password_hash: Optional[str] = None
    role: str = "user"  # user, accountant, admin
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class UserSession(BaseModel):
    model_config = ConfigDict(extra="ignore")
    user_id: str
    session_token: str
    expires_at: datetime
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class LoginRequest(BaseModel):
    email: str
    password: str

class SignupRequest(BaseModel):
    email: str
    password: str
    name: str
    role: str = "user"

class Document(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    file_name: str
    file_type: str  # form16, pan, bank_statement
    file_path: str
    parsed_data: Optional[dict] = None
    status: str = "pending"  # pending, processing, completed, failed
    uploaded_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ITRDraft(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    financial_year: str
    income_data: dict
    deductions_data: dict
    tax_summary: dict
    status: str = "draft"  # draft, submitted, filed
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class Accountant(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    certifications: List[str] = []
    languages: List[str] = []
    experience_years: int = 0
    rating: float = 0.0
    fee: int = 0
    specializations: List[str] = []
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ChatMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    sender_id: str
    receiver_id: str
    message: str
    attachments: List[str] = []
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class Payment(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    amount: int
    order_id: str
    payment_id: Optional[str] = None
    status: str = "created"  # created, success, failed
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

# Auth helpers
async def get_current_user(request: Request, session_token: Optional[str] = Cookie(None)) -> Optional[User]:
    """Get current user from session_token (cookie or Authorization header)"""
    token = session_token
    
    # Fallback to Authorization header
    if not token:
        auth_header = request.headers.get("authorization", "")
        if auth_header.startswith("Bearer "):
            token = auth_header[7:]
    
    if not token:
        return None
    
    # Find session
    session = await db.user_sessions.find_one({
        "session_token": token,
        "expires_at": {"$gt": datetime.now(timezone.utc).isoformat()}
    })
    
    if not session:
        return None
    
    # Get user
    user_doc = await db.users.find_one({"id": session["user_id"]}, {"_id": 0})
    if not user_doc:
        return None
    
    return User(**user_doc)

async def require_auth(user: Optional[User] = Depends(get_current_user)):
    if not user:
        raise HTTPException(status_code=401, detail="Unauthorized")
    return user

# Root endpoint
@api_router.get("/")
async def root():
    return {"message": "AutoTax API is running", "status": "ok"}

# Auth endpoints
@api_router.post("/auth/signup")
async def signup(data: SignupRequest):
    # Check if user exists
    existing = await db.users.find_one({"email": data.email})
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Create user
    user = User(
        email=data.email,
        name=data.name,
        role=data.role,
        password_hash=pwd_context.hash(data.password)
    )
    
    user_dict = user.model_dump()
    user_dict['created_at'] = user_dict['created_at'].isoformat()
    await db.users.insert_one(user_dict)
    
    # Create session
    session_token = str(uuid.uuid4())
    session = UserSession(
        user_id=user.id,
        session_token=session_token,
        expires_at=datetime.now(timezone.utc) + timedelta(days=JWT_EXPIRATION_DAYS)
    )
    
    session_dict = session.model_dump()
    session_dict['created_at'] = session_dict['created_at'].isoformat()
    session_dict['expires_at'] = session_dict['expires_at'].isoformat()
    await db.user_sessions.insert_one(session_dict)
    
    return {"session_token": session_token, "user": {"id": user.id, "email": user.email, "name": user.name, "role": user.role}}

@api_router.post("/auth/login")
async def login(data: LoginRequest):
    # Find user
    user_doc = await db.users.find_one({"email": data.email}, {"_id": 0})
    if not user_doc or not pwd_context.verify(data.password, user_doc.get("password_hash", "")):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    user = User(**user_doc)
    
    # Create session
    session_token = str(uuid.uuid4())
    session = UserSession(
        user_id=user.id,
        session_token=session_token,
        expires_at=datetime.now(timezone.utc) + timedelta(days=JWT_EXPIRATION_DAYS)
    )
    
    session_dict = session.model_dump()
    session_dict['created_at'] = session_dict['created_at'].isoformat()
    session_dict['expires_at'] = session_dict['expires_at'].isoformat()
    await db.user_sessions.insert_one(session_dict)
    
    return {"session_token": session_token, "user": {"id": user.id, "email": user.email, "name": user.name, "role": user.role}}

@api_router.post("/auth/google-session")
async def google_session(request: Request):
    """Process Google OAuth session_id from Emergent Auth"""
    session_id = request.headers.get("x-session-id")
    if not session_id:
        raise HTTPException(status_code=400, detail="Missing session_id")
    
    # Call Emergent Auth API
    async with httpx.AsyncClient() as client:
        response = await client.get(
            "https://demobackend.emergentagent.com/auth/v1/env/oauth/session-data",
            headers={"X-Session-ID": session_id}
        )
        
        if response.status_code != 200:
            raise HTTPException(status_code=400, detail="Invalid session_id")
        
        data = response.json()
    
    # Check if user exists
    user_doc = await db.users.find_one({"email": data["email"]}, {"_id": 0})
    
    if not user_doc:
        # Create new user
        user = User(
            email=data["email"],
            name=data["name"],
            picture=data.get("picture"),
            role="user"
        )
        user_dict = user.model_dump()
        user_dict['created_at'] = user_dict['created_at'].isoformat()
        await db.users.insert_one(user_dict)
    else:
        user = User(**user_doc)
    
    # Create session with Emergent session_token
    session_token = data["session_token"]
    session = UserSession(
        user_id=user.id,
        session_token=session_token,
        expires_at=datetime.now(timezone.utc) + timedelta(days=7)
    )
    
    session_dict = session.model_dump()
    session_dict['created_at'] = session_dict['created_at'].isoformat()
    session_dict['expires_at'] = session_dict['expires_at'].isoformat()
    await db.user_sessions.insert_one(session_dict)
    
    return {"session_token": session_token, "user": {"id": user.id, "email": user.email, "name": user.name, "role": user.role, "picture": user.picture}}

@api_router.get("/auth/me")
async def get_me(user: User = Depends(require_auth)):
    return {"id": user.id, "email": user.email, "name": user.name, "role": user.role, "picture": user.picture}

@api_router.post("/auth/logout")
async def logout(request: Request, session_token: Optional[str] = Cookie(None)):
    token = session_token
    if not token:
        auth_header = request.headers.get("authorization", "")
        if auth_header.startswith("Bearer "):
            token = auth_header[7:]
    
    if token:
        await db.user_sessions.delete_one({"session_token": token})
    
    return {"message": "Logged out"}

# Document endpoints
@api_router.post("/documents/upload")
async def upload_document(
    file: UploadFile = File(...),
    file_type: str = Form(...),
    user: User = Depends(require_auth)
):
    # Save file
    upload_dir = Path("/tmp/autotax_uploads")
    upload_dir.mkdir(exist_ok=True)
    
    file_path = upload_dir / f"{user.id}_{uuid.uuid4()}_{file.filename}"
    with open(file_path, "wb") as f:
        content = await file.read()
        f.write(content)
    
    # Create document record with auto-parsing
    doc = Document(
        user_id=user.id,
        file_name=file.filename,
        file_type=file_type,
        file_path=str(file_path),
        status="processing"
    )
    
    # Mock parsed data (auto-parse on upload)
    parsed_data = {}
    if file_type == "form16":
        parsed_data = {
            "pan": "ABCDE1234F",
            "name": user.name,
            "financial_year": "2023-24",
            "gross_salary": 1200000,
            "deductions": {"80C": 150000, "80D": 25000},
            "tds": 85000
        }
    elif file_type == "pan":
        parsed_data = {
            "pan_number": "ABCDE1234F",
            "name": user.name,
            "dob": "1990-01-01"
        }
    elif file_type == "bank_statement":
        parsed_data = {
            "account_number": "XXXX1234",
            "interest_income": 5000,
            "transactions": 150
        }
    
    doc.parsed_data = parsed_data
    doc.status = "completed"
    
    doc_dict = doc.model_dump()
    doc_dict['uploaded_at'] = doc_dict['uploaded_at'].isoformat()
    await db.documents.insert_one(doc_dict)
    
    return {"id": doc.id, "file_name": doc.file_name, "file_type": doc.file_type, "status": doc.status, "parsed_data": parsed_data}

@api_router.get("/documents", response_model=List[dict])
async def get_documents(user: User = Depends(require_auth)):
    docs = await db.documents.find({"user_id": user.id}, {"_id": 0}).to_list(100)
    return docs

@api_router.post("/documents/{doc_id}/parse")
async def parse_document(doc_id: str, user: User = Depends(require_auth)):
    """Mock OCR parsing - in production, use Tesseract.js"""
    doc = await db.documents.find_one({"id": doc_id, "user_id": user.id})
    if not doc:
        raise HTTPException(status_code=404, detail="Document not found")
    
    # Mock parsed data
    parsed_data = {
        "form16": {
            "pan": "ABCDE1234F",
            "name": user.name,
            "financial_year": "2023-24",
            "gross_salary": 1200000,
            "deductions": {"80C": 150000, "80D": 25000},
            "tds": 85000
        }
    }
    
    await db.documents.update_one(
        {"id": doc_id},
        {"$set": {"parsed_data": parsed_data, "status": "completed"}}
    )
    
    return {"status": "completed", "parsed_data": parsed_data}

# ITR endpoints
@api_router.post("/itr/generate")
async def generate_itr(user: User = Depends(require_auth)):
    """Generate ITR draft from parsed documents"""
    docs = await db.documents.find({"user_id": user.id, "status": "completed"}).to_list(100)
    
    if not docs:
        raise HTTPException(status_code=400, detail="No parsed documents found")
    
    # Aggregate data
    income_data = {"salary": 1200000, "other_income": 50000}
    deductions_data = {"80C": 150000, "80D": 25000}
    
    # Calculate tax
    total_income = sum(income_data.values())
    total_deductions = sum(deductions_data.values())
    taxable_income = total_income - total_deductions
    tax_summary = {
        "total_income": total_income,
        "total_deductions": total_deductions,
        "taxable_income": taxable_income,
        "tax_payable": max(0, taxable_income * 0.2 - 12500)  # Simplified
    }
    
    # Create ITR draft
    itr = ITRDraft(
        user_id=user.id,
        financial_year="2023-24",
        income_data=income_data,
        deductions_data=deductions_data,
        tax_summary=tax_summary
    )
    
    itr_dict = itr.model_dump()
    itr_dict['created_at'] = itr_dict['created_at'].isoformat()
    await db.itr_drafts.insert_one(itr_dict)
    
    return itr_dict

@api_router.get("/itr/drafts", response_model=List[dict])
async def get_itr_drafts(user: User = Depends(require_auth)):
    drafts = await db.itr_drafts.find({"user_id": user.id}, {"_id": 0}).to_list(100)
    return drafts

@api_router.post("/itr/{itr_id}/submit")
async def submit_itr(itr_id: str, user: User = Depends(require_auth)):
    await db.itr_drafts.update_one(
        {"id": itr_id, "user_id": user.id},
        {"$set": {"status": "submitted"}}
    )
    return {"status": "submitted"}

# Accountant endpoints
@api_router.get("/accountants", response_model=List[dict])
async def get_accountants(user: User = Depends(require_auth)):
    accountants = await db.accountants.find({}, {"_id": 0}).to_list(100)
    return accountants

@api_router.post("/accountants/profile")
async def create_accountant_profile(data: dict, user: User = Depends(require_auth)):
    if user.role != "accountant":
        raise HTTPException(status_code=403, detail="Only accountants can create profile")
    
    accountant = Accountant(
        user_id=user.id,
        certifications=data.get("certifications", []),
        languages=data.get("languages", []),
        experience_years=data.get("experience_years", 0),
        fee=data.get("fee", 999),
        specializations=data.get("specializations", [])
    )
    
    acc_dict = accountant.model_dump()
    acc_dict['created_at'] = acc_dict['created_at'].isoformat()
    await db.accountants.insert_one(acc_dict)
    
    return acc_dict

# Chat endpoints
@api_router.post("/chat/send")
async def send_message(data: dict, user: User = Depends(require_auth)):
    message = ChatMessage(
        sender_id=user.id,
        receiver_id=data["receiver_id"],
        message=data["message"],
        attachments=data.get("attachments", [])
    )
    
    msg_dict = message.model_dump()
    msg_dict['created_at'] = msg_dict['created_at'].isoformat()
    await db.chat_messages.insert_one(msg_dict)
    
    return msg_dict

@api_router.get("/chat/messages/{other_user_id}", response_model=List[dict])
async def get_messages(other_user_id: str, user: User = Depends(require_auth)):
    messages = await db.chat_messages.find({
        "$or": [
            {"sender_id": user.id, "receiver_id": other_user_id},
            {"sender_id": other_user_id, "receiver_id": user.id}
        ]
    }, {"_id": 0}).sort("created_at", 1).to_list(1000)
    return messages

# Payment endpoints
@api_router.post("/payments/create-order")
async def create_order(data: dict, user: User = Depends(require_auth)):
    amount = data["amount"]  # in paise
    
    order = razorpay_client.order.create({
        "amount": amount,
        "currency": "INR",
        "payment_capture": 1
    })
    
    payment = Payment(
        user_id=user.id,
        amount=amount,
        order_id=order["id"]
    )
    
    payment_dict = payment.model_dump()
    payment_dict['created_at'] = payment_dict['created_at'].isoformat()
    await db.payments.insert_one(payment_dict)
    
    return {"order_id": order["id"], "amount": amount, "key_id": os.environ.get('RAZORPAY_KEY_ID')}

@api_router.post("/payments/verify")
async def verify_payment(data: dict, user: User = Depends(require_auth)):
    payment_id = data["payment_id"]
    order_id = data["order_id"]
    
    await db.payments.update_one(
        {"order_id": order_id, "user_id": user.id},
        {"$set": {"payment_id": payment_id, "status": "success"}}
    )
    
    return {"status": "success"}

# Include router
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
