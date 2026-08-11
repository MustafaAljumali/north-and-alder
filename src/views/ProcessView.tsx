import React from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, FileText, Sparkles, Hammer, Heart } from 'lucide-react';

interface ProcessViewProps {
  onNavigate: (path: string) => void;
}

const stepsDetail = [
  {
    step: '01',
    title: 'Tell Us Your Vision',
    icon: FileText,
    subtitle: 'Initial Contact & Project Scope',
    description: 'Complete our 2-minute interactive quote wizard or call our concierge desk. We gather your primary goals, property location, timeline, and rough budget expectations.',
    highlights: [
      'Zero pressure initial alignment',
      'Confidential property review',
      'Preliminary feasibility evaluation'
    ]
  },
  {
    step: '02',
    title: 'Free Architectural Consultation',
    icon: Sparkles,
    subtitle: 'In-Home or Virtual Design Session',
    description: 'A NORTH & ALDER senior project director meets with you at your residence or via high-fidelity video call. We evaluate sightlines, structural walls, lighting, and plumbing locations.',
    highlights: [
      'In-home site measurements & photo audit',
      'Material sample viewing (stone, wood, tile)',
      'Budget parameter confirmation'
    ]
  },
  {
    step: '03',
    title: 'Design & Fixed-Price Proposal',
    icon: CheckCircle2,
    subtitle: '3D Renderings & Line-Item Transparency',
    description: 'We generate architectural 3D visualizations showcasing cabinet layouts, stone slabs, and lighting arrays. We present a 100% fixed-price proposal — no open-ended cost-plus surprises.',
    highlights: [
      'Photorealistic 3D walkthroughs',
      'Detailed itemized materials specification',
      'Fixed-price guarantee & fixed schedule'
    ]
  },
  {
    step: '04',
    title: 'We Build With Precision',
    icon: Hammer,
    subtitle: 'Clean, Dust-Shielded Execution',
    description: 'Our master carpenters, stone masons, and trade specialists execute your build under the supervision of a dedicated project manager. We install negative-pressure air scrubbing to keep your home dust-free.',
    highlights: [
      'ZIP-wall dust containment & HEPA filtration',
      'Daily photo & progress updates',
      'Municipal trade permits & inspections managed'
    ]
  },
  {
    step: '05',
    title: 'Enjoy Your New Space',
    icon: Heart,
    subtitle: 'White-Glove Handover & 10-Year Warranty',
    description: 'We conduct a thorough white-glove walk-through, seal all natural stone surfaces, test all mechanicals, and hand over your comprehensive 10-Year Structural Warranty package.',
    highlights: [
      'White-glove deep cleaning service',
      '10-Year Structural Warranty certificate',
      'Ongoing customer support'
    ]
  }
];

export const ProcessView: React.FC<ProcessViewProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-16 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68] bg-[#E4D7C5]/40 px-3.5 py-1.5 rounded-full border border-[#DEDCD5]">
          Predictable Craftsmanship
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl text-[#151A18] font-normal">
          How We Work: The 5-Step Process
        </h1>
        <p className="text-base text-[#667069] leading-relaxed">
          Renovating should be an exciting creative journey, not a stressful ordeal. Here is how NORTH & ALDER delivers flawless execution on every site.
        </p>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {stepsDetail.map((s, idx) => (
          <div key={idx} className="bg-white p-8 sm:p-10 rounded-3xl border border-[#DEDCD5] shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-3 text-center lg:text-left space-y-1">
              <span className="font-serif text-5xl font-bold text-[#C49A68] block">{s.step}</span>
              <span className="text-xs font-bold uppercase tracking-widest text-[#18352A] block">{s.subtitle}</span>
            </div>

            <div className="lg:col-span-9 space-y-4 border-t lg:border-t-0 lg:border-l border-[#DEDCD5] pt-4 lg:pt-0 lg:pl-8">
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#151A18]">{s.title}</h3>
              <p className="text-xs sm:text-sm text-[#667069] leading-relaxed">{s.description}</p>
              
              <div className="pt-2 flex flex-wrap gap-2">
                {s.highlights.map((h, i) => (
                  <span key={i} className="bg-[#F5F3EE] text-[#18352A] text-xs font-semibold px-3 py-1 rounded-md border border-[#DEDCD5]">
                    ✓ {h}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto px-4 text-center space-y-6 pt-8">
        <h2 className="font-serif text-3xl sm:text-4xl text-[#151A18] font-bold">
          Ready to experience the NORTH & ALDER standard?
        </h2>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => onNavigate('/quote')}
            className="bg-[#18352A] hover:bg-[#29483A] text-white font-bold text-xs uppercase tracking-widest px-8 py-3.5 rounded-xl transition-all"
          >
            Start Step 01: Free Estimate
          </button>
          <button
            onClick={() => onNavigate('/book')}
            className="border border-[#18352A] text-[#18352A] font-bold text-xs uppercase tracking-widest px-7 py-3.5 rounded-xl transition-all"
          >
            Book Free Consultation
          </button>
        </div>
      </div>
    </div>
  );
};
