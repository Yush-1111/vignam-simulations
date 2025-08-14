import React from 'react';
import { ModelCanvas } from '../components/ModelCanvas';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-fuchsia-600/20 via-purple-900/10 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 pt-16 md:pt-20 pb-10 md:pb-16">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              Vignam Text&nbsp;to&nbsp;<span className="text-fuchsia-400">Simulations</span>
            </h1>
            <p className="text-white/80 text-lg md:text-xl">
              Pre-built scientific simulations at your fingertips. Explore, learn, and visualize complex concepts with ease.
            </p>
            <div className="flex items-center gap-3">
              <a href="#video" className="px-5 py-3 rounded-2xl bg-white text-black font-medium">Watch Demo</a>
              <a href="#features" className="px-5 py-3 rounded-2xl border border-white/20">Explore Features</a>
            </div>
          </div>
          <ModelCanvas />
        </div>
      </div>
    </section>
  );
};
