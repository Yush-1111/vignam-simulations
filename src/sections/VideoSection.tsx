import React from 'react';

export const VideoSection: React.FC = () => {
  return (
    <section id="video" className="py-16 md:py-24 bg-neutral-950">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">See it in Action</h2>
        <p className="text-white/70 mb-8">Official demo of <strong>Vignam Text to Simulations</strong>.</p>
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-xl">
          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/E1czmX6bjFA?start=10&rel=0"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
};
