import React from 'react';
import { ArrowRight, MapPin, Building, CheckCircle2, Phone, Calendar } from 'lucide-react';
import { LocationArea } from '../types';

interface LocationDetailViewProps {
  location: LocationArea;
  onNavigate: (path: string) => void;
}

export const LocationDetailView: React.FC<LocationDetailViewProps> = ({ location, onNavigate }) => {
  return (
    <div className="space-y-16 py-8">
      {/* Location Hero */}
      <section className="bg-[#151A18] text-[#F5F3EE] py-20 rounded-3xl overflow-hidden border border-[#29483A] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68] bg-[#18352A] px-3.5 py-1.5 rounded-full border border-[#29483A]">
              Local Service Area • {location.country === 'USA' ? 'United States' : 'Canada'}
            </span>
            <h1 className="font-serif text-4xl sm:text-6xl font-normal text-white">
              {location.cityName}, {location.stateOrProvince}
            </h1>
            <p className="text-lg text-[#C49A68] font-serif italic">
              "{location.tagline}"
            </p>
            <p className="text-sm text-[#E4D7C5]/80 font-sans leading-relaxed max-w-xl">
              {location.description}
            </p>

            <div className="pt-4 flex flex-wrap gap-4">
              <button
                onClick={() => onNavigate('/quote')}
                className="bg-[#C49A68] hover:bg-[#d6aa78] text-[#151A18] font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl transition-all flex items-center gap-2"
              >
                <span>Get {location.cityName} Estimate</span>
                <ArrowRight className="w-4 h-4 text-[#151A18]" />
              </button>
              <button
                onClick={() => onNavigate('/book')}
                className="border border-[#E4D7C5] hover:bg-[#E4D7C5]/20 text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl transition-all"
              >
                Book In-Home Visit
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#29483A] shadow-2xl">
              <img
                src={location.heroImage}
                alt={location.cityName}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Neighborhoods & Architectural Style */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-[#DEDCD5] space-y-4">
          <h3 className="font-serif text-2xl font-semibold text-[#151A18]">
            Neighborhoods & Communities Served
          </h3>
          <p className="text-xs text-[#667069]">
            NORTH & ALDER regularly manages active job sites in these primary districts:
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            {location.neighborhoodsServed.map((n, i) => (
              <span key={i} className="bg-[#F5F3EE] text-[#18352A] text-xs font-semibold px-3 py-1.5 rounded-lg border border-[#DEDCD5] flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#C49A68]" />
                {n}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-[#18352A] text-white p-8 rounded-3xl border border-[#29483A] space-y-4">
          <h3 className="font-serif text-2xl font-semibold text-[#C49A68]">
            Local Architectural Heritage
          </h3>
          <p className="text-xs text-[#E4D7C5]/90 leading-relaxed font-sans">
            {location.localArchitecturalStyle}
          </p>
          <div className="pt-2 border-t border-[#29483A] text-xs text-[#E4D7C5]/70">
            <strong>Contact & Office Note:</strong> {location.officeOrContactNote}
          </div>
        </div>
      </section>

      {/* Popular Projects in Area */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-white p-8 rounded-3xl border border-[#DEDCD5] space-y-4">
        <h3 className="font-serif text-2xl font-semibold text-[#151A18]">
          Most Popular Transformations in {location.cityName}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          {location.popularProjectsInArea.map((p, i) => (
            <div key={i} className="p-4 rounded-xl bg-[#F5F3EE] border border-[#DEDCD5] space-y-1">
              <div className="text-xs font-bold text-[#18352A] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#29483A]" />
                <span>{p}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 text-center space-y-4 pt-4">
        <h3 className="font-serif text-3xl text-[#151A18] font-bold">
          Planning a renovation in {location.cityName}?
        </h3>
        <button
          onClick={() => onNavigate('/quote')}
          className="bg-[#18352A] hover:bg-[#29483A] text-white text-xs font-bold uppercase tracking-wider px-8 py-3.5 rounded-xl transition-colors"
        >
          Request {location.cityName} Estimate
        </button>
      </section>
    </div>
  );
};
