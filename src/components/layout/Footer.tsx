import React from 'react';
import { Phone, Mail, MapPin, Clock, ArrowUpRight, ShieldCheck, Award } from 'lucide-react';
import { siteConfig } from '../../config/site';
import { servicesData } from '../../data/services';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleLinkClick = (href: string) => {
    onNavigate(href);
  };

  return (
    <footer className="bg-[#151A18] text-[#F5F3EE] pt-16 pb-12 border-t border-[#29483A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#29483A]/60">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/');
              }}
              className="inline-block focus:outline-none"
            >
              <span className="font-serif text-3xl tracking-tight text-white font-semibold">
                NORTH <span className="text-[#C49A68] font-normal">&</span> ALDER
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#C49A68] font-sans block mt-0.5">
                Renovation • Outdoor Living • Property Improvements
              </span>
            </a>

            <p className="text-sm text-[#E4D7C5]/80 max-w-md font-sans leading-relaxed">
              Thoughtfully designed renovations, outdoor spaces, and property improvements built around the way you live across the United States and Canada.
            </p>

            <div className="pt-2 flex items-center space-x-6 text-xs text-[#E4D7C5]">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#C49A68]" />
                <span>Licensed & Insured</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#C49A68]" />
                <span>10+ Years Experience</span>
              </div>
            </div>

            <div className="pt-4 flex items-center space-x-3">
              <button
                onClick={() => handleLinkClick('/quote')}
                className="bg-[#C49A68] hover:bg-[#d6aa78] text-[#151A18] text-xs uppercase tracking-wider font-bold px-5 py-2.5 rounded-lg transition-colors"
              >
                Start Your Project
              </button>
              <button
                onClick={() => handleLinkClick('/book')}
                className="border border-[#29483A] hover:bg-[#29483A]/50 text-white text-xs uppercase tracking-wider font-semibold px-4 py-2.5 rounded-lg transition-colors"
              >
                Book Consultation
              </button>
            </div>
          </div>

          {/* Column 2: Services */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-[#C49A68] font-bold">
              Core Services
            </h4>
            <ul className="space-y-2 text-sm text-[#E4D7C5]/80 font-sans">
              {servicesData.map((s) => (
                <li key={s.id}>
                  <a
                    href={`/services/${s.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(`/services/${s.slug}`);
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Navigation & Company */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-[#C49A68] font-bold">
              Company & Work
            </h4>
            <ul className="space-y-2 text-sm text-[#E4D7C5]/80 font-sans">
              <li>
                <a href="/projects" onClick={(e) => { e.preventDefault(); handleLinkClick('/projects'); }} className="hover:text-white transition-colors">
                  Featured Case Studies
                </a>
              </li>
              <li>
                <a href="/before-after" onClick={(e) => { e.preventDefault(); handleLinkClick('/before-after'); }} className="hover:text-white transition-colors">
                  Before & After Showcase
                </a>
              </li>
              <li>
                <a href="/process" onClick={(e) => { e.preventDefault(); handleLinkClick('/process'); }} className="hover:text-white transition-colors">
                  Our 5-Step Process
                </a>
              </li>
              <li>
                <a href="/financing" onClick={(e) => { e.preventDefault(); handleLinkClick('/financing'); }} className="hover:text-white transition-colors">
                  Financing Options
                </a>
              </li>
              <li>
                <a href="/reviews" onClick={(e) => { e.preventDefault(); handleLinkClick('/reviews'); }} className="hover:text-white transition-colors">
                  Homeowner Reviews
                </a>
              </li>
              <li>
                <a href="/service-areas" onClick={(e) => { e.preventDefault(); handleLinkClick('/service-areas'); }} className="hover:text-white transition-colors">
                  Service Areas (U.S. & Canada)
                </a>
              </li>
              <li>
                <a href="/team" onClick={(e) => { e.preventDefault(); handleLinkClick('/team'); }} className="hover:text-white transition-colors">
                  Leadership Team
                </a>
              </li>
              <li>
                <a href="/blog" onClick={(e) => { e.preventDefault(); handleLinkClick('/blog'); }} className="hover:text-white transition-colors">
                  Resources & Journal
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Hours */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-[#C49A68] font-bold">
              Direct Contact
            </h4>
            <div className="space-y-3 text-xs text-[#E4D7C5]/80 font-sans">
              <a
                href={`tel:${siteConfig.contact.phoneClean}`}
                className="flex items-start gap-2 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-[#C49A68] shrink-0 mt-0.5" />
                <span>{siteConfig.contact.phone}</span>
              </a>

              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-start gap-2 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#C49A68] shrink-0 mt-0.5" />
                <span>{siteConfig.contact.email}</span>
              </a>

              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#C49A68] shrink-0 mt-0.5" />
                <span>
                  <strong>U.S. HQ:</strong> {siteConfig.contact.addressHQ}
                </span>
              </div>

              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#C49A68] shrink-0 mt-0.5" />
                <span>
                  <strong>Canada:</strong> {siteConfig.contact.canadaOffice}
                </span>
              </div>

              <div className="flex items-start gap-2 pt-1 border-t border-[#29483A]/40">
                <Clock className="w-4 h-4 text-[#C49A68] shrink-0 mt-0.5" />
                <div>
                  <p>{siteConfig.contact.hoursWeekdays}</p>
                  <p>{siteConfig.contact.hoursWeekends}</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-[#667069] gap-4">
          <p>© {new Date().getFullYear()} NORTH & ALDER. All Rights Reserved. Built for the way you live.</p>

          <div className="flex items-center space-x-6">
            <a
              href="/privacy"
              onClick={(e) => { e.preventDefault(); handleLinkClick('/privacy'); }}
              className="hover:text-[#E4D7C5] transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              onClick={(e) => { e.preventDefault(); handleLinkClick('/terms'); }}
              className="hover:text-[#E4D7C5] transition-colors"
            >
              Terms of Service
            </a>
            <a
              href="/sitemap"
              onClick={(e) => { e.preventDefault(); handleLinkClick('/sitemap'); }}
              className="hover:text-[#E4D7C5] transition-colors"
            >
              Sitemap
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
