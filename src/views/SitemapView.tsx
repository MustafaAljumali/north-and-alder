import React from 'react';
import { ArrowRight } from 'lucide-react';
import { servicesData } from '../data/services';
import { projectsData } from '../data/projects';
import { locationsData } from '../data/locations';
import { articlesData } from '../data/blog';

interface SitemapViewProps {
  onNavigate: (path: string) => void;
}

export const SitemapView: React.FC<SitemapViewProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <div className="border-b border-[#DEDCD5] pb-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68]">
          Navigation Architecture
        </span>
        <h1 className="font-serif text-4xl text-[#151A18] font-normal">Complete Site Map</h1>
        <p className="text-xs text-[#667069]">Directory of all pages and resources across the NORTH & ALDER network.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-xs">
        {/* Core Pages */}
        <div className="space-y-3 bg-white p-6 rounded-2xl border border-[#DEDCD5]">
          <h3 className="font-serif text-lg font-bold text-[#151A18] border-b border-[#DEDCD5] pb-2">Main Pages</h3>
          <ul className="space-y-2 text-[#667069]">
            <li><button onClick={() => onNavigate('/')} className="hover:text-[#18352A]">Home Showcase</button></li>
            <li><button onClick={() => onNavigate('/services')} className="hover:text-[#18352A]">Services Overview</button></li>
            <li><button onClick={() => onNavigate('/projects')} className="hover:text-[#18352A]">Completed Projects Gallery</button></li>
            <li><button onClick={() => onNavigate('/before-after')} className="hover:text-[#18352A]">Before & After Comparison</button></li>
            <li><button onClick={() => onNavigate('/process')} className="hover:text-[#18352A]">5-Step Craftsmanship Process</button></li>
            <li><button onClick={() => onNavigate('/financing')} className="hover:text-[#18352A]">Financing Calculator</button></li>
            <li><button onClick={() => onNavigate('/reviews')} className="hover:text-[#18352A]">Client Reviews & Proof</button></li>
            <li><button onClick={() => onNavigate('/about')} className="hover:text-[#18352A]">About NORTH & ALDER</button></li>
            <li><button onClick={() => onNavigate('/team')} className="hover:text-[#18352A]">Leadership Team</button></li>
            <li><button onClick={() => onNavigate('/quote')} className="hover:text-[#18352A]">Quote Estimator Wizard</button></li>
            <li><button onClick={() => onNavigate('/book')} className="hover:text-[#18352A]">Book Consultation</button></li>
            <li><button onClick={() => onNavigate('/contact')} className="hover:text-[#18352A]">Contact Concierge</button></li>
          </ul>
        </div>

        {/* Services Pages */}
        <div className="space-y-3 bg-white p-6 rounded-2xl border border-[#DEDCD5]">
          <h3 className="font-serif text-lg font-bold text-[#151A18] border-b border-[#DEDCD5] pb-2">Service Pages</h3>
          <ul className="space-y-2 text-[#667069]">
            {servicesData.map((s) => (
              <li key={s.id}>
                <button onClick={() => onNavigate(`/services/${s.slug}`)} className="hover:text-[#18352A] text-left">
                  {s.title}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Location Pages */}
        <div className="space-y-3 bg-white p-6 rounded-2xl border border-[#DEDCD5]">
          <h3 className="font-serif text-lg font-bold text-[#151A18] border-b border-[#DEDCD5] pb-2">Service Locations</h3>
          <ul className="space-y-2 text-[#667069]">
            {locationsData.map((l) => (
              <li key={l.id}>
                <button onClick={() => onNavigate(`/service-areas/${l.slug}`)} className="hover:text-[#18352A] text-left">
                  {l.cityName}, {l.stateOrProvince}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Case Studies & Articles */}
        <div className="space-y-3 bg-white p-6 rounded-2xl border border-[#DEDCD5]">
          <h3 className="font-serif text-lg font-bold text-[#151A18] border-b border-[#DEDCD5] pb-2">Case Studies & Journal</h3>
          <ul className="space-y-2 text-[#667069]">
            {projectsData.slice(0, 4).map((p) => (
              <li key={p.id}>
                <button onClick={() => onNavigate(`/projects/${p.slug}`)} className="hover:text-[#18352A] text-left truncate max-w-full">
                  Case Study: {p.title}
                </button>
              </li>
            ))}
            {articlesData.slice(0, 3).map((a) => (
              <li key={a.id}>
                <button onClick={() => onNavigate(`/blog/${a.slug}`)} className="hover:text-[#18352A] text-left truncate max-w-full">
                  Journal: {a.title}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
