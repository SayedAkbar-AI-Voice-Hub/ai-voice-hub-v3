import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const STAGES = [
  {
    num: "01",
    title: "Discovery Protocol",
    desc: "We extract your operational constraints, call volume, and precise domain vocabulary.",
    anim: (
      <div className="w-full h-full flex items-center justify-center">
        <svg viewBox="0 0 100 100" className="w-64 h-64 text-primary rotating-motif">
          <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" className="spinner-1" />
          <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="8 8" className="spinner-2" />
          <path d="M 50 10 L 50 90 M 10 50 L 90 50" stroke="currentColor" strokeWidth="0.5" className="opacity-50" />
          <polygon points="50,20 80,50 50,80 20,50" fill="none" stroke="var(--tw-colors-accent)" strokeWidth="1.5" className="spinner-3" />
        </svg>
      </div>
    )
  },
  {
    num: "02",
    title: "Intelligence Architecture",
    desc: "Your custom voice agent is built, trained, and integrated with your scheduling systems.",
    anim: (
      <div className="w-full h-full flex items-center justify-center relative overflow-hidden bg-primary/5 rounded-[2rem] border border-primary/20">
        <div className="w-full h-[300px] p-4" style={{ backgroundImage: 'linear-gradient(rgba(0,0,0,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.12) 1px, transparent 1px)', backgroundSize: 'calc(100% / 20) calc(300px / 15)' }}></div>
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="laser-line w-full h-[3px] bg-accent absolute top-0"></div>
          <div className="laser-gradient w-full h-16 bg-gradient-to-b from-accent/20 to-transparent absolute top-0 -translate-y-full"></div>
        </div>
      </div>
    )
  },
  {
    num: "03",
    title: "Live Deployment",
    desc: "Online within 48 hours. Constantly learning, adapting, and booking high-value jobs.",
    anim: (
      <div className="w-full h-full flex items-center justify-center">
        <svg viewBox="0 0 300 100" className="w-full max-w-lg overflow-visible">
          <path 
            className="ekg-path"
            d="M 10,50 L 50,50 L 60,20 L 75,80 L 85,10 L 100,50 L 140,50 L 150,20 L 165,80 L 175,10 L 190,50 L 230,50 L 240,20 L 255,80 L 265,10 L 280,50 L 320,50" 
            fill="none" 
            stroke="var(--tw-colors-accent)" 
            strokeWidth="3" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          />
        </svg>
      </div>
    )
  }
];

export default function Protocol() {
  const containerRef = useRef(null);
  
  useEffect(() => {
    // Spinners are now CSS animations — no GSAP needed for those

    // Create laser + EKG tweens as paused; play only when section is visible
    gsap.set('.ekg-path', { strokeDasharray: 500, strokeDashoffset: 500 });

    const laserTween = gsap.to(['.laser-line', '.laser-gradient'], {
      y: 350, duration: 3, repeat: -1, yoyo: true, ease: 'sine.inOut', paused: true,
    });
    const ekgTween = gsap.to('.ekg-path', {
      strokeDashoffset: 0, duration: 2.5, repeat: -1, ease: 'linear', paused: true,
    });

    const visibility = ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top bottom',
      end: 'bottom top',
      onEnter:     () => { laserTween.play(); ekgTween.play(); },
      onLeave:     () => { laserTween.pause(); ekgTween.pause(); },
      onEnterBack: () => { laserTween.play(); ekgTween.play(); },
      onLeaveBack: () => { laserTween.pause(); ekgTween.pause(); },
    });

    // Stacking Cards
    const cards = gsap.utils.toArray('.stack-card');
    const stackTriggers = cards.map((card, i) => {
      if (i === cards.length - 1) return null;
      return gsap.to(card, {
        scale: 0.9,
        opacity: 0.4,
        ease: 'none',
        scrollTrigger: {
          trigger: cards[i + 1],
          start: 'top bottom',
          end: 'top top',
          scrub: true,
        },
      });
    });

    return () => {
      laserTween.kill();
      ekgTween.kill();
      visibility.kill();
      stackTriggers.forEach(t => t?.scrollTrigger?.kill());
    };
  }, []);

  return (
    <section id="protocol" className="bg-background relative py-32 w-full px-6" ref={containerRef}>
      <div className="max-w-7xl mx-auto w-full mb-32 md:mb-48 text-center pt-10">
        <h2 className="font-sans font-bold text-primary tracking-widest uppercase text-sm mb-4">Methodology</h2>
        <h3 className="font-sans font-extrabold text-5xl md:text-7xl text-dark mb-6">Sticky Stacking Archive.</h3>
        <p className="font-mono text-dark/70 max-w-lg mx-auto leading-relaxed">Systematic scaling through biological precision. We integrate directly with your operation.</p>
      </div>
      
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        {STAGES.map((stage, i) => (
          <div 
            key={i} 
            className="stack-card sticky top-[10vh] w-full h-[80vh] rounded-[3rem] p-8 md:p-16 mb-[10vh] flex flex-col md:flex-row gap-8 bg-cream border border-primary/10 shadow-2xl overflow-hidden"
            style={{ zIndex: i + 1, backgroundColor: '#FAF8F3' /* faint diff to stack above cream bg */ }}
          >
            <div className="absolute inset-0 z-0 bg-primary/5"></div>
            
            {/* Content side */}
            <div className="relative z-10 w-full md:w-1/2 flex flex-col justify-center">
              <span className="font-mono text-accent text-lg md:text-xl font-bold tracking-widest mb-6 block">{(stage.num)} / LOG</span>
              <h4 className="font-sans font-bold text-3xl md:text-5xl text-dark mb-6 leading-tight max-w-md">{stage.title}</h4>
              <p className="font-mono text-dark/80 text-sm md:text-base leading-relaxed max-w-sm">{stage.desc}</p>
            </div>
            
            {/* Graphic side */}
            <div className="relative z-10 w-full md:w-1/2 flex-1 flex items-center justify-center">
              {stage.anim}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
