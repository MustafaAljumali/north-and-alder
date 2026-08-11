import React from 'react';
import { ArrowRight, CheckCircle2, AlertCircle, Sparkles, HelpCircle, ShieldCheck, MapPin } from 'lucide-react';
import { Service } from '../types';
import { BeforeAfterSlider } from '../components/ui/BeforeAfterSlider';
import { projectsData } from '../data/projects';
import { locationsData } from '../data/locations';

interface ServiceDetailViewProps {
  service: Service;
  onNavigate: (path: string) => void;
}

export const ServiceDetailView: React.FC<ServiceDetailViewProps> = ({ service, onNavigate }) => {
  const relatedProjects = projectsData.filter((p) =>
    p.category.toLowerCase().includes(service.title.toLowerCase().split(' ')[0]) ||
    service.title.toLowerCase().includes(p.category.toLowerCase())
  );

  return (
    <div className="space-y-16 py-8">
      {/* 1. HERO */}
      <section className="relative bg-[#151A18] text-[#F5F3EE] py-20 rounded-3xl overflow-hidden border border-[#29483A] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68] bg-[#18352A] px-3.5 py-1.5 rounded-full border border-[#29483A]">
              Architectural Service
            </span>
            <h1 className="font-serif text-4xl sm:text-6xl font-normal text-white">
              {service.title}
            </h1>
            <p className="text-lg text-[#C49A68] italic font-serif">
              "{service.subtitle}"
            </p>
            <p className="text-sm text-[#E4D7C5]/80 font-sans leading-relaxed max-w-xl">
              {service.fullDescription}
            </p>

            <div className="pt-4 flex flex-wrap gap-4">
              <button
                onClick={() => onNavigate('/quote')}
                className="bg-[#C49A68] hover:bg-[#d6aa78] text-[#151A18] font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl transition-all flex items-center gap-2"
              >
                <span>Request Fixed-Price Quote</span>
                <ArrowRight className="w-4 h-4 text-[#151A18]" />
              </button>
              <button
                onClick={() => onNavigate('/book')}
                className="border border-[#E4D7C5] hover:bg-[#E4D7C5]/20 text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl transition-all"
              >
                Book Design Consultation
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#29483A] shadow-2xl">
              <img
                src={service.heroImage}
                alt={service.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. PAIN POINTS vs BENEFITS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-red-50/50 p-8 rounded-2xl border border-red-200/60 space-y-4">
          <div className="flex items-center gap-2 text-red-900 font-serif text-2xl font-semibold">
            <AlertCircle className="w-5 h-5 text-red-700" />
            <h3>Common Frustrations We Solve</h3>
          </div>
          <ul className="space-y-2.5 text-xs text-red-900/80 font-sans">
            {service.painPoints.map((pt, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-red-600 font-bold">•</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-[#18352A] text-white p-8 rounded-2xl border border-[#29483A] space-y-4">
          <div className="flex items-center gap-2 text-[#C49A68] font-serif text-2xl font-semibold">
            <Sparkles className="w-5 h-5" />
            <h3>The NORTH & ALDER Advantage</h3>
          </div>
          <ul className="space-y-2.5 text-xs text-[#E4D7C5]/90 font-sans">
            {service.benefits.map((b, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#C49A68] shrink-0 mt-0.5" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. WHAT IS INCLUDED */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-white p-8 sm:p-12 rounded-3xl border border-[#DEDCD5] space-y-6">
        <div className="border-b border-[#DEDCD5] pb-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68]">
            Complete Scope
          </span>
          <h2 className="font-serif text-3xl text-[#151A18] font-semibold">
            What Is Included In Every {service.title} Project
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {service.includes.map((inc, i) => (
            <div key={i} className="p-4 rounded-xl bg-[#F5F3EE] border border-[#DEDCD5] space-y-1">
              <div className="text-xs font-bold text-[#18352A] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#29483A]" />
                <span>Feature 0{i + 1}</span>
              </div>
              <p className="text-xs text-[#667069] leading-relaxed">{inc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. BEFORE & AFTER VISUAL */}
      {service.beforeAfter && (
        <section className="max-w-5xl mx-auto px-4 space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68]">
              Transformation Spotlight
            </span>
            <h2 className="font-serif text-3xl text-[#151A18] font-semibold">
              Before & After Comparison
            </h2>
          </div>
          <BeforeAfterSlider
            beforeImage={service.beforeAfter.beforeImage}
            afterImage={service.beforeAfter.afterImage}
            caption={service.beforeAfter.caption}
          />
        </section>
      )}

      {/* 5. PROCESS STEPS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68]">
            Execution Workflow
          </span>
          <h2 className="font-serif text-3xl text-[#151A18] font-semibold">
            How We Execute {service.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {service.processSteps.map((p, idx) => (
            <div key={idx} className="bg-white p-5 rounded-xl border border-[#DEDCD5] space-y-2">
              <span className="text-xs font-bold text-[#C49A68] uppercase tracking-wider block">
                Stage 0{idx + 1}
              </span>
              <h4 className="font-serif text-lg font-semibold text-[#151A18]">{p.title}</h4>
              <p className="text-xs text-[#667069] leading-relaxed">{p.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. FAQS */}
      <section className="max-w-4xl mx-auto px-4 space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68]">
            Frequently Asked Questions
          </span>
          <h2 className="font-serif text-3xl text-[#151A18] font-semibold">
            {service.title} Questions & Answers
          </h2>
        </div>

        <div className="space-y-4">
          {service.faqs.map((faq, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-[#DEDCD5] space-y-2">
              <h4 className="font-serif text-xl font-semibold text-[#151A18] flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#C49A68]" />
                {faq.question}
              </h4>
              <p className="text-xs text-[#667069] leading-relaxed pl-6">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. FINAL SERVICE CTA */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-[#18352A] text-[#F5F3EE] rounded-3xl p-8 sm:p-12 text-center space-y-6">
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-white">
            Ready to start your {service.title} project?
          </h2>
          <p className="text-xs sm:text-sm text-[#E4D7C5]/80 max-w-lg mx-auto">
            Get an accurate fixed-price estimate or book an in-home design consultation with our regional team.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onNavigate('/quote')}
              className="bg-[#C49A68] hover:bg-[#d6aa78] text-[#151A18] font-bold text-xs uppercase tracking-widest px-8 py-3.5 rounded-xl transition-all"
            >
              Start Free Quote
            </button>
            <button
              onClick={() => onNavigate('/book')}
              className="border border-[#E4D7C5] hover:bg-[#E4D7C5]/20 text-white font-bold text-xs uppercase tracking-widest px-7 py-3.5 rounded-xl transition-all"
            >
              Book Consultation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
