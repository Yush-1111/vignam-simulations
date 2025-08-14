import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-8 border-t border-white/10 bg-neutral-950 text-center text-white/60">
      <div className="max-w-7xl mx-auto px-4">
        <p>&copy; {new Date().getFullYear()} Vignam. Built for the assignment.</p>
      </div>
    </footer>
  );
};
