import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MousePointer2, Activity } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

function DiagnosticShuffler() {
  const containerRef = useRef(null);
  
  useEffect(() => {
    let ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.shuffler-card');
      
      const tl = gsap.timeline({ repeat: -1 });
      cards.forEach((card, i) => {
        // Set initial state
        gsap.set(card, {
          y: i * 15,
          scale: 1 - (i * 0.05),
          opacity: 1 - (i * 0.2),
          zIndex: 10 - i
        });
        
        // Next card animation
        tl.to(cards, {
          duration: 1.5,
          ease: "power2.inOut",
          y: (index) => {
            const newPos = (index - 1 + cards.length) % cards.length;
            return newPos * 15;
          },
          scale: (index) => {
            const newPos = (index - 1 + cards.length) % cards.length;
            return 1 - (newPos * 0.05);
          },
          opacity: (index) => {
            const newPos = (index - 1 + cards.length) % cards.length;
            return 1 - (newPos * 0.2);
          },
          zIndex: (index) => {
            const newPos = (index - 1 + cards.length) % cards.length;
            return 10 - newPos;
          }
        }, "+=1.5");
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const labels = [
    { title: "24/7 Receptionist", desc: "Never misses a call." },
    { title: "Lead Qualifier", desc: "Screens and routes instantly." },
    { title: "Emergency Dispatch", desc: "Identifies urgent contractor needs." }
  ];

  return (
    <div className="bg-background rounded-[2rem] p-8 border border-primary/10 shadow-lg flex flex-col h-[400px]">
      <h3 className="font-sans font-bold text-2xl text-dark mb-2">Handles Every Call</h3>
      <p className="font-mono text-sm text-dark/70 mb-8 max-w-[200px]">Diagnoses inbound inquiries and routes them reliably.</p>
      
      <div ref={containerRef} className="relative flex-1 mt-auto">
        {labels.map((item, i) => (
          <div key={i} className={`shuffler-card absolute w-full top-0 left-0 bg-primary text-background rounded-[1.5rem] p-6 shadow-xl border border-accent/20`}>
            <Activity className="w-6 h-6 text-accent mb-4" />
            <h4 className="font-sans font-bold text-lg">{item.title}</h4>
            <p className="font-mono text-xs opacity-80 mt-2">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function TelemetryTypewriter() {
  const [text, setText] = useState('');
  const fullText = "URGENT INQUIRY // WATER DAMAGE DETECTED.\nASSESSING PRIORITY...\nBOOKING ON-SITE ESTIMATE -> CONFIRMED.";
  
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.substring(0, index));
      index++;
      if (index > fullText.length + 15) {
        index = 0; // reset
      }
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-background rounded-[2rem] p-8 border border-primary/10 shadow-lg flex flex-col h-[400px]">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
        <h3 className="font-mono text-xs font-bold tracking-widest text-dark uppercase">Live Telemetry</h3>
      </div>
      <h3 className="font-sans font-bold text-2xl text-dark mb-2">Understands Urgency</h3>
      <p className="font-mono text-sm text-dark/70 mb-6 max-w-[240px]">Autonomously books on-site appointments based on context.</p>
      
      <div className="flex-1 bg-dark text-background rounded-[1.5rem] p-6 font-mono text-xs leading-relaxed overflow-hidden relative">
        <div className="whitespace-pre-line text-accent">
          {text}
          <span className="animate-ping inline-block w-1.5 h-3 bg-accent ml-1 align-middle"></span>
        </div>
      </div>
    </div>
  );
}

function CursorProtocolScheduler() {
  const containerRef = useRef(null);
  const cursorRef = useRef(null);
  
  useEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
      
      tl.set(cursorRef.current, { x: 0, y: 0, opacity: 0 })
        .to(cursorRef.current, { opacity: 1, duration: 0.3 })
        .to(cursorRef.current, { x: 80, y: 45, duration: 1, ease: 'power2.inOut' })
        .to(cursorRef.current, { scale: 0.8, duration: 0.1 })
        .to('.day-3', { backgroundColor: '#CC5833', color: '#F2F0E9', duration: 0.1 }, "<")
        .to(cursorRef.current, { scale: 1, duration: 0.1 })
        .to(cursorRef.current, { x: 140, y: 150, duration: 1, ease: 'power2.inOut', delay: 0.2 })
        .to(cursorRef.current, { scale: 0.8, duration: 0.1 })
        .to('.save-btn', { scale: 0.95, duration: 0.1 }, "<")
        .to('.save-btn', { scale: 1, duration: 0.1, delay: 0.1 })
        .to(cursorRef.current, { scale: 1, duration: 0.1 }, "<")
        .to(cursorRef.current, { opacity: 0, duration: 0.3, delay: 0.3 })
        .to('.day-3', { backgroundColor: 'var(--tw-colors-transparent)', color: '#1A1A1A', duration: 0.3 }, "<");

    }, containerRef);
    return () => ctx.revert();
  }, []);

  const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  return (
    <div className="bg-background rounded-[2rem] p-8 border border-primary/10 shadow-lg flex flex-col h-[400px]">
      <h3 className="font-sans font-bold text-2xl text-dark mb-2">Deployed in 48 Hours</h3>
      <p className="font-mono text-sm text-dark/70 mb-8 max-w-[200px]">Fast-tracked custom agent build for your contracting agency.</p>
      
      <div ref={containerRef} className="relative flex-1 border border-dark/10 rounded-[1.5rem] p-6 flex flex-col items-center">
        <div className="grid grid-cols-7 gap-2 w-full mb-8">
          {days.map((day, i) => (
            <div key={i} className={`flex items-center justify-center aspect-square rounded-full font-mono text-xs font-bold transition-colors day-${i}`}>
              {day}
            </div>
          ))}
        </div>
        
        <button className="save-btn mt-auto bg-dark text-background font-mono text-xs py-2 px-8 rounded-full">
          GOTO LIVE
        </button>
        
        <div ref={cursorRef} className="absolute top-0 left-0 z-10 pointer-events-none">
          <MousePointer2 className="w-6 h-6 text-primary fill-background transform -rotate-12" />
        </div>
      </div>
    </div>
  );
}

export default function Features() {
  const sectionRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.feature-anim', 
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          }
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="features" ref={sectionRef} className="py-24 md:py-32 px-6 bg-cream max-w-7xl mx-auto">
      <div className="text-center mb-16 max-w-2xl mx-auto">
        <h2 className="feature-anim font-sans font-bold text-primary tracking-widest uppercase text-sm mb-4">Precision Engineering</h2>
        <h3 className="feature-anim font-sans font-bold text-4xl md:text-5xl text-dark">Interactive Functional Artifacts.</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        <div className="feature-anim">
          <DiagnosticShuffler />
        </div>
        <div className="feature-anim">
          <TelemetryTypewriter />
        </div>
        <div className="feature-anim">
          <CursorProtocolScheduler />
        </div>
      </div>
    </section>
  );
}
