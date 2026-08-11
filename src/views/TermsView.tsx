import React from 'react';

export const TermsView: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 space-y-8 text-[#151A18]">
      <div className="border-b border-[#DEDCD5] pb-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68]">
          Legal Framework
        </span>
        <h1 className="font-serif text-4xl font-normal mt-1">Terms of Service</h1>
        <p className="text-xs text-[#667069] mt-1">Last Updated: January 1, 2026</p>
      </div>

      <div className="space-y-6 text-xs sm:text-sm text-[#667069] leading-relaxed">
        <p>
          Welcome to NORTH & ALDER. By accessing our platform, using our quote estimator, or scheduling consultations, you agree to comply with and be bound by these Terms of Service.
        </p>

        <h2 className="font-serif text-2xl font-semibold text-[#151A18] pt-2">1. Estimates vs. Binding Proposals</h2>
        <p>
          Calculations produced by our online Quote Wizard are preliminary architectural estimates based on regional averages. Binding fixed-price contracts are issued only following an in-home site audit and written agreement signed by both parties.
        </p>

        <h2 className="font-serif text-2xl font-semibold text-[#151A18] pt-2">2. Licensing & Insurance</h2>
        <p>
          NORTH & ALDER maintains active residential general contracting licenses, general liability coverage ($5,000,000), and worker compensation policies in all jurisdictions served across Texas, Ontario, British Columbia, and Alberta.
        </p>

        <h2 className="font-serif text-2xl font-semibold text-[#151A18] pt-2">3. 10-Year Structural Warranty</h2>
        <p>
          Our 10-Year Structural Warranty covers foundation framing, load-bearing headers, waterproofing membranes, and structural masonry constructed by NORTH & ALDER crews. Full warranty terms are provided upon contract execution.
        </p>
      </div>
    </div>
  );
};
