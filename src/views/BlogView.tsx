import React, { useState } from 'react';
import { ArrowRight, BookOpen, Clock, Tag } from 'lucide-react';
import { articlesData } from '../data/blog';

interface BlogViewProps {
  onNavigate: (path: string) => void;
}

const categories = ['All', 'Cost Guides', 'Outdoor Living', 'Materials & Craft', 'Process', 'Design Trends'];

export const BlogView: React.FC<BlogViewProps> = ({ onNavigate }) => {
  const [selectedCat, setSelectedCat] = useState('All');

  const filtered = selectedCat === 'All'
    ? articlesData
    : articlesData.filter((a) => a.category === selectedCat);

  return (
    <div className="space-y-16 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68] bg-[#E4D7C5]/40 px-3.5 py-1.5 rounded-full border border-[#DEDCD5]">
          Journal & Educational Resources
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl text-[#151A18] font-normal">
          Renovation Guidance & Design Journal
        </h1>
        <p className="text-base text-[#667069] leading-relaxed">
          Transparent cost guides, material comparisons, and architectural trends written by NORTH & ALDER project directors.
        </p>
      </div>

      {/* Category Pills */}
      <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setSelectedCat(c)}
            className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider border transition-all ${
              selectedCat === c
                ? 'bg-[#18352A] text-white border-[#18352A] shadow-md'
                : 'bg-white text-[#151A18] border-[#DEDCD5] hover:bg-[#F5F3EE]'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Articles Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((art) => (
          <div
            key={art.id}
            onClick={() => onNavigate(`/blog/${art.slug}`)}
            className="group cursor-pointer bg-white rounded-3xl border border-[#DEDCD5] overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <img src={art.heroImage} alt={art.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>

            <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex justify-between items-center text-[10px] uppercase font-bold text-[#C49A68]">
                  <span>{art.category}</span>
                  <span>{art.readTime}</span>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-[#151A18] group-hover:text-[#29483A]">
                  {art.title}
                </h3>
                <p className="text-xs text-[#667069] line-clamp-3 leading-relaxed">
                  {art.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-[#DEDCD5] flex items-center justify-between text-xs text-[#18352A]">
                <div className="flex items-center gap-2">
                  <img src={art.author.avatar} alt={art.author.name} className="w-6 h-6 rounded-full object-cover" />
                  <span className="font-semibold">{art.author.name}</span>
                </div>
                <span className="font-bold text-[#C49A68] flex items-center gap-1">
                  Read Article <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
