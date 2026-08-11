import React from 'react';
import { MapPin, ArrowRight, Building, CheckCircle2 } from 'lucide-react';
import { locationsData } from '../data/locations';

interface ServiceAreasViewProps {
  onNavigate: (path: string) => void;
}

export const ServiceAreasView: React.FC<ServiceAreasViewProps> = ({ onNavigate }) => {
  const usLocations = locationsData.filter((l) => l.country === 'USA');
  const canadaLocations = locationsData.filter((l) => l.country === 'Canada');

  return (
    <div className="space-y-16 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68] bg-[#E4D7C5]/40 px-3.5 py-1.5 rounded-full border border-[#DEDCD5]">
          Local SEO Architecture
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl text-[#151A18] font-normal">
          North American Service Locations
        </h1>
        <p className="text-base text-[#667069] leading-relaxed">
          NORTH & ALDER operates regional design-build offices across premier metropolitan and suburban markets in the United States and Canada.
        </p>
      </div>

      {/* United States Locations */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="border-b border-[#DEDCD5] pb-3 flex items-center justify-between">
          <h2 className="font-serif text-3xl text-[#151A18] font-semibold flex items-center gap-2">
            <span className="text-xl">🇺🇸</span> United States Service Areas
          </h2>
          <span className="text-xs font-bold text-[#C49A68] uppercase tracking-wider">
            HQ: Austin, Texas
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {usLocations.map((loc) => (
            <div
              key={loc.id}
              onClick={() => onNavigate(`/service-areas/${loc.slug}`)}
              className="group cursor-pointer bg-white rounded-2xl border border-[#DEDCD5] overflow-hidden shadow-sm hover:shadow-xl transition-all p-6 sm:p-8 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-[#C49A68]">
                  <span>{loc.cityName}, {loc.stateOrProvince}</span>
                  <span className="bg-[#F5F3EE] px-2.5 py-1 rounded border border-[#DEDCD5] text-[#151A18]">
                    Regional Area
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-semibold text-[#151A18] group-hover:text-[#29483A]">
                  {loc.tagline}
                </h3>

                <p className="text-xs text-[#667069] line-clamp-3 leading-relaxed">
                  {loc.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#DEDCD5] flex items-center justify-between text-xs font-bold text-[#18352A] group-hover:text-[#C49A68]">
                <span>Neighborhoods: {loc.neighborhoodsServed.slice(0, 3).join(', ')}...</span>
                <span className="flex items-center gap-1 shrink-0">
                  View Area Page <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Canada Locations */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="border-b border-[#DEDCD5] pb-3 flex items-center justify-between">
          <h2 className="font-serif text-3xl text-[#151A18] font-semibold flex items-center gap-2">
            <span className="text-xl">🇨🇦</span> Canada Service Areas
          </h2>
          <span className="text-xs font-bold text-[#C49A68] uppercase tracking-wider">
            Office: Toronto, Ontario
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {canadaLocations.map((loc) => (
            <div
              key={loc.id}
              onClick={() => onNavigate(`/service-areas/${loc.slug}`)}
              className="group cursor-pointer bg-white rounded-2xl border border-[#DEDCD5] overflow-hidden shadow-sm hover:shadow-xl transition-all p-6 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-[#C49A68]">
                  <span>{loc.cityName}, {loc.stateOrProvince}</span>
                  <span className="bg-[#F5F3EE] px-2 py-0.5 rounded border border-[#DEDCD5] text-[#151A18]">
                    Canada
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-semibold text-[#151A18] group-hover:text-[#29483A]">
                  {loc.cityName}
                </h3>

                <p className="text-xs text-[#667069] line-clamp-2 leading-relaxed">
                  {loc.tagline}
                </p>
              </div>

              <div className="pt-3 border-t border-[#DEDCD5] flex items-center justify-between text-xs font-bold text-[#18352A] group-hover:text-[#C49A68]">
                <span>Explore {loc.cityName}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 text-center space-y-4 pt-8">
        <h3 className="font-serif text-3xl text-[#151A18] font-bold">
          Don't see your specific city listed?
        </h3>
        <p className="text-xs text-[#667069]">
          We routinely travel to adjacent counties and regional estate developments upon request.
        </p>
        <button
          onClick={() => onNavigate('/contact')}
          className="bg-[#18352A] hover:bg-[#29483A] text-white text-xs font-bold uppercase tracking-wider px-8 py-3.5 rounded-xl transition-colors"
        >
          Inquire About Your Location
        </button>
      </div>
    </div>
  );
};
