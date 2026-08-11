import React, { useState, useEffect, Suspense, lazy } from 'react';
import { AnnouncementBar } from './components/layout/AnnouncementBar';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { StickyMobileBar } from './components/ui/StickyMobileBar';
import { QuoteWizard } from './components/forms/QuoteWizard';
import { BookingSystem } from './components/forms/BookingSystem';

import { servicesData } from './data/services';
import { projectsData } from './data/projects';
import { locationsData } from './data/locations';
import { articlesData } from './data/blog';
import { X } from 'lucide-react';

// Lazy-loaded Views for Code Splitting and Instant Navigation Transitions
const HomeView = lazy(() => import('./views/HomeView').then((m) => ({ default: m.HomeView })));
const ServicesView = lazy(() => import('./views/ServicesView').then((m) => ({ default: m.ServicesView })));
const ServiceDetailView = lazy(() => import('./views/ServiceDetailView').then((m) => ({ default: m.ServiceDetailView })));
const ProjectsView = lazy(() => import('./views/ProjectsView').then((m) => ({ default: m.ProjectsView })));
const ProjectDetailView = lazy(() => import('./views/ProjectDetailView').then((m) => ({ default: m.ProjectDetailView })));
const BeforeAfterView = lazy(() => import('./views/BeforeAfterView').then((m) => ({ default: m.BeforeAfterView })));
const ProcessView = lazy(() => import('./views/ProcessView').then((m) => ({ default: m.ProcessView })));
const FinancingView = lazy(() => import('./views/FinancingView').then((m) => ({ default: m.FinancingView })));
const ReviewsView = lazy(() => import('./views/ReviewsView').then((m) => ({ default: m.ReviewsView })));
const ServiceAreasView = lazy(() => import('./views/ServiceAreasView').then((m) => ({ default: m.ServiceAreasView })));
const LocationDetailView = lazy(() => import('./views/LocationDetailView').then((m) => ({ default: m.LocationDetailView })));
const AboutView = lazy(() => import('./views/AboutView').then((m) => ({ default: m.AboutView })));
const TeamView = lazy(() => import('./views/TeamView').then((m) => ({ default: m.TeamView })));
const BlogView = lazy(() => import('./views/BlogView').then((m) => ({ default: m.BlogView })));
const BlogDetailView = lazy(() => import('./views/BlogDetailView').then((m) => ({ default: m.BlogDetailView })));
const QuoteView = lazy(() => import('./views/QuoteView').then((m) => ({ default: m.QuoteView })));
const BookingView = lazy(() => import('./views/BookingView').then((m) => ({ default: m.BookingView })));
const ContactView = lazy(() => import('./views/ContactView').then((m) => ({ default: m.ContactView })));
const PrivacyView = lazy(() => import('./views/PrivacyView').then((m) => ({ default: m.PrivacyView })));
const TermsView = lazy(() => import('./views/TermsView').then((m) => ({ default: m.TermsView })));
const SitemapView = lazy(() => import('./views/SitemapView').then((m) => ({ default: m.SitemapView })));
const NotFoundView = lazy(() => import('./views/NotFoundView').then((m) => ({ default: m.NotFoundView })));

