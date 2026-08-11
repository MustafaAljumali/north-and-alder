import React from 'react';
import { ShieldCheck, Award, Heart, Sparkles, ArrowRight } from 'lucide-react';
import { teamData } from '../data/team';

interface AboutViewProps {
  onNavigate: (path: string) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-16 py-12">
      {/* Hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68] bg-[#E4D7C5]/40 px-3.5 py-1.5 rounded-full border border-[#DEDCD5]">
          Our Purpose & Philosophy
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl text-[#151A18] font-normal leading-tight">
          We don't just renovate houses.<br />
          <span className="italic font-serif text-[#18352A]">We create places people love coming home to.</span>
        </h1>
        <p className="text-base text-[#667069] leading-relaxed">
          Founded in 2014, NORTH & ALDER was born out of a desire to eliminate contractor friction through design-build cohesion, transparent fixed pricing, and uncompromising architectural standards.
        </p>
      </div>

      {/* Story Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-white rounded-3xl border border-[#DEDCD5] overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 p-8 sm:p-12 items-center">
        <div className="lg:col-span-6 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68]">
            The NORTH & ALDER Story
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#151A18] font-semibold">
            Rooted in Woodcraft & Architectural Integrity
          </h2>
          <p className="text-xs sm:text-sm text-[#667069] leading-relaxed">
            Named after the dense northern alder timber forests valued by traditional craftsmen for their stability and grain beauty, NORTH & ALDER unites architectural design, structural engineering, and master joinery under one roof.
          </p>
          <p className="text-xs sm:text-sm text-[#667069] leading-relaxed">
            By keeping architectural design, material curation, trade execution, and project management in-house, we eliminate the costly miscommunications and budget creep common with fragmented traditional contractors.
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#DEDCD5]">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
              alt="NORTH & ALDER Architectural Craftsmanship"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Core Values */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-2xl border border-[#DEDCD5] space-y-3">
          <span className="font-serif text-3xl font-bold text-[#C49A68]">01</span>
          <h3 className="font-serif text-2xl font-semibold text-[#151A18]">Fixed-Price Certainty</h3>
          <p className="text-xs text-[#667069] leading-relaxed">
            We conduct rigorous upfront spatial audits so that our proposals are 100% fixed-price. No surprise fees halfway through construction.
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-[#DEDCD5] space-y-3">
          <span className="font-serif text-3xl font-bold text-[#C49A68]">02</span>
          <h3 className="font-serif text-2xl font-semibold text-[#151A18]">Dust-Shield Environment</h3>
          <p className="text-xs text-[#667069] leading-relaxed">
            We treat your residence with extreme respect, installing negative-pressure HEPA air filtration and ZIP containment walls on every site.
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-[#DEDCD5] space-y-3">
          <span className="font-serif text-3xl font-bold text-[#C49A68]">03</span>
          <h3 className="font-serif text-2xl font-semibold text-[#151A18]">10-Year Guarantee</h3>
          <p className="text-xs text-[#667069] leading-relaxed">
            Our structural engineering and waterproofing assemblies carry a comprehensive 10-year structural warranty for complete peace of mind.
          </p>
        </div>
      </div>

      {/* Team Preview */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex justify-between items-end border-b border-[#DEDCD5] pb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68]">
              Leadership
            </span>
            <h2 className="font-serif text-3xl text-[#151A18] font-semibold">
              Meet Our Team
            </h2>
          </div>
          <button
            onClick={() => onNavigate('/team')}
            className="text-xs font-bold uppercase tracking-wider text-[#18352A] hover:text-[#C49A68] flex items-center gap-1"
          >
            <span>View Full Team</span> <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamData.map((m) => (
            <div key={m.id} className="bg-white rounded-2xl border border-[#DEDCD5] overflow-hidden shadow-sm p-6 space-y-3">
              <div className="aspect-square rounded-xl overflow-hidden border border-[#DEDCD5]">
                <img src={m.image} alt={m.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="font-serif text-xl font-semibold text-[#151A18]">{m.name}</h4>
                <p className="text-xs text-[#C49A68] font-semibold">{m.role}</p>
                <p className="text-[11px] text-[#667069] mt-1">{m.experience}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
