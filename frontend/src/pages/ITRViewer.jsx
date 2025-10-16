import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowLeft, Download, Send } from 'lucide-react';

const ITRViewerPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-[hsl(var(--brand-surface))]">
      <header className="bg-white border-b border-gray-200">
        <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-[1200px] py-4 flex justify-between items-center">
          <Button variant="ghost" onClick={() => navigate('/dashboard')} data-testid="back-btn">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" data-testid="download-btn">
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
            <Button className="bg-[hsl(var(--brand-primary))] hover:bg-[#1B6DAE] text-white" data-testid="submit-return-button">
              <Send className="h-4 w-4 mr-2" />
              Submit Return
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto px-4 sm:px-6 lg:px-8 max-w-[1200px] py-8">
        <h1 className="text-3xl font-bold mb-8" data-testid="pdf-view">ITR Draft Preview</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6">
          {/* PDF Viewer */}
          <Card className="p-6 bg-white rounded-[16px] min-h-[600px]">
            <div className="text-center py-20 text-gray-500">
              <p>PDF viewer would be rendered here using react-pdf</p>
              <p className="text-sm mt-2">ITR Draft ID: {id}</p>
            </div>
          </Card>

          {/* Checklist */}
          <div className="space-y-6">
            <Card className="p-5 bg-white rounded-[16px]" data-testid="review-checklist">
              <h3 className="text-lg font-semibold mb-4">Review Checklist</h3>
              <div className="space-y-3">
                {[
                  'Verify PAN details',
                  'Check income sources',
                  'Review deductions',
                  'Confirm bank details',
                  'Sign declaration'
                ].map((item, idx) => (
                  <label key={idx} className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4" />
                    <span className="text-sm">{item}</span>
                  </label>
                ))}
              </div>
            </Card>

            <Card className="p-5 bg-gradient-to-br from-[#EBF3FF] to-[#EAF7F3] rounded-[16px]">
              <h3 className="text-lg font-semibold mb-2">Need Help?</h3>
              <p className="text-sm text-gray-600 mb-4">Connect with a certified accountant for expert review</p>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => navigate('/marketplace')}
                data-testid="connect-expert-btn"
              >
                Connect with Expert
              </Button>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ITRViewerPage;
