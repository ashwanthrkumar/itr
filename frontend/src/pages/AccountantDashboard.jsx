import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '@/App';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { FileText, LogOut, Calendar, Users } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AccountantDashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [clients, setClients] = useState([]);

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    // Mock clients data
    setClients([
      { id: '1', name: 'John Doe', status: 'new', fy: '2023-24' },
      { id: '2', name: 'Jane Smith', status: 'in_review', fy: '2023-24' },
      { id: '3', name: 'Bob Johnson', status: 'filed', fy: '2023-24' }
    ]);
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
            <span className="text-sm text-gray-600">Accountant: {user?.name}</span>
            <Button variant="ghost" onClick={logout} data-testid="logout-btn">
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto px-4 sm:px-6 lg:px-8 max-w-[1200px] py-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2" data-testid="accountant-dashboard-title">Accountant Dashboard</h1>
        <p className="text-gray-600 mb-8">Manage your clients and cases</p>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 md:gap-6">
          {/* Pipeline */}
          <Card className="md:col-span-4 p-5 md:p-6 bg-white rounded-[16px]" data-testid="pipeline-card">
            <h2 className="text-lg md:text-xl font-semibold mb-4">Client Pipeline</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { label: 'New', count: clients.filter(c => c.status === 'new').length, color: 'bg-blue-100 text-blue-700' },
                { label: 'In Review', count: clients.filter(c => c.status === 'in_review').length, color: 'bg-yellow-100 text-yellow-700' },
                { label: 'Filed', count: clients.filter(c => c.status === 'filed').length, color: 'bg-green-100 text-green-700' }
              ].map((stage, idx) => (
                <div key={idx} className="p-4 bg-[hsl(var(--brand-muted))] rounded-[10px]" data-testid="pipeline-column">
                  <p className="text-sm text-gray-600 mb-2">{stage.label}</p>
                  <p className="text-3xl font-bold">{stage.count}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Stats */}
          <Card className="md:col-span-2 p-5 md:p-6 bg-gradient-to-br from-[#EBF3FF] to-[#EAF7F3] rounded-[16px]">
            <h2 className="text-lg md:text-xl font-semibold mb-4">This Month</h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600">Total Clients</p>
                <p className="text-2xl font-bold">{clients.length}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Earnings</p>
                <p className="text-2xl font-bold">₹{clients.length * 999}</p>
              </div>
            </div>
          </Card>

          {/* Client List */}
          <Card className="md:col-span-6 p-5 md:p-6 bg-white rounded-[16px]" data-testid="client-list-card">
            <h2 className="text-lg md:text-xl font-semibold mb-4">Recent Clients</h2>
            <div className="space-y-2">
              {clients.map((client, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-4 bg-[hsl(var(--brand-muted))] rounded-[10px]"
                  data-testid="client-row"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-[hsl(var(--brand-primary))] flex items-center justify-center text-white font-bold">
                      {client.name[0]}
                    </div>
                    <div>
                      <p className="font-medium">{client.name}</p>
                      <p className="text-sm text-gray-600">FY {client.fy}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs px-3 py-1 rounded-full capitalize ${
                      client.status === 'filed' ? 'bg-green-100 text-green-700' :
                      client.status === 'in_review' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {client.status.replace('_', ' ')}
                    </span>
                    <Button size="sm" data-testid="start-review-button">Review</Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default AccountantDashboard;
