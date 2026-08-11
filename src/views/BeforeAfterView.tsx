import React from 'react';
import { BeforeAfterSlider } from '../components/ui/BeforeAfterSlider';
import { projectsData } from '../data/projects';
import { ArrowRight } from 'lucide-react';

interface BeforeAfterViewProps {
  onNavigate: (path: string) => void;
}

export const BeforeAfterView: React.FC<BeforeAfterViewProps> = ({ onNavigate }) => {
  const slidersList = projectsData.filter((p) => p.beforeImage && p.afterImage);

  return (
    <div className="space-y-16 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68] bg-[#E4D7C5]/40 px-3.5 py-1.5 rounded-full border border-[#DEDCD5]">
          Transformation Gallery
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl text-[#151A18] font-normal">
          Before & After Showcase
        </h1>
        <p className="text-base text-[#667069] leading-relaxed">
          Drag the sliders to see how NORTH & ALDER re-engineers spaces from outdated foundations to luxury architectural sanctuaries.
        </p>
      </div>

      <div className="max-w-5xl mx-auto px-4 space-y-16">
        {slidersList.map((project, idx) => (
          <div key={project.id} className="bg-white p-6 sm:p-10 rounded-3xl border border-[#DEDCD5] space-y-6 shadow-sm">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 border-b border-[#DEDCD5] pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68]">
                  Case Study 0{idx + 1} • {project.category}
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#151A18]">
                  {project.title}
                </h2>
                <p className="text-xs text-[#667069]">{project.location}</p>
              </div>

              <button
                onClick={() => onNavigate(`/projects/${project.slug}`)}
                className="text-xs font-bold uppercase tracking-wider text-[#18352A] hover:text-[#C49A68] flex items-center gap-1 transition-colors self-start sm:self-auto"
              >
                <span>Read Full Case Study</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <BeforeAfterSlider
              beforeImage={project.beforeImage!}
              afterImage={project.afterImage!}
              beforeLabel="Before"
              afterLabel="After — NORTH & ALDER"
              caption={`Challenge: ${project.challenge}`}
            />
          </div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto px-4 text-center space-y-4 pt-8">
        <h3 className="font-serif text-3xl text-[#151A18] font-bold">
          Ready to see what your home could become?
        </h3>
        <button
          onClick={() => onNavigate('/quote')}
          className="bg-[#18352A] hover:bg-[#29483A] text-white text-xs font-bold uppercase tracking-wider px-8 py-3.5 rounded-xl transition-colors"
        >
          Start Your Project Estimate
        </button>
      </div>
    </div>
  );
};
