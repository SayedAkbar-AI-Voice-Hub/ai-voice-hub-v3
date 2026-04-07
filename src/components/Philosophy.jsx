import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Philosophy() {
  const sectionRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Parallax bg
      gsap.to('.parallax-bg', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        }
      });

      // Text reveal
      gsap.fromTo('.phil-text', 
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
          }
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="philosophy" ref={sectionRef} className="relative w-full min-h-[80vh] bg-dark overflow-hidden flex items-center justify-center py-32 px-6">
      <div 
        className="parallax-bg absolute inset-0 z-0 bg-cover bg-center opacity-10"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80')` }}
      ></div>
      
      <div className="relative z-10 max-w-5xl mx-auto w-full flex flex-col items-start gap-12 md:gap-20">
        <p className="phil-text text-background/60 font-mono text-sm md:text-base max-w-md uppercase tracking-widest leading-relaxed">
          Most voice AI agencies focus on: <span className="text-background/80">generic chatbots that frustrate callers.</span>
        </p>
        
        <h2 className="phil-text text-background flex flex-col gap-2">
          <span className="font-sans font-bold text-3xl md:text-5xl lg:text-6xl tracking-tight opacity-90">We focus on:</span>
          <span className="font-drama italic text-6xl md:text-8xl lg:text-9xl leading-none block">
            intelligent <span className="text-accent">voice agents.</span>
          </span>
        </h2>
      </div>
    </section>
  );
}
