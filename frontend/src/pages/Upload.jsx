import React, { useContext, useState } from 'react';
import { AuthContext } from '@/App';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, UploadCloud, FileText, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const UploadPage = () => {
  const { sessionToken } = useContext(AuthContext);
  const navigate = useNavigate();
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleFileSelect = (e, fileType) => {
    const selectedFiles = Array.from(e.target.files);
    const newFiles = selectedFiles.map(file => ({
      file,
      type: fileType,
      status: 'pending'
    }));
    setFiles([...files, ...newFiles]);
  };

  const handleUpload = async () => {
    if (files.length === 0) {
      toast.error('Please select files to upload');
      return;
    }

    setUploading(true);
    setUploadProgress(0);

    try {
      for (let i = 0; i < files.length; i++) {
        const fileItem = files[i];
        const formData = new FormData();
        formData.append('file', fileItem.file);
        formData.append('file_type', fileItem.type);

        await axios.post(`${API}/documents/upload`, formData, {
          headers: {
            Authorization: `Bearer ${sessionToken}`,
            'Content-Type': 'multipart/form-data'
          }
        });

        setUploadProgress(((i + 1) / files.length) * 100);
      }

      toast.success('Documents uploaded successfully!');
      setTimeout(() => navigate('/dashboard'), 1500);
    } catch (error) {
      toast.error('Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[hsl(var(--brand-surface))]">
      <header className="bg-white border-b border-gray-200">
        <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-[1200px] py-4 flex items-center gap-4">
          <Button variant="ghost" onClick={() => navigate('/dashboard')} data-testid="back-btn">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-2">
            <FileText className="h-8 w-8 text-[hsl(var(--brand-primary))]" />
            <span className="text-2xl font-bold" style={{fontFamily: 'Space Grotesk'}}>AutoTax</span>
          </div>
        </div>
      </header>

      <main className="mx-auto px-4 sm:px-6 lg:px-8 max-w-[1200px] py-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Upload Documents</h1>
        <p className="text-gray-600 mb-8">Upload your Form 16, PAN, and bank statements</p>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6">
          {/* Upload Area */}
          <div className="space-y-6">
            {/* Form 16 */}
            <Card className="p-5 md:p-6 bg-white rounded-[16px]" data-testid="form16-upload-card">
              <h3 className="text-lg font-semibold mb-4">Form 16</h3>
              <label className="block cursor-pointer">
                <div className="rounded-[var(--radius-lg)] border-2 border-dashed border-gray-300 p-6 text-center hover:border-[hsl(var(--brand-accent))] transition-colors" data-testid="form16-dropzone">
                  <UploadCloud className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-sm text-gray-600">Click to upload Form 16 (PDF, JPG, PNG)</p>
                  <p className="text-xs text-gray-400 mt-2">Max size: 10MB</p>
                </div>
                <input
                  type="file"
                  className="hidden"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => handleFileSelect(e, 'form16')}
                  data-testid="form16-file-input"
                />
              </label>
            </Card>

            {/* PAN Card */}
            <Card className="p-5 md:p-6 bg-white rounded-[16px]" data-testid="pan-upload-card">
              <h3 className="text-lg font-semibold mb-4">PAN Card</h3>
              <label className="block cursor-pointer">
                <div className="rounded-[var(--radius-lg)] border-2 border-dashed border-gray-300 p-6 text-center hover:border-[hsl(var(--brand-accent))] transition-colors" data-testid="pan-dropzone">
                  <UploadCloud className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-sm text-gray-600">Click to upload PAN Card (PDF, JPG, PNG)</p>
                  <p className="text-xs text-gray-400 mt-2">Max size: 5MB</p>
                </div>
                <input
                  type="file"
                  className="hidden"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => handleFileSelect(e, 'pan')}
                  data-testid="pan-file-input"
                />
              </label>
            </Card>

            {/* Bank Statements */}
            <Card className="p-5 md:p-6 bg-white rounded-[16px]" data-testid="bank-upload-card">
              <h3 className="text-lg font-semibold mb-4">Bank Statements</h3>
              <label className="block cursor-pointer">
                <div className="rounded-[var(--radius-lg)] border-2 border-dashed border-gray-300 p-6 text-center hover:border-[hsl(var(--brand-accent))] transition-colors" data-testid="bank-dropzone">
                  <UploadCloud className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-sm text-gray-600">Click to upload Bank Statements (PDF)</p>
                  <p className="text-xs text-gray-400 mt-2">Max size: 20MB</p>
                </div>
                <input
                  type="file"
                  className="hidden"
                  accept=".pdf"
                  multiple
                  onChange={(e) => handleFileSelect(e, 'bank_statement')}
                  data-testid="bank-file-input"
                />
              </label>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Uploaded Files */}
            <Card className="p-5 md:p-6 bg-white rounded-[16px]" data-testid="uploaded-files-card">
              <h3 className="text-lg font-semibold mb-4">Uploaded Files ({files.length})</h3>
              {files.length > 0 ? (
                <div className="space-y-2 max-h-[300px] overflow-y-auto">
                  {files.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-2 bg-[hsl(var(--brand-muted))] rounded-[6px]" data-testid="file-row">
                      <FileText className="h-4 w-4 text-[hsl(var(--brand-primary))]" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{item.file.name}</p>
                        <p className="text-xs text-gray-500">{item.type}</p>
                      </div>
                      <CheckCircle2 className="h-4 w-4 text-[hsl(var(--brand-success))]" />
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500 text-center py-4">No files selected</p>
              )}
            </Card>

            {/* Upload Progress */}
            {uploading && (
              <Card className="p-5 md:p-6 bg-white rounded-[16px]">
                <h3 className="text-lg font-semibold mb-4">Uploading...</h3>
                <Progress value={uploadProgress} className="mb-2" />
                <p className="text-sm text-gray-600">{Math.round(uploadProgress)}% complete</p>
              </Card>
            )}

            {/* Upload Button */}
            <Button
              className="w-full bg-[hsl(var(--brand-primary))] hover:bg-[#1B6DAE] text-white h-12 rounded-[10px]"
              onClick={handleUpload}
              disabled={uploading || files.length === 0}
              data-testid="upload-start-btn"
            >
              {uploading ? 'Uploading...' : `Upload ${files.length} File${files.length !== 1 ? 's' : ''}`}
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default UploadPage;
