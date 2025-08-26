import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Header from './components/Header';
import Hero from './components/Hero';
import AnimatedBackground from './components/AnimatedBackground';
import ScrollFeatures from './components/ScrollFeatures';

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 relative overflow-x-hidden">
      <AnimatedBackground />
       <Header />
      <Hero />
      <ScrollFeatures />
    </div>
  );
}

export default App;
