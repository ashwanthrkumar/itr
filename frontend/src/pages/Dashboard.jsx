import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '@/App';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { FileText, Upload, Users, LogOut, IndianRupee } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const DashboardPage = () => {
  const { user, logout, sessionToken } = useContext(AuthContext);
  const navigate = useNavigate();
  const [documents, setDocuments] = useState([]);
  const [itrDrafts, setItrDrafts] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [docsRes, itrRes] = await Promise.all([
        axios.get(`${API}/documents`, {
          headers: { Authorization: `Bearer ${sessionToken}` }
        }),
        axios.get(`${API}/itr/drafts`, {
          headers: { Authorization: `Bearer ${sessionToken}` }
        })
      ]);
      setDocuments(docsRes.data);
      setItrDrafts(itrRes.data);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    }
  };

  const handleGenerateITR = async () => {
    try {
      const response = await axios.post(`${API}/itr/generate`, {}, {
        headers: { Authorization: `Bearer ${sessionToken}` }
      });
      // Show success toast
      alert('ITR draft generated successfully!');
      fetchData(); // Refresh data
    } catch (error) {
      alert(error.response?.data?.detail || 'Failed to generate ITR');
    }
  };

  return (
    <div className="min-h-screen bg-[hsl(var(--brand-surface))]">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-[1200px] py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <FileText className="h-8 w-8 text-[hsl(var(--brand-primary))]" />
            <span className="text-2xl font-bold" style={{fontFamily: 'Space Grotesk'}}>AutoTax</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">Hello, {user?.name}</span>
            <Button variant="ghost" onClick={logout} data-testid="logout-btn">
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto px-4 sm:px-6 lg:px-8 max-w-[1200px] py-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2" data-testid="dashboard-title">Your Dashboard</h1>
        <p className="text-gray-600 mb-8">Manage your ITR filings and documents</p>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 md:gap-6">
          {/* Filing Status */}
          <Card className="md:col-span-4 p-5 md:p-6 bg-white rounded-[16px]" data-testid="filing-status-card">
            <h2 className="text-lg md:text-xl font-semibold mb-4">Filing Status</h2>
            {itrDrafts.length > 0 ? (
              <div className="space-y-4">
                {itrDrafts.map((draft, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-[hsl(var(--brand-muted))] rounded-[10px]">
                    <div>
                      <p className="font-medium">FY {draft.financial_year}</p>
                      <p className="text-sm text-gray-600 capitalize">{draft.status}</p>
                    </div>
                    <Button
                      size="sm"
                      onClick={() => navigate(`/itr-viewer/${draft.id}`)}
                      data-testid="view-itr-btn"
                    >
                      View
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <p>No ITR drafts yet. Upload documents to get started.</p>
              </div>
            )}
          </Card>

          {/* Quick Actions */}
          <Card className="md:col-span-2 p-5 md:p-6 bg-white rounded-[16px]" data-testid="quick-actions-card">
            <h2 className="text-lg md:text-xl font-semibold mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <Button
                className="w-full bg-[hsl(var(--brand-primary))] hover:bg-[#1B6DAE] text-white h-11 rounded-[10px] flex items-center justify-center gap-2"
                onClick={() => navigate('/upload')}
                data-testid="upload-documents-btn"
              >
                <Upload className="h-4 w-4" />
                Upload Documents
              </Button>
              <Button
                variant="outline"
                className="w-full h-11 rounded-[10px] flex items-center justify-center gap-2"
                onClick={() => navigate('/marketplace')}
                data-testid="find-accountant-btn"
              >
                <Users className="h-4 w-4" />
                Find Accountant
              </Button>
            </div>
          </Card>

          {/* Documents */}
          <Card className="md:col-span-3 p-5 md:p-6 bg-white rounded-[16px]" data-testid="documents-card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg md:text-xl font-semibold">Your Documents</h2>
              {documents.filter(d => d.status === 'completed').length > 0 && itrDrafts.length === 0 && (
                <Button
                  size="sm"
                  onClick={handleGenerateITR}
                  className="bg-[hsl(var(--brand-accent))] hover:bg-[#1C9C6B] text-white"
                  data-testid="generate-itr-btn"
                >
                  Generate ITR
                </Button>
              )}
            </div>
            {documents.length > 0 ? (
              <div className="space-y-2">
                {documents.slice(0, 5).map((doc, idx) => (
                  <div key={idx} className="flex items-center justify-between py-2 border-b last:border-0">
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-[hsl(var(--brand-primary))]" />
                      <span className="text-sm">{doc.file_name}</span>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      doc.status === 'completed' ? 'bg-green-100 text-green-700' :
                      doc.status === 'processing' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {doc.status}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500 text-center py-4">No documents uploaded</p>
            )}
          </Card>

          {/* Tax Saving Tips */}
          <Card className="md:col-span-3 p-5 md:p-6 bg-gradient-to-br from-[#EBF3FF] to-[#EAF7F3] rounded-[16px]" data-testid="tax-tips-card">
            <h2 className="text-lg md:text-xl font-semibold mb-4">Tax Saving Tips</h2>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-[hsl(var(--brand-success))]">•</span>
                <span>Maximize your 80C deductions (up to ₹1.5L)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[hsl(var(--brand-success))]">•</span>
                <span>Claim health insurance under 80D</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[hsl(var(--brand-success))]">•</span>
                <span>Consider NPS for additional tax benefits</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[hsl(var(--brand-success))]">•</span>
                <span>Home loan interest deduction under 24(b)</span>
              </li>
            </ul>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
