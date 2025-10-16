import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '@/App';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ArrowLeft, Star, MapPin, Languages, IndianRupee, MessageSquare } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const MarketplacePage = () => {
  const { sessionToken } = useContext(AuthContext);
  const navigate = useNavigate();
  const [accountants, setAccountants] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchAccountants();
  }, []);

  const fetchAccountants = async () => {
    try {
      const response = await axios.get(`${API}/accountants`, {
        headers: { Authorization: `Bearer ${sessionToken}` }
      });
      // Mock data if empty
      if (response.data.length === 0) {
        setAccountants([
          {
            id: '1',
            user_id: 'acc1',
            certifications: ['CA', 'CPA'],
            languages: ['English', 'Hindi', 'Tamil'],
            experience_years: 10,
            rating: 4.8,
            fee: 999,
            specializations: ['Salaried', 'Business']
          },
          {
            id: '2',
            user_id: 'acc2',
            certifications: ['CA'],
            languages: ['English', 'Hindi'],
            experience_years: 7,
            rating: 4.6,
            fee: 799,
            specializations: ['Freelancer', 'Capital Gains']
          },
          {
            id: '3',
            user_id: 'acc3',
            certifications: ['CA', 'MBA'],
            languages: ['English', 'Marathi'],
            experience_years: 12,
            rating: 4.9,
            fee: 1299,
            specializations: ['Business', 'HNI']
          }
        ]);
      } else {
        setAccountants(response.data);
      }
    } catch (error) {
      console.error('Failed to fetch accountants:', error);
    }
  };

  return (
    <div className="min-h-screen bg-[hsl(var(--brand-surface))]">
      <header className="bg-white border-b border-gray-200">
        <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-[1200px] py-4 flex items-center gap-4">
          <Button variant="ghost" onClick={() => navigate('/dashboard')} data-testid="back-btn">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-2xl font-bold" style={{fontFamily: 'Space Grotesk'}}>Find Accountant</h1>
        </div>
      </header>

      <main className="mx-auto px-4 sm:px-6 lg:px-8 max-w-[1200px] py-8">
        {/* Search */}
        <div className="mb-8">
          <Input
            type="text"
            placeholder="Search by specialization, language..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="max-w-md"
            data-testid="search-accountants-input"
          />
        </div>

        {/* Accountants Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {accountants.map((acc, idx) => (
            <Card key={idx} className="p-5 bg-white rounded-[16px] hover:shadow-md transition-shadow" data-testid="accountant-card">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 rounded-full bg-[hsl(var(--brand-primary))] flex items-center justify-center text-white text-xl font-bold">
                  {acc.certifications[0]}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">Accountant #{idx + 1}</h3>
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span>{acc.rating}</span>
                    <span className="mx-1">•</span>
                    <span>{acc.experience_years}+ years</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Languages className="h-4 w-4" />
                  <span>{acc.languages.join(', ')}</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {acc.specializations.map((spec, sIdx) => (
                    <span key={sIdx} className="px-2 py-1 bg-[hsl(var(--brand-muted))] text-xs rounded-full">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="flex items-center gap-1 font-semibold">
                  <IndianRupee className="h-4 w-4" />
                  <span>{acc.fee}</span>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => navigate(`/chat/${acc.user_id}`)}
                    data-testid="chat-accountant-btn"
                  >
                    <MessageSquare className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    className="bg-[hsl(var(--brand-primary))] hover:bg-[#1B6DAE] text-white"
                    data-testid="connect-accountant-button"
                  >
                    Connect
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export default MarketplacePage;
