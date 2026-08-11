import React from 'react';
import { BookingSystem } from '../components/forms/BookingSystem';

interface BookingViewProps {
  onNavigate: (path: string) => void;
}

export const BookingView: React.FC<BookingViewProps> = ({ onNavigate }) => {
  return (
    <div className="py-8 space-y-8">
      <div className="max-w-7xl mx-auto px-4 text-center max-w-2xl space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68] bg-[#E4D7C5]/40 px-3.5 py-1.5 rounded-full border border-[#DEDCD5]">
          Design Consultation
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl text-[#151A18] font-normal">
          Book Architectural Consultation
        </h1>
        <p className="text-xs text-[#667069]">
          Choose an in-home site visit, virtual 3D walkthrough, or design studio session.
        </p>
      </div>

      <BookingSystem onComplete={() => window.scrollTo(0, 0)} />
    </div>
  );
};
