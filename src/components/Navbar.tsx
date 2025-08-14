import React from 'react';

export const Navbar: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-neutral-900/60 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-pink-500 to-purple-600" />
          <span className="font-semibold tracking-tight">Vignam</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm text-white/80">
          <a href="#hero" className="hover:text-white">Home</a>
          <a href="#video" className="hover:text-white">Demo</a>
          <a href="#features" className="hover:text-white">Features</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </nav>
        <a href="#contact" className="px-4 py-2 rounded-2xl bg-white text-black text-sm font-medium">Get Started</a>
      </div>
    </header>
  );
};
