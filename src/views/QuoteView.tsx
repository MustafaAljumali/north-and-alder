import React from 'react';
import { QuoteWizard } from '../components/forms/QuoteWizard';

interface QuoteViewProps {
  onNavigate: (path: string) => void;
}

export const QuoteView: React.FC<QuoteViewProps> = ({ onNavigate }) => {
  return (
    <div className="py-8 space-y-8">
      <div className="max-w-7xl mx-auto px-4 text-center max-w-2xl space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68] bg-[#E4D7C5]/40 px-3.5 py-1.5 rounded-full border border-[#DEDCD5]">
          Fixed-Price Estimator
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl text-[#151A18] font-normal">
          Interactive Quote Wizard
        </h1>
        <p className="text-xs text-[#667069]">
          Select your project parameters to calculate a preliminary fixed-price estimate in 2 minutes.
        </p>
      </div>

      <QuoteWizard onComplete={() => window.scrollTo(0, 0)} />
    </div>
  );
};
