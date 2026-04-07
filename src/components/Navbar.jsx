import React, { useEffect, useState } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`fixed top-6 left-1/2 -translate-x-1/2 z-[100] transition-all duration-300 ${scrolled ? 'bg-background/60 backdrop-blur-xl border border-primary/10 shadow-lg text-primary rounded-[3rem] px-6 py-3 w-[90%] max-w-4xl' : 'bg-transparent text-background w-[90%] max-w-6xl px-0 py-4'}`}>
      <div className="flex items-center justify-between">
        <div className="font-sans font-bold text-xl tracking-tight">AI Voice Hub</div>
        <div className="hidden md:flex gap-8 items-center font-sans font-medium text-sm">
          <a href="#features" className="hover:opacity-70 transition-opacity hover-lift">Features</a>
          <a href="#philosophy" className="hover:opacity-70 transition-opacity hover-lift">Philosophy</a>
          <a href="#protocol" className="hover:opacity-70 transition-opacity hover-lift">Protocol</a>
          <a href="#pricing" className="hover:opacity-70 transition-opacity hover-lift">Pricing</a>
        </div>
        <button className={`magnetic-btn rounded-[2rem] px-5 py-2 text-sm font-semibold overflow-hidden relative group ${scrolled ? 'bg-accent text-background' : 'bg-background text-primary'}`}>
          <span className="relative z-10 block transition-transform duration-300 group-hover:-translate-y-full">Call Us</span>
          <span className="absolute inset-0 z-10 flex items-center justify-center transition-transform duration-300 translate-y-full group-hover:translate-y-0">Call Us</span>
          <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </button>
      </div>
    </div>
  );
}
