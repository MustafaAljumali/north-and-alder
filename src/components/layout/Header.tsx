import React, { useState, useEffect } from 'react';
import { Phone, Menu, X, ChevronDown, ArrowRight, Shield, Award, Sparkles } from 'lucide-react';
import { siteConfig } from '../../config/site';
import { servicesData } from '../../data/services';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPath, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    onNavigate(href);
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  };

  const isHomePage = currentPath === '/';

  return (
    <header
      className={
        isHomePage
          ? `fixed top-0 inset-x-0 z-50 transition-all duration-500 transform ${
              isScrolled
                ? 'translate-y-0 opacity-100 bg-[#151A18]/95 backdrop-blur-md border-b border-[#29483A] text-white py-3 shadow-2xl'
                : '-translate-y-full opacity-0 pointer-events-none'
            }`
          : `sticky top-0 z-50 transition-all duration-300 bg-white/95 backdrop-blur-md border-b border-[#DEDCD5] text-[#151A18] ${
              isScrolled ? 'py-3 shadow-md' : 'py-4'
            }`
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo / Wordmark */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/');
            }}
            className="group flex flex-col focus:outline-none"
          >
            <span
              className={`font-serif text-2xl sm:text-3xl tracking-tight font-semibold transition-colors ${
                isHomePage && isScrolled ? 'text-white group-hover:text-[#C49A68]' : 'text-[#151A18] group-hover:text-[#29483A]'
              }`}
            >
              NORTH <span className="text-[#C49A68] font-normal">&</span> ALDER
            </span>
            <span
              className={`text-[10px] uppercase tracking-[0.2em] font-sans -mt-1 font-medium ${
                isHomePage && isScrolled ? 'text-[#E4D7C5]/80' : 'text-[#667069]'
              }`}
            >
              Renovation • Outdoor Living
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            className={`hidden lg:flex items-center space-x-7 text-sm font-sans font-medium ${
              isHomePage && isScrolled ? 'text-white' : 'text-[#151A18]'
            }`}
          >
            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onMouseLeave={() => setServicesDropdownOpen(false)}
            >
              <button
                onClick={() => handleLinkClick('/services')}
                className={`flex items-center gap-1 py-2 hover:text-[#29483A] transition-colors focus:outline-none ${
                  currentPath.startsWith('/services') ? 'text-[#29483A] font-semibold border-b-2 border-[#C49A68]' : ''
                }`}
              >
                Services
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${servicesDropdownOpen ? 'rotate-180 text-[#C49A68]' : ''}`} />
              </button>

              {/* Mega Dropdown Menu */}
              {servicesDropdownOpen && (
                <div className="absolute top-full left-0 w-[520px] bg-white rounded-xl shadow-xl border border-[#DEDCD5] p-6 grid grid-cols-2 gap-4 z-50 mt-1 transition-all">
                  <div className="col-span-2 pb-2 mb-2 border-b border-[#DEDCD5] flex justify-between items-center">
                    <span className="text-xs uppercase tracking-widest text-[#667069] font-semibold">
                      Architectural Services
                    </span>
                    <button
                      onClick={() => handleLinkClick('/services')}
                      className="text-xs text-[#29483A] font-semibold flex items-center gap-1 hover:underline"
                    >
                      View All Services <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>

                  {servicesData.map((service) => (
                    <a
                      key={service.id}
                      href={`/services/${service.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(`/services/${service.slug}`);
                      }}
                      className="group/item p-2.5 rounded-lg hover:bg-[#F5F3EE] transition-colors flex items-start space-x-3"
                    >
                      <div className="p-2 rounded bg-[#E4D7C5]/40 text-[#18352A] group-hover/item:bg-[#18352A] group-hover/item:text-white transition-colors">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-[#151A18] group-hover/item:text-[#29483A]">
                          {service.title}
                        </div>
                        <div className="text-xs text-[#667069] line-clamp-1">
                          {service.shortDescription}
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a
              href="/projects"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/projects');
              }}
              className={`hover:text-[#29483A] transition-colors ${
                currentPath.startsWith('/projects') ? 'text-[#29483A] font-semibold border-b-2 border-[#C49A68]' : ''
              }`}
            >
              Our Work
            </a>

            <a
              href="/before-after"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/before-after');
              }}
              className={`hover:text-[#29483A] transition-colors ${
                currentPath === '/before-after' ? 'text-[#29483A] font-semibold border-b-2 border-[#C49A68]' : ''
              }`}
            >
              Before & After
            </a>

            <a
              href="/process"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/process');
              }}
              className={`hover:text-[#29483A] transition-colors ${
                currentPath === '/process' ? 'text-[#29483A] font-semibold border-b-2 border-[#C49A68]' : ''
              }`}
            >
              Process
            </a>

            <a
              href="/financing"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/financing');
              }}
              className={`hover:text-[#29483A] transition-colors ${
                currentPath === '/financing' ? 'text-[#29483A] font-semibold border-b-2 border-[#C49A68]' : ''
              }`}
            >
              Financing
            </a>

            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/about');
              }}
              className={`hover:text-[#29483A] transition-colors ${
                currentPath === '/about' ? 'text-[#29483A] font-semibold border-b-2 border-[#C49A68]' : ''
              }`}
            >
              About
            </a>

            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/blog');
              }}
              className={`hover:text-[#29483A] transition-colors ${
                currentPath.startsWith('/blog') ? 'text-[#29483A] font-semibold border-b-2 border-[#C49A68]' : ''
              }`}
            >
              Resources
            </a>
          </nav>

          {/* Header Right Actions */}
          <div className="hidden lg:flex items-center space-x-5">
            <a
              href={`tel:${siteConfig.contact.phoneClean}`}
              className={`flex items-center gap-2 text-xs font-semibold transition-colors px-3 py-2 rounded-lg ${
                isHomePage && isScrolled
                  ? 'text-[#E4D7C5] bg-[#29483A]/80 hover:bg-[#29483A]'
                  : 'text-[#18352A] bg-[#E4D7C5]/30 hover:bg-[#E4D7C5]/60'
              }`}
            >
              <Phone className="w-3.5 h-3.5 text-[#C49A68]" />
              <span>{siteConfig.contact.phone}</span>
            </a>

            <button
              onClick={() => handleLinkClick('/quote')}
              className={`text-xs uppercase tracking-wider font-semibold px-5 py-2.5 rounded-lg transition-all shadow-sm hover:shadow-md active:scale-98 flex items-center gap-2 ${
                isHomePage && isScrolled
                  ? 'bg-[#C49A68] hover:bg-[#b08858] text-[#151A18]'
                  : 'bg-[#18352A] hover:bg-[#29483A] text-white'
              }`}
            >
              <span>{siteConfig.navigation.cta.primary}</span>
              <ArrowRight className={`w-3.5 h-3.5 ${isHomePage && isScrolled ? 'text-[#151A18]' : 'text-[#C49A68]'}`} />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden flex items-center space-x-3">
            <a
              href={`tel:${siteConfig.contact.phoneClean}`}
              className="p-2 rounded-lg bg-[#E4D7C5]/40 text-[#18352A]"
              aria-label="Call concierge"
            >
              <Phone className="w-4 h-4 text-[#29483A]" />
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-lg text-[#151A18] hover:bg-[#E4D7C5]/40 transition-colors focus:outline-none"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[65px] bg-[#F5F3EE] border-b border-[#DEDCD5] shadow-2xl p-6 z-50 max-h-[85vh] overflow-y-auto">
          <div className="flex flex-col space-y-4">
            <div className="pb-3 border-b border-[#DEDCD5]/60">
              <span className="text-xs uppercase tracking-widest text-[#667069] font-bold block mb-2">
                Navigation
              </span>
              <div className="grid grid-cols-1 gap-2 text-base font-semibold text-[#151A18]">
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('/services');
                  }}
                  className="py-2 flex items-center justify-between text-[#18352A]"
                >
                  <span>Services</span>
                  <ArrowRight className="w-4 h-4 text-[#C49A68]" />
                </a>

                {servicesData.map((s) => (
                  <a
                    key={s.id}
                    href={`/services/${s.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(`/services/${s.slug}`);
                    }}
                    className="pl-4 py-1 text-sm text-[#667069] hover:text-[#18352A]"
                  >
                    • {s.title}
                  </a>
                ))}

                <a
                  href="/projects"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('/projects');
                  }}
                  className="py-2 border-t border-[#DEDCD5]/40 mt-1"
                >
                  Our Work
                </a>
                <a
                  href="/before-after"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('/before-after');
                  }}
                  className="py-2"
                >
                  Before & After
                </a>
                <a
                  href="/process"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('/process');
                  }}
                  className="py-2"
                >
                  Process
                </a>
                <a
                  href="/financing"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('/financing');
                  }}
                  className="py-2"
                >
                  Financing
                </a>
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('/about');
                  }}
                  className="py-2"
                >
                  About
                </a>
                <a
                  href="/reviews"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('/reviews');
                  }}
                  className="py-2"
                >
                  Reviews & Proof
                </a>
                <a
                  href="/service-areas"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('/service-areas');
                  }}
                  className="py-2"
                >
                  Service Areas (U.S. & Canada)
                </a>
                <a
                  href="/blog"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('/blog');
                  }}
                  className="py-2"
                >
                  Resources & Articles
                </a>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('/contact');
                  }}
                  className="py-2"
                >
                  Contact Us
                </a>
              </div>
            </div>

            <div className="pt-2 flex flex-col gap-3">
              <button
                onClick={() => handleLinkClick('/quote')}
                className="w-full bg-[#18352A] text-white text-center py-3.5 rounded-lg font-semibold uppercase tracking-wider text-xs flex items-center justify-center gap-2 shadow-md"
              >
                <span>{siteConfig.navigation.cta.primary}</span>
                <ArrowRight className="w-4 h-4 text-[#C49A68]" />
              </button>

              <button
                onClick={() => handleLinkClick('/book')}
                className="w-full border border-[#18352A] text-[#18352A] text-center py-3 rounded-lg font-semibold uppercase tracking-wider text-xs"
              >
                Book Free Consultation
              </button>

              <a
                href={`tel:${siteConfig.contact.phoneClean}`}
                className="w-full bg-[#E4D7C5]/50 text-[#18352A] text-center py-3 rounded-lg text-xs font-bold flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#C49A68]" />
                <span>Call {siteConfig.contact.phone}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
