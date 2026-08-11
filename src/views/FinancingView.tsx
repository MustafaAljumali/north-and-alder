import React from 'react';
import { FinancingCalculator } from '../components/ui/FinancingCalculator';
import { CheckCircle2, ShieldCheck, DollarSign, HelpCircle } from 'lucide-react';
import { faqsData } from '../data/faqs';

interface FinancingViewProps {
  onNavigate: (path: string) => void;
}

export const FinancingView: React.FC<FinancingViewProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-16 py-12">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68] bg-[#E4D7C5]/40 px-3.5 py-1.5 rounded-full border border-[#DEDCD5]">
          Flexible Investment Options
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl text-[#151A18] font-normal">
          Build Now. Pay Over Time.
        </h1>
        <p className="text-base text-[#667069] leading-relaxed">
          Transform your home today without diluting your capital. We partner with premier North American home improvement lenders to offer low monthly rates and fixed terms.
        </p>
      </div>

      {/* Interactive Calculator */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FinancingCalculator onNavigate={onNavigate} />
      </div>

      {/* Benefits */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-2xl border border-[#DEDCD5] space-y-3">
          <div className="p-3 bg-[#E4D7C5]/40 rounded-xl w-fit text-[#18352A]">
            <CheckCircle2 className="w-6 h-6 text-[#29483A]" />
          </div>
          <h3 className="font-serif text-2xl font-semibold text-[#151A18]">Soft Credit Check</h3>
          <p className="text-xs text-[#667069] leading-relaxed">
            Inquire about pre-qualification options without affecting your personal credit score.
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-[#DEDCD5] space-y-3">
          <div className="p-3 bg-[#E4D7C5]/40 rounded-xl w-fit text-[#18352A]">
            <DollarSign className="w-6 h-6 text-[#29483A]" />
          </div>
          <h3 className="font-serif text-2xl font-semibold text-[#151A18]">Zero Prepayment Penalties</h3>
          <p className="text-xs text-[#667069] leading-relaxed">
            Pay off your balance at any time ahead of schedule without incurring additional finance charges.
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-[#DEDCD5] space-y-3">
          <div className="p-3 bg-[#E4D7C5]/40 rounded-xl w-fit text-[#18352A]">
            <ShieldCheck className="w-6 h-6 text-[#29483A]" />
          </div>
          <h3 className="font-serif text-2xl font-semibold text-[#151A18]">0% Interest Promo Terms</h3>
          <p className="text-xs text-[#667069] leading-relaxed">
            Same-as-cash promotional 12 to 24 month interest-free options available for qualified applicants.
          </p>
        </div>
      </div>

      {/* Financing FAQs */}
      <div className="max-w-4xl mx-auto px-4 space-y-6">
        <h2 className="font-serif text-3xl text-[#151A18] font-bold text-center">
          Financing Questions & Answers
        </h2>
        <div className="space-y-4">
          {faqsData.filter((f) => f.category === 'Financing' || f.category === 'Pricing & Estimates').map((faq) => (
            <div key={faq.id} className="bg-white p-6 rounded-2xl border border-[#DEDCD5] space-y-2">
              <h4 className="font-serif text-xl font-semibold text-[#151A18] flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#C49A68]" />
                {faq.question}
              </h4>
              <p className="text-xs text-[#667069] leading-relaxed pl-6">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
