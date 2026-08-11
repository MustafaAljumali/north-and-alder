import React from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { servicesData } from '../data/services';

interface ServicesViewProps {
  onNavigate: (path: string) => void;
}

export const ServicesView: React.FC<ServicesViewProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-16 py-12">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68] bg-[#E4D7C5]/40 px-3.5 py-1.5 rounded-full border border-[#DEDCD5]">
          Full Scope Capabilities
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl text-[#151A18] font-normal">
          Architectural Renovation & Outdoor Living Services
        </h1>
        <p className="text-base text-[#667069] leading-relaxed">
          Every project is handled under a unified design-build umbrella with transparent fixed pricing and a 10-year structural warranty.
        </p>
      </div>

      {/* Services List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {servicesData.map((service, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <div
              key={service.id}
              className={`bg-white rounded-3xl border border-[#DEDCD5] overflow-hidden shadow-sm hover:shadow-xl transition-all grid grid-cols-1 lg:grid-cols-12 gap-8 p-8 sm:p-12 items-center`}
            >
              <div className={`lg:col-span-6 space-y-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68] block">
                  Service 0{idx + 1}
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#151A18] font-semibold">
                  {service.title}
                </h2>
                <p className="text-sm text-[#18352A] font-medium italic">
                  "{service.subtitle}"
                </p>
                <p className="text-xs sm:text-sm text-[#667069] leading-relaxed">
                  {service.fullDescription}
                </p>

                <div className="space-y-2 pt-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#151A18]">
                    Signature Features Included:
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#667069]">
                    {service.includes.slice(0, 4).map((inc, i) => (
                      <li key={i} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#29483A] shrink-0" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 flex items-center gap-4 border-t border-[#DEDCD5]">
                  <button
                    onClick={() => onNavigate(`/services/${service.slug}`)}
                    className="bg-[#18352A] hover:bg-[#29483A] text-white text-xs uppercase tracking-wider font-bold px-6 py-3 rounded-xl transition-all flex items-center gap-2"
                  >
                    <span>View Service Page</span>
                    <ArrowRight className="w-4 h-4 text-[#C49A68]" />
                  </button>

                  <span className="text-xs font-bold text-[#18352A] bg-[#F5F3EE] px-3 py-2 rounded-lg border border-[#DEDCD5]">
                    Est. Range: {service.priceRange}
                  </span>
                </div>
              </div>

              <div className={`lg:col-span-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#DEDCD5] shadow-md">
                  <img
                    src={service.heroImage}
                    alt={service.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quote Banner */}
      <div className="max-w-4xl mx-auto px-4 text-center space-y-4 pt-8">
        <h3 className="font-serif text-3xl text-[#151A18] font-bold">
          Looking for a custom combination of services?
        </h3>
        <p className="text-xs text-[#667069]">
          We specialize in multi-phase whole home and outdoor living integration.
        </p>
        <button
          onClick={() => onNavigate('/quote')}
          className="bg-[#C49A68] hover:bg-[#d6aa78] text-[#151A18] text-xs font-bold uppercase tracking-wider px-8 py-3.5 rounded-xl transition-colors"
        >
          Start Your Custom Estimate
        </button>
      </div>
    </div>
  );
};
