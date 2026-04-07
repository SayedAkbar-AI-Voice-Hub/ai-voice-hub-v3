import React from 'react';
import { Check } from 'lucide-react';

export default function Pricing() {
  const plans = [
    {
      name: "Essential",
      price: "$50",
      min: "100 Minutes",
      features: ["24/7 Availability", "Basic Call Routing", "Standard Voices", "Setup Fee: $300"],
      cta: "Start Essential",
      pop: false
    },
    {
      name: "Performance",
      price: "$150",
      min: "300 Minutes",
      features: ["Advanced Call Screening", "Contextual Booking", "CRM Integration", "Priority Support", "Setup Fee: $300"],
      cta: "Deploy Now",
      pop: true
    },
    {
      name: "Enterprise",
      price: "$200",
      min: "600 Minutes",
      features: ["Scalable Infrastructure", "Custom Voices", "Emergency Protocol Dispatch", "Dedicated Manager", "Setup Fee: $300"],
      cta: "Contact Sales",
      pop: false
    }
  ];

  return (
    <section id="pricing" className="bg-cream py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full mb-20 text-center">
        <h2 className="font-sans font-bold text-accent tracking-widest uppercase text-sm mb-4">Investment</h2>
        <h3 className="font-drama italic text-5xl md:text-7xl text-dark mb-6">Scale without constraints.</h3>
        <p className="font-mono text-dark/70 text-sm md:text-base max-w-xl mx-auto">$300 Initial Configuration + simple monthly consumption.</p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-center lg:items-stretch">
        {plans.map((plan, i) => (
          <div 
            key={i} 
            className={`rounded-[3rem] p-10 flex flex-col items-start transition-transform duration-300 ${plan.pop ? 'bg-primary text-background md:scale-105 shadow-2xl relative z-10' : 'bg-background border border-primary/10 shadow-lg text-dark'}`}
          >
            {plan.pop && (
              <div className="absolute top-0 right-10 -translate-y-1/2 bg-accent text-background text-xs font-bold font-mono px-4 py-2 rounded-full uppercase tracking-wider">
                Recommended
              </div>
            )}
            
            <h4 className={`font-sans font-bold text-2xl mb-2 ${plan.pop ? 'text-background' : 'text-dark'}`}>{plan.name}</h4>
            <div className={`text-sm tracking-wide font-mono mb-6 ${plan.pop ? 'text-background/80' : 'text-dark/60'}`}>{plan.min}/mo</div>
            
            <div className="mb-8 border-b pb-8 border-current border-opacity-10 w-full flex items-baseline gap-2">
              <span className="font-sans font-bold text-5xl tracking-tight">{plan.price}</span>
              <span className={`font-mono text-xs ${plan.pop ? 'text-background/60' : 'text-dark/40'}`}>/month</span>
            </div>
            
            <ul className="flex flex-col gap-4 mb-10 w-full flex-grow">
              {plan.features.map((feature, idx) => (
                <li key={idx} className="flex flex-row items-center gap-4">
                  <span className={`flex items-center justify-center p-1 rounded-full ${plan.pop ? 'bg-background/10' : 'bg-primary/5'}`}>
                    <Check className={`w-4 h-4 ${plan.pop ? 'text-accent' : 'text-primary'}`} />
                  </span>
                  <span className={`font-sans font-medium text-sm leading-tight ${plan.pop ? 'text-background' : 'text-dark/80'}`}>{feature}</span>
                </li>
              ))}
            </ul>
            
            <button className={`w-full py-4 rounded-[2rem] font-sans font-bold text-center transition-all duration-300 magnetic-btn mt-auto
              ${plan.pop 
                ? 'bg-accent text-background hover:bg-white hover:text-accent' 
                : 'bg-dark text-background hover:bg-primary'
              }`}
            >
              {plan.cta}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
