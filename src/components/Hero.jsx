import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Hero() {
  const container = useRef(null);
  
  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.hero-anim', 
        { y: 40, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.08, ease: 'power3.out', delay: 0.2 }
      );
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={container} className="relative w-full h-[100dvh] flex items-end">
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1528183429752-a97d0bf99b5a?q=80&w=2070&auto=format&fit=crop')` }}
      ></div>
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-black via-primary/80 to-transparent"></div>
      
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 pb-20 md:pb-32 lg:pb-40">
        <div className="max-w-3xl flex flex-col items-start gap-4">
          <p className="hero-anim text-accent font-sans font-bold tracking-widest uppercase text-sm mb-4">AI Voice Hub</p>
          <div className="flex flex-col">
            <h1 className="hero-anim text-background font-sans font-extrabold text-5xl md:text-7xl lg:text-8xl leading-none tracking-tight">
              Voice is the
            </h1>
            <h1 className="hero-anim text-background font-drama italic text-7xl md:text-9xl lg:text-[10rem] leading-none pr-8">
              Advantage.
            </h1>
          </div>
          <p className="hero-anim text-background/80 font-mono text-base md:text-lg max-w-xl mt-6">
            24/7 Intelligent Voice agent for contractors. We build, deploy, and scale in 48 hours.
          </p>
          <button className="hero-anim mt-10 w-auto bg-accent text-background px-8 py-4 rounded-[3rem] font-sans font-bold text-lg hover-lift magnetic-btn flex items-center justify-center overflow-hidden relative group">
            <span className="relative z-10 flex items-center gap-2">Book a Discovery Call</span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
          </button>
        </div>
      </div>
    </div>
  );
}
