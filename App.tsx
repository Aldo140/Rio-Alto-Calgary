
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import GalleryPreview from './components/GalleryPreview';
import FullGallery from './components/FullGallery';
import FullMenu from './components/FullMenu';
import About from './components/About';
import Press from './components/Press';
import Reviews from './components/Reviews';
import Location from './components/Location';
import Footer from './components/Footer';
import AIChatAssistant from './components/AIChatAssistant';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [view, setView] = useState<'home' | 'gallery' | 'menu'>('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, [view]);

  const toggleView = (newView: 'home' | 'gallery' | 'menu') => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setView(newView);
  };

  // Dedicated Gallery View
  if (view === 'gallery') {
    return (
      <div className="bg-white min-h-screen">
        <FullGallery onBack={() => toggleView('home')} />
        <AIChatAssistant />
      </div>
    );
  }

  // Dedicated Menu View
  if (view === 'menu') {
    return (
      <div className="bg-white min-h-screen">
        <FullMenu onBack={() => toggleView('home')} />
        <AIChatAssistant />
      </div>
    );
  }

  // Landing Page View
  return (
    <div className="relative min-h-screen font-sans selection:bg-red-100 selection:text-red-900 overflow-x-hidden bg-white">
      <Navbar isScrolled={isScrolled} onViewChange={toggleView} />
      
      <main>
        <section id="home">
          <Hero onMenuClick={() => toggleView('menu')} />
        </section>

        <section id="about" className="py-20 md:py-32 bg-white reveal">
          <About />
        </section>

        <section id="gallery-preview" className="py-20 md:py-32 bg-slate-50 reveal">
          <GalleryPreview onViewFull={() => toggleView('gallery')} />
        </section>

        <section id="press" className="py-20 md:py-32 bg-white reveal">
          <Press />
        </section>

        <section id="reviews" className="py-20 md:py-32 bg-slate-950 text-white overflow-hidden relative">
           <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
             <div className="absolute top-20 left-20 w-[600px] h-[600px] border border-white/40 rounded-full animate-pulse"></div>
           </div>
           <div className="reveal">
            <Reviews />
           </div>
        </section>

        <section id="visit" className="py-20 md:py-32 bg-white reveal">
          <Location />
        </section>
      </main>

      <Footer onViewChange={toggleView} />
      <AIChatAssistant />
    </div>
  );
};

export default App;
