import React from 'react';
import { ArrowRight, Home } from 'lucide-react';

interface NotFoundViewProps {
  onNavigate: (path: string) => void;
}

export const NotFoundView: React.FC<NotFoundViewProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center space-y-6">
      <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68] bg-[#E4D7C5]/40 px-3.5 py-1.5 rounded-full border border-[#DEDCD5]">
        Error 404
      </span>
      <h1 className="font-serif text-5xl font-normal text-[#151A18]">Page Not Found</h1>
      <p className="text-sm text-[#667069] leading-relaxed max-w-md mx-auto">
        The architectural layout or resource you requested is unavailable or has moved.
      </p>
      <button
        onClick={() => onNavigate('/')}
        className="bg-[#18352A] hover:bg-[#29483A] text-white text-xs font-bold uppercase tracking-widest px-8 py-3.5 rounded-xl transition-all inline-flex items-center gap-2"
      >
        <Home className="w-4 h-4 text-[#C49A68]" />
        <span>Return To Home Showcase</span>
      </button>
    </div>
  );
};
