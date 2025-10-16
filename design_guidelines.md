{
  "meta": {
    "product": "AutoTax",
    "tagline": "Automated ITR filing and trusted accountant connections",
    "app_type": "Fintech web app (tax filing, document parsing, marketplace, dashboards)",
    "target_users": [
      "Salaried employees (simple ITR)",
      "Freelancers/consultants with multiple income sources",
      "Certified accountants (seeking verified leads)"
    ],
    "primary_success_actions": [
      "User signs up and uploads Form 16/PAN/bank statements",
      "AI parses docs and pre-fills ITR draft",
      "User completes payment (₹499–₹999) and submits filing or connects to accountant",
      "Accountant accepts case, chats, and finalizes filing"
    ],
    "brand_personality": ["professional", "trustworthy", "modern", "accessible", "friendly"]
  },

  "design_personality": {
    "style_mix": "Swiss grid discipline + soft fintech minimalism + light glass accents",
    "layout_style": ["Asymmetrical Layout", "Grid Layout", "Bento Grid Layout on dashboard"],
    "tone": "Reassuring, efficient, no-jargon. Numbers first, clutter last.",
    "iconography": "Use lucide-react icons only. Avoid emoji."
  },

  "typography": {
    "font_pairs": {
      "display_headings": "Space Grotesk (600–700)",
      "body_ui": "Karla (400–600)",
      "numeric_mono_optional": "Roboto Mono (500) for amounts, TAN/PAN snippets"
    },
    "google_fonts_import": "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700&family=Karla:wght@400;500;600;700&family=Roboto+Mono:wght@500&display=swap",
    "text_scale": {
      "h1": "text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.1]",
      "h2": "text-base md:text-lg font-semibold tracking-[-0.01em]",
      "h3": "text-lg md:text-xl font-semibold",
      "body": "text-sm md:text-base leading-7",
      "small": "text-xs md:text-sm text-muted-foreground"
    }
  },

  "color_system": {
    "description": "Calm fintech neutrals with ocean blue primary and eucalyptus accent. Pastel gradients only for hero/section backgrounds.",
    "brand_palette": {
      "primary": {"hex": "#155E75", "hsl": "197 67% 28%", "usage": "buttons, links, key highlights"},
      "primary-600": "#1B6DAE",
      "accent": {"hex": "#1A9E8C", "hsl": "170 70% 36%", "usage": "success, positive actions, upload states"},
      "surface": {"hex": "#F7F7F5", "hsl": "60 10% 96%", "usage": "app background"},
      "ink": {"hex": "#0F172A", "hsl": "222 47% 11%", "usage": "primary text"},
      "muted": {"hex": "#EEF2F6", "hsl": "210 30% 95%", "usage": "cards, chips, separators"},
      "warning": "#B7791F",
      "error": "#D64646",
      "success": "#1C9C6B",
      "info": "#0EA5E9"
    },
    "charts": ["#1B6DAE", "#1A9E8C", "#F59E0B", "#14B8A6", "#64748B"],
    "css_tokens_to_add": {
      ":root": [
        "--brand-primary: 197 67% 28%",
        "--brand-primary-fg: 0 0% 100%",
        "--brand-accent: 170 70% 36%",
        "--brand-surface: 60 10% 96%",
        "--brand-ink: 222 47% 11%",
        "--brand-muted: 210 30% 95%",
        "--brand-warning: 37 72% 42%",
        "--brand-error: 0 64% 56%",
        "--brand-success: 156 70% 36%",
        "--ring: var(--brand-primary)",
        "--radius-sm: 6px",
        "--radius-md: 10px",
        "--radius-lg: 16px",
        "--shadow-sm: 0 1px 2px rgba(16,24,40,.06)",
        "--shadow-md: 0 8px 24px rgba(16,24,40,.08)",
        "--shadow-lg: 0 24px 48px rgba(16,24,40,.12)"
      ]
    }
  },

  "gradients_and_texture": {
    "hero_background": "linear-gradient(135deg, #EBF3FF 0%, #EAF7F3 50%, #FFF7E8 100%)",
    "accent_strip": "linear-gradient(90deg, #DCF2FF 0%, #E5FBF6 100%)",
    "noise_css": "background-image: url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"300\" height=\"300\"><filter id=\"n\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.8\" numOctaves=\"4\" stitchTiles=\"stitch\"/></filter><rect width=\"100%\" height=\"100%\" filter=\"url(%23n)\" opacity=\"0.03\"/></svg>');",
    "rules": [
      "Only use mild gradients on section wrappers (hero, separators)",
      "Never on body text blocks, tables, or forms",
      "Ensure gradient area < 20% viewport at any time (else switch to solid)"
    ]
  },

  "buttons": {
    "shape": "Professional / Corporate",
    "tokens": {
      "--btn-radius": "10px",
      "--btn-shadow": "var(--shadow-sm)",
      "--btn-motion": "150ms cubic-bezier(0.2,0.8,0.2,1)"
    },
    "variants": {
      "primary": "bg-[hsl(var(--brand-primary))] text-white hover:bg-[#1B6DAE] focus-visible:ring-2 focus-visible:ring-[hsl(var(--brand-primary))]",
      "secondary": "bg-white text-[hsl(var(--brand-primary))] border border-[hsl(var(--brand-primary))]/20 hover:border-[hsl(var(--brand-primary))]/40",
      "ghost": "bg-transparent text-[hsl(var(--brand-primary))] hover:bg-[hsl(var(--brand-muted))]"
    },
    "sizes": {
      "sm": "h-9 px-4",
      "md": "h-11 px-5",
      "lg": "h-12 px-6"
    },
    "micro_interactions": [
      "Hover: slight translate-y-[-1px] + shadow-md (exclude transform from transition-all; use transition-colors, transition-opacity only)",
      "Active: scale-95",
      "Focus: 2px visible ring"
    ]
  },

  "grid_and_spacing": {
    "container": "mx-auto px-4 sm:px-6 lg:px-8 max-w-[1200px]",
    "grid": {
      "landing": "grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-8",
      "two_col_sidebar": "grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6",
      "bento_dashboard": "grid grid-cols-1 md:grid-cols-6 gap-4 md:gap-6"
    },
    "spacing": "Use 2–3x generous spacing. Section vertical padding: py-16 md:py-24. Card padding: p-5 md:p-6."
  },

  "components": {
    "shadcn_paths": {
      "button": "./components/ui/button",
      "input": "./components/ui/input",
      "textarea": "./components/ui/textarea",
      "badge": "./components/ui/badge",
      "card": "./components/ui/card",
      "tabs": "./components/ui/tabs",
      "table": "./components/ui/table",
      "dialog": "./components/ui/dialog",
      "drawer": "./components/ui/drawer",
      "dropdown": "./components/ui/dropdown-menu",
      "select": "./components/ui/select",
      "popover": "./components/ui/popover",
      "calendar": "./components/ui/calendar",
      "progress": "./components/ui/progress",
      "hover_card": "./components/ui/hover-card",
      "accordion": "./components/ui/accordion",
      "sheet": "./components/ui/sheet",
      "skeleton": "./components/ui/skeleton",
      "switch": "./components/ui/switch",
      "sonner": "/app/frontend/src/components/ui/sonner.jsx"
    },
    "new_components_to_create": [
      {
        "name": "Dropzone",
        "path": "./components/dropzone.jsx",
        "export": "named",
        "purpose": "Drag & drop upload for Form 16, PAN, bank statements",
        "notes": "Use react-dropzone. Show file type badges, size, and status with Progress."
      },
      {
        "name": "ParseSummary",
        "path": "./components/parse-summary.jsx",
        "export": "named",
        "purpose": "AI parsing result summary with tabs (Income, Deductions, Tax, Flags)",
        "notes": "Use Tabs + Table + Badge. Surface anomalies with error/warning tokens."
      },
      {
        "name": "ITRViewer",
        "path": "./components/itr-viewer.jsx",
        "export": "named",
        "purpose": "Split view: PDF viewer + checklist + approve CTA",
        "notes": "Use Resizable + ScrollArea; pdf via react-pdf."
      },
      {
        "name": "AccountantCard",
        "path": "./components/accountant-card.jsx",
        "export": "named",
        "purpose": "Marketplace card with rating, languages, fee, badges",
        "notes": "Hover lift, quick actions (View, Chat, Book)."
      },
      {
        "name": "ChatMessage",
        "path": "./components/chat-message.jsx",
        "export": "named",
        "purpose": "Message bubble variants (user, accountant, system)",
        "notes": "Time, read state, attachments previews."
      }
    ],
    "data_testid_rule": "All interactive and key informational elements must include data-testid using kebab-case role-first naming"
  },

  "pages_and_layouts": {
    "landing_page": {
      "hero": {
        "layout": "lg:col-span-7 content + lg:col-span-5 visual",
        "visual": "floating document cards (Form 16, PAN) with subtle parallax",
        "cta_primary": "Start Free Filing",
        "cta_secondary": "Upload Form 16",
        "micro": ["Fade-up on load", "Parallax on scroll", "Button hover lift"],
        "classes": "bg-white",
        "bg_gradient_usage": "Place gradient only in top stripe banner or hero wrapper (<20% viewport)"
      },
      "trust": "Row of compliance badges (ISO, SSL, Data Privacy) as grayscale logos",
      "how_it_works": ["Upload docs", "AI parses", "Review draft", "File or connect accountant"],
      "pricing": {
        "tiers": [
          {"name": "Auto Basic", "price": 499, "features": ["Auto parse & file", "Email support"]},
          {"name": "Auto+Expert", "price": 999, "features": ["1:1 accountant", "Chat + review call"]}
        ],
        "ui": "Cards with comparison, monthly rupee formatting, primary CTA",
        "note": "Keep gradient off content; use subtle border and shadow"
      }
    },

    "auth": {
      "login": "Card centered within container (not text-centered). Email/password + Google button. Include terms link.",
      "components": ["input", "button", "badge", "sonner"],
      "testids": ["login-form", "google-login-button", "signup-link"],
      "security_copy": "We never store your bank credentials. All data encrypted at rest."
    },

    "uploader": {
      "layout": "two_col_sidebar",
      "left": "Dropzone with file list grouped by type (Form 16, PAN, Bank) + progress",
      "right": "Checks: PAN match, FY auto-detect, duplicates, file count",
      "micro": ["Drop hover glow", "Progress streaming"],
      "states": ["empty", "uploading", "parsed", "error"],
      "testids": ["upload-dropzone", "file-row", "parse-start-button"]
    },

    "parse_results": {
      "ui": "Tabs: Income, Deductions, Tax Summary, Flags. Use Table + Badge.",
      "extras": "Donut/Bar via Recharts for tax breakdown.",
      "actions": ["Accept draft", "Ask accountant", "Edit details"],
      "testids": ["tab-income", "tab-deductions", "accept-draft-button"]
    },

    "itr_draft_viewer": {
      "ui": "Resizable split: PDF on left, review checklist + submit on right",
      "components": ["resizable", "scroll-area", "progress", "button", "dialog"],
      "testids": ["pdf-view", "review-checklist", "submit-return-button"]
    },

    "marketplace": {
      "filters": "Drawer on mobile; left sidebar on desktop with Select, Switch, Range (fee)",
      "cards": "AccountantCard grid 3-up desktop, 1-up mobile",
      "sort": "Command menu for quick find",
      "testids": ["marketplace-filter-drawer", "accountant-card", "connect-accountant-button"]
    },

    "user_dashboard": {
      "bento": [
        "Filing status timeline",
        "Pending tasks",
        "Documents",
        "Payment card",
        "Tax saving tips (hover-card)",
        "Support chat"
      ],
      "testids": ["status-timeline", "pending-task-item", "open-chat-button"]
    },

    "accountant_dashboard": {
      "bento": [
        "Pipeline (New, In review, Waiting docs, Filed)",
        "Today schedule (Calendar)",
        "Client list table",
        "Earnings",
        "Notifications"
      ],
      "testids": ["pipeline-column", "client-row", "start-review-button"]
    },

    "payments": {
      "ui": "Pricing cards + checkout dialog. Support UPI, card. Coupon input.",
      "micro": ["Button loading states", "Success confetti via Lottie"],
      "testids": ["pricing-select-button", "apply-coupon-button", "pay-now-button"]
    },

    "chat": {
      "layout": "Split: thread + right info rail (case details, files)",
      "bubble_colors": {
        "me": "bg-[hsl(var(--brand-primary))] text-white",
        "them": "bg-white border border-[hsl(var(--brand-muted))]"
      },
      "input": "Attachment + emoji picker (icons only) + send",
      "note": "Avoid purple; use ocean/teal scheme.",
      "testids": ["chat-input", "send-message-button", "chat-message"]
    }
  },

  "micro_interactions": {
    "principles": [
      "Meaningful motion only: communicate state changes",
      "Never apply transition: all; use transition-colors, transition-opacity, transition-shadow",
      "Entrance: fade-up 180ms; Exit: fade-down 140ms; Gestures: 120–180ms"
    ],
    "examples": {
      "card_hover": "hover:shadow-md hover:-translate-y-[1px] transition-shadow transition-transform duration-150",
      "dropzone_hover": "ring-2 ring-[hsl(var(--brand-accent))]",
      "tab_switch": "Animate underline with framer-motion layoutId"
    }
  },

  "accessibility": {
    "contrast": "All text AA; primary on white >= 4.5:1",
    "focus": "Use focus-visible:ring-2 ring-[hsl(var(--brand-primary))]",
    "keyboard": "All dialogs, drawers, menus trap focus; ESC closes",
    "aria": "Label inputs clearly; errors with aria-live polite",
    "reduced_motion": "Respect prefers-reduced-motion; disable parallax"
  },

  "data_testid_convention": {
    "rule": "kebab-case with role-first naming",
    "examples": [
      "data-testid=\"login-form\"",
      "data-testid=\"upload-dropzone\"",
      "data-testid=\"file-row\"",
      "data-testid=\"accept-draft-button\"",
      "data-testid=\"connect-accountant-button\"",
      "data-testid=\"pay-now-button\"",
      "data-testid=\"chat-message\""
    ]
  },

  "code_scaffolds_jsx": {
    "dropzone_component": "export const Dropzone = () => {\n  const {useCallback, useState} = require('react');\n  const {useDropzone} = require('react-dropzone');\n  const [files, setFiles] = useState([]);\n  const onDrop = useCallback((accepted) => { setFiles(accepted.map(f => ({ id: f.name + Date.now(), name: f.name, size: f.size, status: 'queued' }))); }, []);\n  const {getRootProps, getInputProps, isDragActive} = useDropzone({onDrop});\n  return (\n    <div {...getRootProps()} data-testid=\"upload-dropzone\" className=\"rounded-[var(--radius-lg)] border-2 border-dashed p-6 bg-white hover:border-[hsl(var(--brand-accent))] transition-colors\">\n      <input {...getInputProps()} />\n      <p className=\"text-sm text-muted-foreground\">Drag & drop Form 16, PAN, bank statements or click to browse</p>\n    </div>\n  );\n}",
    "parse_tabs": "export const ParseSummary = ({data}) => {\n  const { Tabs, TabsList, TabsTrigger, TabsContent } = require('./components/ui/tabs');\n  const { Table, TableBody, TableRow, TableCell } = require('./components/ui/table');\n  return (\n    <Tabs defaultValue=\"income\" className=\"w-full\">\n      <TabsList>\n        <TabsTrigger data-testid=\"tab-income\" value=\"income\">Income</TabsTrigger>\n        <TabsTrigger data-testid=\"tab-deductions\" value=\"deductions\">Deductions</TabsTrigger>\n        <TabsTrigger value=\"summary\">Tax Summary</TabsTrigger>\n        <TabsTrigger value=\"flags\">Flags</TabsTrigger>\n      </TabsList>\n      <TabsContent value=\"income\">/* Table rows */</TabsContent>\n    </Tabs>\n  );\n}",
    "chat_message": "export const ChatMessage = ({me, text, time}) => {\n  return (\n    <div data-testid=\"chat-message\" className=\"flex gap-2 items-end\">\n      <div className={me ? 'ml-auto rounded-2xl px-3 py-2 bg-[hsl(var(--brand-primary))] text-white' : 'rounded-2xl px-3 py-2 bg-white border'}>{text}</div>\n      <span className=\"text-xs text-muted-foreground\">{time}</span>\n    </div>\n  );\n}"
  },

  "libraries": {
    "install": [
      "npm i framer-motion",
      "npm i react-dropzone",
      "npm i recharts",
      "npm i react-pdf",
      "npm i lucide-react",
      "npm i dayjs",
      "npm i sonner"
    ],
    "usage_notes": [
      "Use framer-motion for hero entrance, tab underline, and list reorders",
      "react-pdf for ITR/PDF draft viewer with ScrollArea container",
      "recharts for Tax Summary (donut, bar) with empty states",
      "sonner for toasts (path: /app/frontend/src/components/ui/sonner.jsx)",
      "lucide-react icons sized 18–20 for dense UI"
    ]
  },

  "iconography": {
    "library": "lucide-react",
    "sizes": {"sm": 16, "md": 20, "lg": 24},
    "usage": {
      "upload": "UploadCloud",
      "success": "CheckCircle2",
      "warning": "AlertTriangle",
      "chat": "MessageSquare",
      "payment": "IndianRupee"
    }
  },

  "image_urls": [
    {
      "category": "hero_visual",
      "description": "Modern fintech workspace for hero montage",
      "url": "https://images.unsplash.com/photo-1737358054558-2d1d81018bb2?crop=entropy&cs=srgb&fm=jpg&q=85"
    },
    {
      "category": "dashboard_context",
      "description": "Laptop with clean desk for contextual empty state",
      "url": "https://images.unsplash.com/photo-1667207763306-6d3c0939a827?crop=entropy&cs=srgb&fm=jpg&q=85"
    },
    {
      "category": "chat_context",
      "description": "Minimal office desk for chat sidebar bg",
      "url": "https://images.unsplash.com/photo-1636275133457-b57780aeeab0?crop=entropy&cs=srgb&fm=jpg&q=85"
    },
    {
      "category": "marketplace_banner",
      "description": "Consulting workspace for marketplace header",
      "url": "https://images.pexels.com/photos/7668388/pexels-photo-7668388.jpeg"
    }
  ],

  "motion": {
    "easing": "cubic-bezier(0.2,0.8,0.2,1)",
    "durations": {"fast": 120, "base": 160, "slow": 220},
    "parallax": "Use small translateY ranges (8–16px) and disable for prefers-reduced-motion"
  },

  "access_patterns": {
    "auth": "Session card with social login; remember me; magic link optional",
    "files_security": "Show lock badge, AES-256 at rest copy, delete-all button",
    "privacy": "Link to privacy & consent near upload and payment"
  },

  "component_path": {
    "primary": [
      "./components/ui/button",
      "./components/ui/input",
      "./components/ui/select",
      "./components/ui/card",
      "./components/ui/tabs",
      "./components/ui/table",
      "./components/ui/dialog",
      "./components/ui/drawer",
      "./components/ui/progress",
      "./components/ui/accordion",
      "./components/ui/hover-card",
      "./components/ui/sheet",
      "./components/ui/skeleton",
      "./components/ui/sonner"
    ],
    "calendar": "./components/ui/calendar (use for date pickers if needed)"
  },

  
  "search_inspirations": {
    "references": [
      "Quicko (India tax filing flows)",
      "TurboTax dashboards and review steps",
      "Fintech landing patterns from Dribbble/Lapa"
    ],
    "notes": "Keep Indian context (Form 16, PAN) prominent; show accountant credibility badges and language filters"
  },

  "instructions_to_main_agent": [
    "Add Google Fonts link to index.html and set body font-family to Karla, headings to Space Grotesk via Tailwind font utilities.",
    "Extend Tailwind to use CSS vars defined here. Do not center-align entire app container.",
    "Compose pages using the provided grid presets and shadcn components only (no native dropdown/calendar).",
    "Ensure every interactive item has data-testid per convention.",
    "Hero: apply hero gradient background with noise overlay limited under 20% viewport height.",
    "Implement Dropzone, ParseSummary, ITRViewer, AccountantCard, ChatMessage as named exports in .jsx files.",
    "Use sonner for toasts. Place <Toaster /> in root layout. Path: /app/frontend/src/components/ui/sonner.jsx",
    "Add micro animations via framer-motion selectively; never use transition: all.",
    "Respect gradient restriction rule and color contrast at all times.",
    "If calendar is required anywhere, use shadcn calendar component."
  ],

  "acceptance_criteria": [
    "All key flows are responsive mobile-first",
    "Buttons have visible focus and hover states",
    "Uploads show progress and errors with clear toasts",
    "Dashboards render bento grid with cards and data states",
    "Chat works with attachments and retains brand colors (no purple)",
    "All CTAs and inputs have data-testid attributes"
  ],

  "general_ui_ux_guidelines": "- You must **not** apply universal transition. Eg: `transition: all`. This results in breaking transforms. Always add transitions for specific interactive elements like button, input excluding transforms\n    - You must **not** center align the app container, ie do not add `.App { text-align: center; }` in the css file. This disrupts the human natural reading flow of text\n   - NEVER: use AI assistant Emoji characters like`🤖🧠💭💡🔮🎯📚🎭🎬🎪🎉🎊🎁🎀🎂🍰🎈🎨🎰💰💵💳🏦💎🪙💸🤑📊📈📉💹🔢🏆🥇 etc for icons. Always use **FontAwesome cdn** or **lucid-react** library already installed in the package.json\n\n **GRADIENT RESTRICTION RULE**\nNEVER use dark/saturated gradient combos (e.g., purple/pink) on any UI element.  Prohibited gradients: blue-500 to purple 600, purple 500 to pink-500, green-500 to blue-500, red to pink etc\nNEVER use dark gradients for logo, testimonial, footer etc\nNEVER let gradients cover more than 20% of the viewport.\nNEVER apply gradients to text-heavy content or reading areas.\nNEVER use gradients on small UI elements (<100px width).\nNEVER stack multiple gradient layers in the same viewport.\n\n**ENFORCEMENT RULE:**\n    • Id gradient area exceeds 20% of viewport OR affects readability, **THEN** use solid colors\n\n**How and where to use:**\n   • Section backgrounds (not content backgrounds)\n   • Hero section header content. Eg: dark to light to dark color\n   • Decorative overlays and accent elements only\n   • Hero section with 2-3 mild color\n   • Gradients creation can be done for any angle say horizontal, vertical or diagonal\n\n- For AI chat, voice application, **do not use purple color. Use color like light green, ocean blue, peach orange etc**\n\n</Font Guidelines>\n\n- Every interaction needs micro-animations - hover states, transitions, parallax effects, and entrance animations. Static = dead. \n   \n- Use 2-3x more spacing than feels comfortable. Cramped designs look cheap.\n\n- Subtle grain textures, noise overlays, custom cursors, selection states, and loading animations: separates good from extraordinary.\n   \n- Before generating UI, infer the visual style from the problem statement (palette, contrast, mood, motion) and immediately instantiate it by setting global design tokens (primary, secondary/accent, background, foreground, ring, state colors), rather than relying on any library defaults. Don't make the background dark as a default step, always understand problem first and define colors accordingly\n    Eg: - if it implies playful/energetic, choose a colorful scheme\n           - if it implies monochrome/minimal, choose a black–white/neutral scheme\n\n**Component Reuse:**\n\t- Prioritize using pre-existing components from src/components/ui when applicable\n\t- Create new components that match the style and conventions of existing components when needed\n\t- Examine existing components to understand the project's component patterns before creating new ones\n\n**IMPORTANT**: Do not use HTML based component like dropdown, calendar, toast etc. You **MUST** always use `/app/frontend/src/components/ui/ ` only as a primary components as these are modern and stylish component\n\n**Best Practices:**\n\t- Use Shadcn/UI as the primary component library for consistency and accessibility\n\t- Import path: ./components/[component-name]\n\n**Export Conventions:**\n\t- Components MUST use named exports (export const ComponentName = ...)\n\t- Pages MUST use default exports (export default function PageName() {...})\n\n**Toasts:**\n  - Use `sonner` for toasts"\n  - Sonner component are located in `/app/src/components/ui/sonner.tsx`\n\nUse 2–4 color gradients, subtle textures/noise overlays, or CSS-based noise to avoid flat visuals."}
