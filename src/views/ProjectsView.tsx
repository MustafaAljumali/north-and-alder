import React, { useState } from 'react';
import { ArrowRight, MapPin, Calendar, DollarSign, Filter } from 'lucide-react';
import { projectsData } from '../data/projects';

interface ProjectsViewProps {
  onNavigate: (path: string) => void;
}

const categories = ['All', 'Kitchens', 'Bathrooms', 'Outdoor Living', 'Decks & Patios', 'Exteriors', 'Basements'];

export const ProjectsView: React.FC<ProjectsViewProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredProjects = selectedCategory === 'All'
    ? projectsData
    : projectsData.filter((p) => p.category === selectedCategory);

  return (
    <div className="space-y-16 py-12">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68] bg-[#E4D7C5]/40 px-3.5 py-1.5 rounded-full border border-[#DEDCD5]">
          Architectural Portfolio
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl text-[#151A18] font-normal">
          Showcase Of Completed Projects
        </h1>
        <p className="text-base text-[#667069] leading-relaxed">
          Explore real case studies from Austin to Toronto, Vancouver to Calgary. Filter by category to see our craftsmanship in action.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all border ${
              selectedCategory === cat
                ? 'bg-[#18352A] text-white border-[#18352A] shadow-md'
                : 'bg-white text-[#151A18] border-[#DEDCD5] hover:bg-[#F5F3EE]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((project, index) => (
          <div
            key={project.id}
            onClick={() => onNavigate(`/projects/${project.slug}`)}
            className="group cursor-pointer bg-white rounded-2xl border border-[#DEDCD5] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src={project.mainImage}
                alt={project.title}
                loading={index < 2 ? 'eager' : 'lazy'}
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-4 left-4 bg-[#151A18]/80 text-[#C49A68] text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded border border-[#29483A]">
                {project.category}
              </div>
              <div className="absolute top-4 right-4 bg-white/90 text-[#18352A] text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded border border-[#DEDCD5]">
                {project.investmentRange}
              </div>
            </div>

            <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#C49A68]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{project.location}</span>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-[#151A18] group-hover:text-[#29483A] transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs text-[#667069] line-clamp-2 leading-relaxed">
                  {project.subtitle}
                </p>
              </div>

              <div className="pt-4 border-t border-[#DEDCD5] flex items-center justify-between text-xs font-bold text-[#18352A]">
                <span>Timeline: {project.timeline}</span>
                <span className="group-hover:text-[#C49A68] flex items-center gap-1 transition-colors">
                  View Case Study <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="max-w-4xl mx-auto px-4 text-center space-y-4 pt-8">
        <h3 className="font-serif text-3xl text-[#151A18] font-bold">
          Want a similar transformation for your property?
        </h3>
        <p className="text-xs text-[#667069]">
          Our design team prepares custom 3D renderings and transparent fixed-price proposals.
        </p>
        <button
          onClick={() => onNavigate('/quote')}
          className="bg-[#18352A] hover:bg-[#29483A] text-white text-xs font-bold uppercase tracking-wider px-8 py-3.5 rounded-xl transition-colors"
        >
          Request Your Project Estimate
        </button>
      </div>
    </div>
  );
};
