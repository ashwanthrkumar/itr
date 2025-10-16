import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Upload, FileText, Users, Shield, IndianRupee } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200">
        <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-[1200px] py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <FileText className="h-8 w-8 text-[hsl(var(--brand-primary))]" />
            <span className="text-2xl font-bold" style={{fontFamily: 'Space Grotesk'}}>AutoTax</span>
          </div>
          <nav className="flex items-center gap-6">
            <Button variant="ghost" onClick={() => navigate('/auth')} data-testid="header-login-btn">
              Login
            </Button>
            <Button
              className="bg-[hsl(var(--brand-primary))] hover:bg-[#1B6DAE] text-white"
              onClick={() => navigate('/auth')}
              data-testid="header-signup-btn"
            >
              Get Started
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-gradient noise-overlay py-16 md:py-24">
        <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-[1200px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-8 items-center">
            <div className="lg:col-span-7 animate-fade-up">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.1] font-bold text-[hsl(var(--brand-ink))] mb-6">
                File Your ITR in Minutes with AI-Powered Automation
              </h1>
              <p className="text-sm md:text-base leading-7 text-gray-600 mb-8">
                AutoTax simplifies tax filing by automatically extracting data from Form 16, PAN, and bank statements. Get a pre-filled ITR draft instantly or connect with certified accountants for expert guidance.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  className="bg-[hsl(var(--brand-primary))] hover:bg-[#1B6DAE] text-white h-12 px-6 rounded-[10px]"
                  onClick={() => navigate('/auth')}
                  data-testid="hero-start-filing-btn"
                >
                  Start Free Filing
                </Button>
                <Button
                  variant="outline"
                  className="h-12 px-6 rounded-[10px] border border-[hsl(var(--brand-primary))]/20 hover:border-[hsl(var(--brand-primary))]/40"
                  onClick={() => navigate('/auth')}
                  data-testid="hero-upload-form16-btn"
                >
                  Upload Form 16
                </Button>
              </div>
              <div className="mt-8 flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-[hsl(var(--brand-success))]" />
                  <span className="text-sm text-gray-600">AES-256 Encrypted</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-[hsl(var(--brand-success))]" />
                  <span className="text-sm text-gray-600">GDPR Compliant</span>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5">
              <img
                src="https://images.unsplash.com/photo-1737358054558-2d1d81018bb2?crop=entropy&cs=srgb&fm=jpg&q=85"
                alt="Tax filing workspace"
                className="rounded-[16px] shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-24 bg-white">
        <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-[1200px]">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">How AutoTax Works</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Four simple steps to complete your ITR filing
          </p>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: Upload, title: 'Upload Documents', desc: 'Upload Form 16, PAN, and bank statements' },
              { icon: FileText, title: 'AI Parses Data', desc: 'Our AI extracts and organizes your data' },
              { icon: CheckCircle2, title: 'Review Draft', desc: 'Review your pre-filled ITR draft' },
              { icon: Users, title: 'File or Connect', desc: 'Submit directly or consult an accountant' }
            ].map((step, idx) => (
              <div key={idx} className="p-6 rounded-[16px] bg-[hsl(var(--brand-muted))] hover:shadow-md transition-shadow" data-testid={`how-it-works-step-${idx + 1}`}>
                <div className="w-12 h-12 rounded-full bg-[hsl(var(--brand-primary))] flex items-center justify-center mb-4">
                  <step.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg md:text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 md:py-24 bg-[hsl(var(--brand-surface))]">
        <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-[1200px]">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Simple, Transparent Pricing</h2>
          <p className="text-center text-gray-600 mb-12">
            Choose the plan that works for you
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                name: 'Auto Basic',
                price: 499,
                features: ['Auto parse & file', 'Email support', 'ITR-1 & ITR-4', 'Download PDF']
              },
              {
                name: 'Auto+Expert',
                price: 999,
                features: ['Everything in Basic', '1:1 accountant consultation', 'Chat + review call', 'Priority support']
              }
            ].map((tier, idx) => (
              <div
                key={idx}
                className="p-6 md:p-8 rounded-[16px] bg-white border border-gray-200 hover:shadow-md transition-shadow"
                data-testid={`pricing-tier-${idx + 1}`}
              >
                <h3 className="text-xl font-semibold mb-2">{tier.name}</h3>
                <div className="flex items-baseline gap-2 mb-6">
                  <IndianRupee className="h-6 w-6 text-[hsl(var(--brand-primary))]" />
                  <span className="text-4xl font-bold">{tier.price}</span>
                  <span className="text-gray-600">/filing</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-[hsl(var(--brand-success))]" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className="w-full bg-[hsl(var(--brand-primary))] hover:bg-[#1B6DAE] text-white h-11 rounded-[10px]"
                  onClick={() => navigate('/auth')}
                  data-testid={`select-plan-${idx + 1}-btn`}
                >
                  Choose Plan
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-gray-200">
        <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-[1200px] text-center text-sm text-gray-600">
          <p>© 2025 AutoTax. All rights reserved. | Privacy Policy | Terms of Service</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
