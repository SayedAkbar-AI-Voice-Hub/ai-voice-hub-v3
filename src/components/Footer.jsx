import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-dark text-background rounded-t-[4rem] px-8 pt-32 pb-16 overflow-hidden relative">
      <div className="max-w-7xl mx-auto w-full relative z-10 hidden lg:block mb-8">
         <div className="flex items-center gap-4 border border-background/10 rounded-full px-6 py-3 w-fit text-xs font-mono mb-24">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            System Operational
         </div>
      </div>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8">
        
        <div className="md:col-span-5 flex flex-col items-start gap-8">
          <div className="lg:hidden flex items-center gap-4 border border-background/10 rounded-full px-5 py-2 w-fit text-xs font-mono mb-8">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            System Operational
          </div>
          
          <h2 className="font-sans font-extrabold text-5xl tracking-tight leading-none text-accent">AI Voice Hub</h2>
          <p className="font-mono text-sm max-w-sm text-background/60 leading-relaxed">
            24/7 Intelligent Voice agent for contractors. We build, deploy, and scale precision communications infrastructure directly into your operational systems.
          </p>
        </div>

        <div className="md:col-span-3 flex flex-col gap-6 font-mono text-xs">
          <h4 className="font-sans font-bold text-lg text-background/90 uppercase tracking-widest mb-4">Platform</h4>
          <a href="#features" className="text-background/50 hover:text-accent transition-colors hover-lift">Operational Features</a>
          <a href="#philosophy" className="text-background/50 hover:text-accent transition-colors hover-lift">Our Philosophy</a>
          <a href="#protocol" className="text-background/50 hover:text-accent transition-colors hover-lift">Deployment Protocol</a>
          <a href="#pricing" className="text-background/50 hover:text-accent transition-colors hover-lift">Investment Plans</a>
        </div>

        <div className="md:col-span-4 flex flex-col gap-6 font-mono text-xs items-start lg:items-end">
          <h4 className="font-sans font-bold text-lg text-background/90 uppercase tracking-widest mb-4">Connect</h4>
          <p className="text-background/50">support@aivoicehub.com</p>
          <button className="mt-8 bg-primary hover:bg-opacity-80 transition-all text-background font-sans font-bold px-8 py-3 w-full lg:w-auto text-sm magnetic-btn rounded-full">
            Book Discovery Call
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto w-full mt-32 pt-8 border-t border-background/10 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-xs text-background/30">
        <p>&copy; {new Date().getFullYear()} AI Voice Hub. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-background/80 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-background/80 transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
