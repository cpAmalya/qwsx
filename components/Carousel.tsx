
import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { HERO_SLIDES } from '../constants';
import { Link } from 'react-router-dom';

const Carousel: React.FC = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
  const prev = () => setCurrent((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));

  return (
    <div className="relative h-[500px] md:h-[700px] w-full overflow-hidden bg-gray-900">
      {HERO_SLIDES.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out transform ${
            index === current ? 'opacity-100 z-10 scale-100' : 'opacity-0 z-0 scale-105'
          }`}
        >
          <div className="absolute inset-0 bg-black/40 z-10"></div>
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 z-20 flex items-center">
            <div className="max-w-7xl mx-auto px-4 md:px-8 w-full">
              <div className={`max-w-3xl text-white space-y-6 transition-all duration-1000 delay-300 transform ${index === current ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                <div className="flex items-center space-x-2 text-indigo-400 font-black tracking-[0.2em] uppercase text-sm">
                  <Sparkles className="w-5 h-5" />
                  <span>Exclusive Release</span>
                </div>
                <h1 className="text-5xl md:text-8xl font-black leading-tight drop-shadow-2xl">
                  {slide.title}
                </h1>
                <p className="text-xl md:text-2xl text-gray-100 font-medium max-w-xl drop-shadow-lg">
                  {slide.subtitle}
                </p>
                <div className="pt-6 flex space-x-4">
                  <Link
                    to={slide.link}
                    className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-5 rounded-2xl font-black transition-all transform hover:scale-105 hover:shadow-2xl hover:shadow-indigo-500/40"
                  >
                    Explore Shop
                  </Link>
                  <Link
                    to="/shop"
                    className="inline-block bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-10 py-5 rounded-2xl font-black transition-all"
                  >
                    Collections
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Controls */}
      <div className="absolute inset-0 z-30 pointer-events-none flex items-center justify-between px-6">
        <button
          onClick={prev}
          className="pointer-events-auto p-4 rounded-2xl bg-white/5 hover:bg-white/10 text-white backdrop-blur-sm transition-all border border-white/10 group"
        >
          <ChevronLeft className="w-8 h-8 group-hover:-translate-x-1 transition-transform" />
        </button>
        <button
          onClick={next}
          className="pointer-events-auto p-4 rounded-2xl bg-white/5 hover:bg-white/10 text-white backdrop-blur-sm transition-all border border-white/10 group"
        >
          <ChevronRight className="w-8 h-8 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Modern Progress Indicators */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 flex items-center space-x-4">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className="group relative h-2 flex items-center"
          >
            <div className={`h-1.5 rounded-full transition-all duration-500 ${
              i === current ? 'w-12 bg-indigo-500' : 'w-4 bg-white/30 hover:bg-white/60'
            }`} />
          </button>
        ))}
      </div>
      
      {/* Visual Accent */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-gray-900 to-transparent z-20"></div>
    </div>
  );
};

export default Carousel;