function ViewFallback() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center p-8 bg-[#F5F3EE]">
      <div className="flex flex-col items-center space-y-3">
        <div className="w-7 h-7 border-2 border-[#18352A] border-t-[#C49A68] rounded-full animate-spin" />
        <span className="text-xs font-serif tracking-widest uppercase text-[#667069]">
          NORTH & ALDER
        </span>
      </div>
    </div>
  );
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => window.location.pathname || '/');
  const [showQuoteModal, setShowQuoteModal] = useState<boolean>(false);
  const [showBookingModal, setShowBookingModal] = useState<boolean>(false);

  // Instant scroll to top on path change to avoid smooth-scroll animation collisions
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPath]);

  // Handle browser Back & Forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string) => {
    if (path !== currentPath) {
      window.history.pushState({ path }, '', path);
      setCurrentPath(path);
    } else {
      window.scrollTo(0, 0);
    }
  };

  // Render current view
  const renderView = () => {
    // Dynamic Service Detail
    if (currentPath.startsWith('/services/')) {
      const slug = currentPath.replace('/services/', '');
      const service = servicesData.find((s) => s.slug === slug);
      if (service) return <ServiceDetailView service={service} onNavigate={navigate} />;
      return <NotFoundView onNavigate={navigate} />;
    }

    // Dynamic Project Detail
    if (currentPath.startsWith('/projects/')) {
      const slug = currentPath.replace('/projects/', '');
      const project = projectsData.find((p) => p.slug === slug);
      if (project) return <ProjectDetailView project={project} onNavigate={navigate} />;
      return <NotFoundView onNavigate={navigate} />;
    }

    // Dynamic Location Detail
    if (currentPath.startsWith('/service-areas/')) {
      const slug = currentPath.replace('/service-areas/', '');
      const location = locationsData.find((l) => l.slug === slug);
      if (location) return <LocationDetailView location={location} onNavigate={navigate} />;
      return <NotFoundView onNavigate={navigate} />;
    }

    // Dynamic Blog Detail
    if (currentPath.startsWith('/blog/')) {
      const slug = currentPath.replace('/blog/', '');
      const article = articlesData.find((a) => a.slug === slug);
      if (article) return <BlogDetailView article={article} onNavigate={navigate} />;
      return <NotFoundView onNavigate={navigate} />;
    }

    // Static Routes
    switch (currentPath) {
      case '/':
        return <HomeView onNavigate={navigate} />;
      case '/services':
        return <ServicesView onNavigate={navigate} />;
      case '/projects':
        return <ProjectsView onNavigate={navigate} />;
      case '/before-after':
        return <BeforeAfterView onNavigate={navigate} />;
      case '/process':
        return <ProcessView onNavigate={navigate} />;
      case '/financing':
        return <FinancingView onNavigate={navigate} />;
      case '/reviews':
        return <ReviewsView onNavigate={navigate} />;
      case '/service-areas':
        return <ServiceAreasView onNavigate={navigate} />;
      case '/about':
        return <AboutView onNavigate={navigate} />;
      case '/team':
        return <TeamView onNavigate={navigate} />;
      case '/blog':
        return <BlogView onNavigate={navigate} />;
      case '/quote':
        return <QuoteView onNavigate={navigate} />;
      case '/book':
        return <BookingView onNavigate={navigate} />;
      case '/contact':
        return <ContactView onNavigate={navigate} />;
      case '/privacy':
        return <PrivacyView />;
      case '/terms':
        return <TermsView />;
      case '/sitemap':
        return <SitemapView onNavigate={navigate} />;
      default:
        return <NotFoundView onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F3EE] text-[#151A18] flex flex-col font-sans selection:bg-[#E4D7C5] selection:text-[#18352A]">
      {/* Announcement Bar (Only on inner pages so homepage hero spans 100% full screen) */}
      {currentPath !== '/' && <AnnouncementBar onNavigate={navigate} />}

      {/* Main Navigation Header */}
      <Header currentPath={currentPath} onNavigate={navigate} />

      {/* Main Page View Content with Suspense */}
      <main className="flex-1">
        <Suspense fallback={<ViewFallback />}>
          {renderView()}
        </Suspense>
      </main>

      {/* Footer */}
      <Footer onNavigate={navigate} />

      {/* Mobile Sticky CTA Bar */}
      <StickyMobileBar
        onNavigate={navigate}
        onOpenQuote={() => setShowQuoteModal(true)}
        onOpenBooking={() => setShowBookingModal(true)}
      />

      {/* Quote Modal Overlay */}
      {showQuoteModal && (
        <div className="fixed inset-0 z-50 bg-[#151A18]/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="relative w-full max-w-4xl my-8">
            <button
              onClick={() => setShowQuoteModal(false)}
              className="absolute -top-12 right-0 bg-white text-[#151A18] p-2 rounded-full shadow-lg hover:bg-[#E4D7C5] transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <QuoteWizard onComplete={() => setShowQuoteModal(false)} />
          </div>
        </div>
      )}

      {/* Booking Modal Overlay */}
      {showBookingModal && (
        <div className="fixed inset-0 z-50 bg-[#151A18]/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="relative w-full max-w-3xl my-8">
            <button
              onClick={() => setShowBookingModal(false)}
              className="absolute -top-12 right-0 bg-white text-[#151A18] p-2 rounded-full shadow-lg hover:bg-[#E4D7C5] transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <BookingSystem onComplete={() => setShowBookingModal(false)} />
          </div>
        </div>
      )}
    </div>
  );
}
