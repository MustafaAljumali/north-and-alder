import React from 'react';
import { ArrowRight, MapPin, Calendar, DollarSign, CheckCircle2, Quote, Sparkles } from 'lucide-react';
import { Project } from '../types';
import { BeforeAfterSlider } from '../components/ui/BeforeAfterSlider';
import { projectsData } from '../data/projects';

interface ProjectDetailViewProps {
  project: Project;
  onNavigate: (path: string) => void;
}

export const ProjectDetailView: React.FC<ProjectDetailViewProps> = ({ project, onNavigate }) => {
  const relatedProjects = projectsData
    .filter((p) => p.id !== project.id && p.category === project.category)
    .slice(0, 2);

  return (
    <div className="space-y-16 py-8">
      {/* Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68] bg-[#E4D7C5]/40 px-3 py-1 rounded border border-[#DEDCD5]">
              {project.category}
            </span>
            <span className="text-xs font-semibold text-[#667069] flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#C49A68]" />
              {project.location}
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl text-[#151A18] font-normal leading-tight">
            {project.title}
          </h1>
          <p className="text-lg text-[#18352A] font-medium italic">
            "{project.subtitle}"
          </p>
        </div>

        {/* Hero Image */}
        <div className="relative aspect-[16/9] rounded-3xl overflow-hidden border border-[#DEDCD5] shadow-2xl">
          <img
            src={project.mainImage}
            alt={project.title}
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Project Metadata Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-white p-6 rounded-2xl border border-[#DEDCD5] shadow-sm text-xs">
          <div>
            <span className="text-[#667069] uppercase font-semibold text-[10px] block">Location</span>
            <span className="font-bold text-[#151A18] text-sm">{project.location}</span>
          </div>
          <div>
            <span className="text-[#667069] uppercase font-semibold text-[10px] block">Category</span>
            <span className="font-bold text-[#151A18] text-sm">{project.category}</span>
          </div>
          <div>
            <span className="text-[#667069] uppercase font-semibold text-[10px] block">Duration</span>
            <span className="font-bold text-[#151A18] text-sm">{project.timeline}</span>
          </div>
          <div>
            <span className="text-[#667069] uppercase font-semibold text-[10px] block">Investment Tier</span>
            <span className="font-bold text-[#18352A] text-sm">{project.investmentRange}</span>
          </div>
        </div>
      </section>

      {/* Challenge & Solution */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl border border-[#DEDCD5] space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68]">
            01. The Challenge
          </span>
          <h3 className="font-serif text-2xl font-semibold text-[#151A18]">
            Design Constraints & Goals
          </h3>
          <p className="text-xs sm:text-sm text-[#667069] leading-relaxed">
            {project.challenge}
          </p>
        </div>

        <div className="bg-[#18352A] text-white p-8 rounded-2xl border border-[#29483A] space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68]">
            02. The Architectural Solution
          </span>
          <h3 className="font-serif text-2xl font-semibold text-white">
            Engineering & Execution
          </h3>
          <p className="text-xs sm:text-sm text-[#E4D7C5]/90 leading-relaxed">
            {project.solution}
          </p>
        </div>
      </section>

      {/* Before & After Slider */}
      {project.beforeImage && project.afterImage && (
        <section className="max-w-5xl mx-auto px-4 space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68]">
              Interactive Comparison
            </span>
            <h2 className="font-serif text-3xl text-[#151A18] font-semibold">
              Before & After Transformation
            </h2>
          </div>
          <BeforeAfterSlider
            beforeImage={project.beforeImage}
            afterImage={project.afterImage}
            beforeLabel="Before"
            afterLabel="After — NORTH & ALDER"
          />
        </section>
      )}

      {/* Photo Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="border-b border-[#DEDCD5] pb-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68]">
            Visual Details
          </span>
          <h2 className="font-serif text-3xl text-[#151A18] font-semibold">
            Project Gallery
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {project.galleryImages.map((img, i) => (
            <div key={i} className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#DEDCD5]">
              <img src={img} alt={`Gallery ${i}`} loading="lazy" decoding="async" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
          ))}
        </div>
      </section>

      {/* Highlights & Materials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-white p-8 rounded-3xl border border-[#DEDCD5] grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h3 className="font-serif text-2xl font-semibold text-[#151A18]">
            Key Project Highlights
          </h3>
          <ul className="space-y-2 text-xs text-[#667069]">
            {project.highlights.map((hl, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#29483A] shrink-0 mt-0.5" />
                <span>{hl}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <h3 className="font-serif text-2xl font-semibold text-[#151A18]">
            Architectural Materials Specified
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.materialsUsed.map((mat, idx) => (
              <span key={idx} className="bg-[#F5F3EE] text-[#18352A] text-xs font-semibold px-3 py-1.5 rounded-lg border border-[#DEDCD5]">
                {mat}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Quote */}
      <section className="max-w-4xl mx-auto px-4">
        <div className="bg-[#151A18] text-[#F5F3EE] p-8 sm:p-12 rounded-3xl border border-[#29483A] space-y-4 text-center">
          <Quote className="w-8 h-8 text-[#C49A68] mx-auto opacity-80" />
          <p className="font-serif text-xl sm:text-2xl text-white italic leading-relaxed">
            "{project.clientQuote.text}"
          </p>
          <div className="pt-2 text-xs">
            <div className="font-bold text-[#C49A68]">{project.clientQuote.author}</div>
            <div className="text-[#E4D7C5]/70">{project.clientQuote.role}</div>
          </div>
        </div>
      </section>

      {/* Related Projects & CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <h3 className="font-serif text-3xl text-[#151A18] font-bold">
          Ready to discuss a custom project like this?
        </h3>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => onNavigate('/quote')}
            className="bg-[#18352A] hover:bg-[#29483A] text-white font-bold text-xs uppercase tracking-widest px-8 py-3.5 rounded-xl transition-all"
          >
            Start Your Estimate
          </button>
          <button
            onClick={() => onNavigate('/projects')}
            className="border border-[#18352A] text-[#18352A] font-bold text-xs uppercase tracking-widest px-7 py-3.5 rounded-xl transition-all"
          >
            Explore More Work
          </button>
        </div>
      </section>
    </div>
  );
};
