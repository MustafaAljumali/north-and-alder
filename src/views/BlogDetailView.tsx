import React from 'react';
import { ArrowRight, Clock, Calendar, Share2, Sparkles } from 'lucide-react';
import { Article } from '../types';
import { articlesData } from '../data/blog';

interface BlogDetailViewProps {
  article: Article;
  onNavigate: (path: string) => void;
}

export const BlogDetailView: React.FC<BlogDetailViewProps> = ({ article, onNavigate }) => {
  const relatedArticles = articlesData
    .filter((a) => a.id !== article.id)
    .slice(0, 2);

  return (
    <div className="space-y-12 py-8">
      {/* Article Header */}
      <div className="max-w-4xl mx-auto px-4 space-y-4 text-center">
        <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68] bg-[#E4D7C5]/40 px-3.5 py-1.5 rounded-full border border-[#DEDCD5]">
          {article.category} • {article.readTime}
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl text-[#151A18] font-normal leading-tight">
          {article.title}
        </h1>
        <p className="text-base text-[#667069] leading-relaxed max-w-2xl mx-auto">
          {article.excerpt}
        </p>

        <div className="pt-4 flex items-center justify-center gap-4 text-xs text-[#18352A]">
          <img src={article.author.avatar} alt={article.author.name} className="w-10 h-10 rounded-full object-cover border border-[#DEDCD5]" />
          <div className="text-left">
            <div className="font-bold">{article.author.name}</div>
            <div className="text-[11px] text-[#667069]">{article.author.role} • Published {article.publishedDate}</div>
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <div className="max-w-5xl mx-auto px-4">
        <div className="relative aspect-[16/9] rounded-3xl overflow-hidden border border-[#DEDCD5] shadow-xl">
          <img src={article.heroImage} alt={article.title} className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Article Content */}
      <article className="max-w-3xl mx-auto px-4 space-y-8 text-[#151A18] font-sans text-sm sm:text-base leading-relaxed">
        {article.sections.map((sec, i) => (
          <div key={i} className="space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#151A18] pt-2">
              {sec.heading}
            </h2>
            <p className="text-[#667069] leading-relaxed">{sec.body}</p>
          </div>
        ))}
      </article>

      {/* Article CTA Banner */}
      <div className="max-w-3xl mx-auto px-4">
        <div className="bg-[#18352A] text-white p-8 rounded-3xl border border-[#29483A] text-center space-y-4">
          <h3 className="font-serif text-2xl font-semibold text-white">
            Have questions about your project scope or budget?
          </h3>
          <p className="text-xs text-[#E4D7C5]/80">
            Talk directly with our project directors for a fixed-price consultation.
          </p>
          <button
            onClick={() => onNavigate('/quote')}
            className="bg-[#C49A68] hover:bg-[#d6aa78] text-[#151A18] font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-xl transition-all"
          >
            Request Free Proposal
          </button>
        </div>
      </div>
    </div>
  );
};
