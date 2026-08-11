import React from 'react';
import { Phone, ArrowRight } from 'lucide-react';
import { siteConfig } from '../../config/site';

interface StickyMobileBarProps {
  onNavigate: (path: string) => void;
}

export const StickyMobileBar: React.FC<StickyMobileBarProps> = ({ onNavigate }) => {
  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 bg-[#151A18]/95 backdrop-blur-md border-t border-[#29483A] p-3 z-40 shadow-2xl">
      <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
        <a
          href={`tel:${siteConfig.contact.phoneClean}`}
          className="flex items-center justify-center gap-2 bg-[#E4D7C5]/20 hover:bg-[#E4D7C5]/30 text-white text-xs font-bold py-3 rounded-lg border border-[#E4D7C5]/30 active:scale-98 transition-all"
        >
          <Phone className="w-4 h-4 text-[#C49A68]" />
          <span>Call Now</span>
        </a>

        <button
          onClick={() => {
            onNavigate('/quote');
          }}
          className="flex items-center justify-center gap-1.5 bg-[#C49A68] hover:bg-[#d6aa78] text-[#151A18] text-xs font-bold py-3 rounded-lg uppercase tracking-wider active:scale-98 transition-all shadow-md"
        >
          <span>Get Free Estimate</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#151A18]" />
        </button>
      </div>
    </div>
  );
};
