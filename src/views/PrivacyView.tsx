import React from 'react';

export const PrivacyView: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 space-y-8 text-[#151A18]">
      <div className="border-b border-[#DEDCD5] pb-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68]">
          Legal & Compliance
        </span>
        <h1 className="font-serif text-4xl font-normal mt-1">Privacy Policy</h1>
        <p className="text-xs text-[#667069] mt-1">Effective Date: January 1, 2026</p>
      </div>

      <div className="space-y-6 text-xs sm:text-sm text-[#667069] leading-relaxed">
        <p>
          At NORTH & ALDER ("we", "us", or "our"), we respect your privacy and are committed to protecting the personal information you share with us through our website, quote wizard, and consultation booking systems.
        </p>

        <h2 className="font-serif text-2xl font-semibold text-[#151A18] pt-2">1. Information We Collect</h2>
        <p>
          We collect personal details provided directly by you when requesting project estimates or scheduling architectural consultations, including your full name, email address, telephone number, property address, and project parameters.
        </p>

        <h2 className="font-serif text-2xl font-semibold text-[#151A18] pt-2">2. How We Use Your Information</h2>
        <p>
          Your information is strictly used to prepare accurate fixed-price renovation proposals, coordinate site visits with our local project managers, manage financing pre-qualifications, and communicate regarding your project lifecycle.
        </p>

        <h2 className="font-serif text-2xl font-semibold text-[#151A18] pt-2">3. Zero Selling of Personal Data</h2>
        <p>
          NORTH & ALDER does not sell, rent, or trade your personal data to third-party marketers. Data is shared exclusively with authorized financial institutions (if financing is requested) and sub-contractors directly assigned to your job site under non-disclosure agreements.
        </p>

        <h2 className="font-serif text-2xl font-semibold text-[#151A18] pt-2">4. Contact Us</h2>
        <p>
          For privacy inquiries or data removal requests, contact our compliance officer at privacy@northandalder.com.
        </p>
      </div>
    </div>
  );
};
