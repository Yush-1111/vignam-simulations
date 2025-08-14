import React from 'react';
import { Hero } from './sections/Hero';
import { VideoSection } from './sections/VideoSection';
import { Features } from './sections/Features';
import { Footer } from './sections/Footer';
import { Navbar } from './components/Navbar';

function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <main>
        <Hero />
        <VideoSection />
        <Features />
      </main>
      <Footer />
    </div>
  );
}

export default App;
