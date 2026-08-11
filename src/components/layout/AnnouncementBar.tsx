import React, { useState } from 'react';
import { ShieldCheck, PhoneCall, X } from 'lucide-react';
import { siteConfig } from '../../config/site';

export const AnnouncementBar: React.FC = () => {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="bg-[#18352A] text-[#F5F3EE] text-xs font-sans tracking-wide py-2 px-4 border-b border-[#29483A]">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-2 text-center md:text-left mx-auto md:mx-0">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#C49A68] bg-[#151A18]/60 px-2 py-0.5 rounded text-[10px] uppercase tracking-wider">
            <ShieldCheck className="w-3 h-3 text-[#C49A68]" />
            Licensed & Insured
          </span>
          <span className="hidden sm:inline text-white/80">
            Proudly serving homeowners across the U.S. & Canada with fixed-price craftsmanship.
          </span>
          <span className="sm:hidden text-white/80">
            Serving U.S. & Canada Homeowners
          </span>
        </div>

        <div className="hidden md:flex items-center space-x-6 text-xs text-[#E4D7C5]">
          <a
            href={`tel:${siteConfig.contact.phoneClean}`}
            className="flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <PhoneCall className="w-3 h-3 text-[#C49A68]" />
            <span className="font-semibold">{siteConfig.contact.phone}</span>
          </a>
          <button
            onClick={() => setDismissed(true)}
            aria-label="Close notice"
            className="text-white/60 hover:text-white transition-colors p-1"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
