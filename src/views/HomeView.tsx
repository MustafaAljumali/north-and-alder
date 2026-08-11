import React from 'react';
import { ArrowRight, Star, ShieldCheck, Award, CheckCircle2, PhoneCall, Sparkles, MoveRight, ChevronRight, Calculator, Calendar } from 'lucide-react';
import { siteConfig } from '../config/site';
import { servicesData } from '../data/services';
import { projectsData } from '../data/projects';
import { reviewsData, reviewStats } from '../data/reviews';
import { locationsData } from '../data/locations';
import { articlesData } from '../data/blog';
import { Reveal, RevealGroup, RevealItem } from '../components/ui/Reveal';
import { BeforeAfterSlider } from '../components/ui/BeforeAfterSlider';
import { FinancingCalculator } from '../components/ui/FinancingCalculator';

interface HomeViewProps {
  onNavigate: (path: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  const [activeTransformationIndex, setActiveTransformationIndex] = React.useState(0);
  const featuredProjects = projectsData.slice(0, 4);
  const featuredServices = servicesData;
  const featuredReviews = reviewsData.slice(0, 3);
  const featuredArticles = articlesData.slice(0, 3);

  return (
    <div className="space-y-24 sm:space-y-32 pb-16">
      
      {/* 01. HERO SECTION — Full-Screen Cinematic Experience with Delayed Text Entrance */}
      <section className="relative h-screen min-h-[650px] w-full flex items-center justify-center overflow-hidden bg-[#151A18] mt-0 mb-8">
        {/* Full-bleed Background Photography */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85"
            alt="North & Alder Luxury Renovation"
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover object-center transform scale-105 transition-transform duration-1000 ease-out"
          />
          {/* Dual Overlay Gradients for Legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#151A18]/95 via-[#151A18]/80 to-[#151A18]/45 z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#151A18] via-transparent to-[#151A18]/60 z-10" />
        </div>

        {/* Hero Content Overlay */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-10 space-y-6 text-white">
              <Reveal direction="down" delay={0.4}>
                <div className="flex items-center gap-2 text-xs font-sans font-bold text-[#C49A68] uppercase tracking-widest">
                  <Sparkles className="w-4 h-4 text-[#C49A68]" />
                  <span>PREMIUM RENOVATION & OUTDOOR LIVING • U.S. & CANADA</span>
                </div>
              </Reveal>

              <Reveal direction="up" delay={0.55}>
                <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal leading-[1.08] tracking-tight text-white drop-shadow-md">
                  Transform Your Home.<br />
                  <span className="font-serif italic text-[#C49A68]">Elevate Your Everyday.</span>
                </h1>
              </Reveal>

              <Reveal direction="up" delay={0.65}>
                <p className="text-base sm:text-xl text-[#DEDCD5] font-sans max-w-2xl leading-relaxed font-light drop-shadow-sm">
                  Thoughtfully designed interior remodels, outdoor living spaces, and complete property transformations built around your lifestyle across the U.S. and Canada.
                </p>
              </Reveal>

              {/* CTAs */}
              <Reveal direction="up" delay={0.75}>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
                  <button
                    onClick={() => onNavigate('/quote')}
                    className="bg-[#C49A68] hover:bg-[#b08858] text-[#151A18] font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-xl shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-3 group active:scale-98"
                  >
                    <span>{siteConfig.navigation.cta.primary}</span>
                    <ArrowRight className="w-4 h-4 text-[#151A18] group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button
                    onClick={() => onNavigate('/projects')}
                    className="bg-[#18352A]/80 hover:bg-[#18352A] backdrop-blur-md border border-[#C49A68]/40 text-white font-bold text-xs uppercase tracking-widest px-7 py-4 rounded-xl transition-all text-center shadow-lg"
                  >
                    {siteConfig.navigation.cta.secondary}
                  </button>
                </div>
              </Reveal>

              {/* Trust Indicators */}
              <Reveal direction="up" delay={0.85}>
                <div className="pt-8 border-t border-[#DEDCD5]/20 grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs font-sans text-[#E4D7C5]">
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[#C49A68]" />
                    <span className="font-semibold text-white">Licensed & Insured</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Award className="w-4 h-4 text-[#C49A68]" />
                    <span className="font-semibold text-white">10+ Years Experience</span>
                  </div>
                  <div className="flex items-center gap-2.5 col-span-2 sm:col-span-1">
                    <div className="flex text-[#C49A68]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#C49A68]" />
                      ))}
                    </div>
                    <span className="font-bold text-white">4.9 / 5 (500+ Homes)</span>
                  </div>
                </div>
              </Reveal>
            </div>

          </div>
        </div>
      </section>

      {/* 02. STATS & CREDIBILITY BANNER */}
      <section className="bg-[#18352A] text-[#F5F3EE] py-12 border-y border-[#29483A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealGroup className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <RevealItem className="space-y-1">
              <div className="font-serif text-4xl sm:text-5xl font-bold text-white">10+</div>
              <div className="text-xs uppercase tracking-widest text-[#C49A68] font-semibold">Years Experience</div>
              <div className="text-[11px] text-[#E4D7C5]/70">Founded in 2014</div>
            </RevealItem>

            <RevealItem className="space-y-1">
              <div className="font-serif text-4xl sm:text-5xl font-bold text-white">500+</div>
              <div className="text-xs uppercase tracking-widest text-[#C49A68] font-semibold">Homeowners Served</div>
              <div className="text-[11px] text-[#E4D7C5]/70">Across U.S. & Canada</div>
            </RevealItem>

            <RevealItem className="space-y-1">
              <div className="font-serif text-4xl sm:text-5xl font-bold text-white">4.9 / 5</div>
              <div className="text-xs uppercase tracking-widest text-[#C49A68] font-semibold">Client Satisfaction</div>
              <div className="text-[11px] text-[#E4D7C5]/70">Verified Reviews</div>
            </RevealItem>

            <RevealItem className="space-y-1">
              <div className="font-serif text-4xl sm:text-5xl font-bold text-white">100%</div>
              <div className="text-xs uppercase tracking-widest text-[#C49A68] font-semibold">Fixed-Price Quote</div>
              <div className="text-[11px] text-[#E4D7C5]/70">No Surprise Fees</div>
            </RevealItem>
          </RevealGroup>
        </div>
      </section>

      {/* 03. CORE SERVICES — Asymmetric Editorial Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#DEDCD5] pb-6">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68]">
              Architectural Offerings
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#151A18] font-semibold">
              Crafted Around The Way You Live
            </h2>
          </div>
          <button
            onClick={() => onNavigate('/services')}
            className="text-xs font-bold uppercase tracking-widest text-[#18352A] hover:text-[#C49A68] flex items-center gap-2 transition-colors self-start md:self-end"
          >
            <span>Explore All 7 Services</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <RevealGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredServices.map((service) => (
            <RevealItem key={service.id}>
              <div className="group bg-white rounded-2xl border border-[#DEDCD5] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={service.heroImage}
                    alt={service.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-[#18352A] text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded border border-[#DEDCD5]">
                    {service.priceRange.split('–')[0]} +
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl text-[#151A18] font-semibold group-hover:text-[#29483A] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs text-[#667069] line-clamp-2 leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#DEDCD5] flex items-center justify-between">
                    <button
                      onClick={() => onNavigate(`/services/${service.slug}`)}
                      className="text-xs font-bold uppercase tracking-wider text-[#18352A] group-hover:text-[#C49A68] flex items-center gap-1.5 transition-colors"
                    >
                      <span>Service Details</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* 04. FEATURED PROJECTS PORTFOLIO */}
      <section className="bg-[#151A18] text-[#F5F3EE] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#29483A] pb-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68]">
                Featured Portfolio
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-white font-semibold">
                Recent Transformations
              </h2>
            </div>
            <button
              onClick={() => onNavigate('/projects')}
              className="text-xs font-bold uppercase tracking-widest text-[#C49A68] hover:text-white flex items-center gap-2 transition-colors"
            >
              <span>View Full Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <RevealGroup className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map((project) => (
              <RevealItem key={project.id}>
                <div
                  onClick={() => onNavigate(`/projects/${project.slug}`)}
                  className="group cursor-pointer bg-[#18352A]/40 rounded-2xl border border-[#29483A] overflow-hidden hover:border-[#C49A68] transition-all duration-300"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={project.mainImage}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#151A18] via-transparent to-transparent opacity-80" />

                    <div className="absolute top-4 left-4 bg-[#151A18]/80 text-[#C49A68] text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded border border-[#29483A]">
                      {project.category}
                    </div>

                    <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                      <span className="text-xs text-[#C49A68] font-semibold">{project.location}</span>
                      <h3 className="font-serif text-2xl font-semibold group-hover:text-[#C49A68] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs text-[#E4D7C5]/70 line-clamp-1">{project.subtitle}</p>
                    </div>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* 05. INTERACTIVE BEFORE & AFTER TRANSFORMATION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68]">
            Visual Proof
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#151A18] font-semibold">
            See The Transformation
          </h2>
          <p className="text-xs text-[#667069]">
            Select a renovation category below and drag the handle left or right to explore real before and after results.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto">
          {projectsData.map((project, index) => (
            <button
              key={project.id}
              onClick={() => setActiveTransformationIndex(index)}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all border ${
                activeTransformationIndex === index
                  ? 'bg-[#18352A] text-white border-[#18352A] shadow-md'
                  : 'bg-white text-[#667069] border-[#DEDCD5] hover:border-[#29483A] hover:text-[#18352A]'
              }`}
            >
              {project.category}
            </button>
          ))}
        </div>

        <div className="max-w-4xl mx-auto">
          <BeforeAfterSlider
            key={projectsData[activeTransformationIndex].id}
            beforeImage={projectsData[activeTransformationIndex].beforeImage!}
            afterImage={projectsData[activeTransformationIndex].afterImage!}
            beforeLabel="Before Renovation"
            afterLabel="After — NORTH & ALDER"
            caption={`${projectsData[activeTransformationIndex].title}: ${projectsData[activeTransformationIndex].subtitle}`}
          />
        </div>

        <div className="text-center">
          <button
            onClick={() => onNavigate('/before-after')}
            className="border border-[#18352A] hover:bg-[#18352A] hover:text-white text-[#18352A] text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-xl transition-colors"
          >
            Explore All 7 Before & After Case Studies
          </button>
        </div>
      </section>

      {/* 06. OUR 5-STEP CRAFTSMANSHIP PROCESS */}
      <section className="bg-[#E4D7C5]/30 py-20 border-y border-[#DEDCD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68]">
              Methodology
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#151A18] font-semibold">
              The 5-Step Craftsmanship Process
            </h2>
            <p className="text-xs text-[#667069]">
              From initial spark to final white-glove walk-through, every stage is guided with transparent precision.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { step: '01', title: 'Tell Us Your Vision', desc: 'Complete our multi-step quote wizard or call our concierge.' },
              { step: '02', title: 'Free Consultation', desc: 'In-home or virtual 3D design evaluation with project directors.' },
              { step: '03', title: 'Design & Estimate', desc: 'Fixed-price line item proposal with 3D renderings and slab selections.' },
              { step: '04', title: 'We Build', desc: 'Clean, dust-shielded construction executed by master trade specialists.' },
              { step: '05', title: 'Enjoy Your Space', desc: 'White-glove walk-through, warranty package, and lasting enjoyment.' },
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-[#DEDCD5] space-y-3 shadow-sm">
                <span className="font-serif text-3xl font-bold text-[#C49A68] block">{item.step}</span>
                <h3 className="font-serif text-lg font-semibold text-[#151A18]">{item.title}</h3>
                <p className="text-xs text-[#667069] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button
              onClick={() => onNavigate('/process')}
              className="bg-[#18352A] hover:bg-[#29483A] text-white text-xs uppercase tracking-wider font-bold px-6 py-3 rounded-xl transition-colors"
            >
              Read Full Process Details
            </button>
          </div>
        </div>
      </section>

      {/* 07. FINANCING HIGHLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68]">
            Flexible Investment
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#151A18] font-semibold">
            Build Now. Pay Over Time.
          </h2>
          <p className="text-xs text-[#667069]">
            Flexible monthly payment plans tailored to your project scope.
          </p>
        </div>

        <FinancingCalculator onNavigate={onNavigate} />
      </section>

      {/* 08. REVIEWS & SOCIAL PROOF */}
      <section className="bg-[#151A18] text-[#F5F3EE] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#29483A] pb-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68]">
                Homeowner Testimonials
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-white font-semibold">
                Trusted by 500+ Homeowners
              </h2>
            </div>
            <button
              onClick={() => onNavigate('/reviews')}
              className="text-xs font-bold uppercase tracking-widest text-[#C49A68] hover:text-white flex items-center gap-2 transition-colors"
            >
              <span>View All Reviews</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredReviews.map((rev) => (
              <div key={rev.id} className="bg-[#18352A]/50 p-6 rounded-2xl border border-[#29483A] space-y-4">
                <div className="flex text-[#C49A68]">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C49A68]" />
                  ))}
                </div>
                <p className="text-sm text-[#E4D7C5]/90 italic font-sans leading-relaxed">
                  "{rev.comment}"
                </p>
                <div className="pt-3 border-t border-[#29483A] flex justify-between items-center text-xs">
                  <div>
                    <div className="font-bold text-white">{rev.author}</div>
                    <div className="text-[#C49A68] text-[11px]">{rev.location}</div>
                  </div>
                  <span className="text-[10px] text-[#E4D7C5]/60 bg-[#151A18] px-2 py-1 rounded">
                    Verified Homeowner
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 09. SERVICE AREAS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#DEDCD5] pb-6">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68]">
              Geographic Footprint
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#151A18] font-semibold">
              Serving Premier Communities in U.S. & Canada
            </h2>
          </div>
          <button
            onClick={() => onNavigate('/service-areas')}
            className="text-xs font-bold uppercase tracking-widest text-[#18352A] hover:text-[#C49A68] flex items-center gap-2 transition-colors"
          >
            <span>View All Service Locations</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {locationsData.slice(0, 4).map((loc) => (
            <div
              key={loc.id}
              onClick={() => onNavigate(`/service-areas/${loc.slug}`)}
              className="group cursor-pointer bg-white p-6 rounded-2xl border border-[#DEDCD5] hover:border-[#29483A] transition-all space-y-3 shadow-sm"
            >
              <div className="text-xs font-bold uppercase tracking-wider text-[#C49A68]">
                {loc.country === 'USA' ? 'United States' : 'Canada'}
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#151A18] group-hover:text-[#29483A]">
                {loc.cityName}, {loc.stateOrProvince}
              </h3>
              <p className="text-xs text-[#667069] line-clamp-2">{loc.tagline}</p>
              <div className="text-xs font-bold text-[#18352A] flex items-center gap-1 group-hover:text-[#C49A68]">
                <span>Explore Location</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 10. RESOURCES / JOURNAL */}
      <section className="bg-[#F5F3EE] py-16 border-t border-[#DEDCD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#DEDCD5] pb-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68]">
                Journal & Guidance
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#151A18] font-semibold">
                Articles & Renovation Guides
              </h2>
            </div>
            <button
              onClick={() => onNavigate('/blog')}
              className="text-xs font-bold uppercase tracking-widest text-[#18352A] hover:text-[#C49A68] flex items-center gap-2 transition-colors"
            >
              <span>Read Journal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredArticles.map((art) => (
              <div
                key={art.id}
                onClick={() => onNavigate(`/blog/${art.slug}`)}
                className="group cursor-pointer bg-white rounded-2xl border border-[#DEDCD5] overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img src={art.heroImage} alt={art.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-[#C49A68]">{art.category} • {art.readTime}</div>
                    <h3 className="font-serif text-xl font-semibold text-[#151A18] group-hover:text-[#29483A]">{art.title}</h3>
                    <p className="text-xs text-[#667069] line-clamp-2">{art.excerpt}</p>
                  </div>
                  <div className="pt-3 border-t border-[#DEDCD5] text-xs font-bold text-[#18352A] group-hover:text-[#C49A68] flex items-center gap-1">
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FINAL CONVERSION CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#18352A] text-[#F5F3EE] rounded-3xl p-8 sm:p-16 text-center space-y-6 shadow-2xl relative overflow-hidden border border-[#29483A]">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68]">
            Begin Your Journey
          </span>

          <h2 className="font-serif text-3xl sm:text-6xl font-normal text-white max-w-3xl mx-auto leading-tight">
            Ready To Transform Your Residence?
          </h2>

          <p className="text-sm sm:text-base text-[#E4D7C5]/80 max-w-xl mx-auto font-sans leading-relaxed">
            Schedule a free consultation or complete our 2-minute project estimator to receive a transparent fixed-price proposal.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <button
              onClick={() => onNavigate('/quote')}
              className="w-full sm:w-auto bg-[#C49A68] hover:bg-[#d6aa78] text-[#151A18] font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <span>{siteConfig.navigation.cta.primary}</span>
              <ArrowRight className="w-4 h-4 text-[#151A18]" />
            </button>

            <button
              onClick={() => onNavigate('/book')}
              className="w-full sm:w-auto border border-[#E4D7C5] hover:bg-[#E4D7C5]/20 text-white font-bold text-xs uppercase tracking-widest px-7 py-4 rounded-xl transition-all"
            >
              Book Free Consultation
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
