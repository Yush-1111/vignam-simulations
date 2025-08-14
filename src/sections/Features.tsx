import React from 'react';

const items = [
  {
    title: 'Pre-built Simulations',
    desc: 'Browse a library of ready-to-use simulations across physics, chemistry, and biology.',
    img: 'https://images.unsplash.com/photo-1554475901-4538ddfbccc2?q=80&w=1200&auto=format&fit=crop'
  },
  {
    title: 'Real-time Controls',
    desc: 'Tweak parameters live and see instant results with smooth, performant rendering.',
    img: 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop'
  },
  {
    title: 'Share & Embed',
    desc: 'Export, share links, or embed simulations directly into your LMS or website.',
    img: 'https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=1200&auto=format&fit=crop'
  }
];

export const Features: React.FC = () => {
  return (
    <section id="features" className="py-16 md:py-24 bg-neutral-900/40">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-10">Features</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {items.map((i) => (
            <article key={i.title} className="group rounded-2xl overflow-hidden border border-white/10 bg-neutral-900/40 hover:bg-neutral-800/50 transition">
              <img src={i.img} alt={i.title} className="h-48 w-full object-cover" />
              <div className="p-5 space-y-2">
                <h3 className="font-semibold text-lg">{i.title}</h3>
                <p className="text-white/70 text-sm">{i.desc}</p>
              </div>
            </article>
          ))}
        </div>
        <div id="contact" className="mt-16 grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl p-6 border border-white/10 bg-neutral-900/40">
            <h3 className="text-xl font-semibold mb-2">Get in touch</h3>
            <p className="text-white/70">Email your assignment to <a className="underline" href="mailto:vibhanshu@vignam.in">vibhanshu@vignam.in</a>. Host on Vercel or Netlify and include the live link.</p>
          </div>
          <div className="rounded-2xl p-6 border border-white/10 bg-neutral-900/40">
            <h3 className="text-xl font-semibold mb-2">Tech Stack</h3>
            <ul className="list-disc list-inside text-white/70 space-y-1 text-sm">
              <li>TypeScript + React (CRA)</li>
              <li>Tailwind CSS</li>
              <li>React Three Fiber + drei</li>
              <li>three-stdlib EXRLoader</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
