import { useState, useEffect } from 'react';
import { FaArrowRight, FaRocket, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1920&q=80',
      title: 'THE',
      titleHighlight: 'BRAND',
      titleEnd: 'LAB',
      tagline: 'ADVERTISING · EVENTS · EXTERIOR',
      hindi: '"आपके सपनों को सजाये हम"',
      description: 'ऑनलाइन पहचान बनाएं, ग्राहकों का विश्वास जीतें और अपने व्यवसाय को नई ऊँचाइयों तक ले जाएं!',
    },
    {
      image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1920&q=80',
      title: 'DIGITAL',
      titleHighlight: 'BRAND',
      titleEnd: 'STORIES',
      tagline: 'INNOVATION · CREATIVITY · IMPACT',
      hindi: '"हर ब्रांड की एक कहानी"',
      description: 'अपने ब्रांड की कहानी को डिजिटल दुनिया में पहुँचाएं और लाखों लोगों तक अपनी पहचान बनाएं।',
    },
    {
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=1920&q=80',
      title: 'BUILD',
      titleHighlight: 'YOUR',
      titleEnd: 'EMPIRE',
      tagline: 'STRATEGY · DESIGN · GROWTH',
      hindi: '"सपनों को हकीकत में बदलें"',
      description: 'हमारे साथ अपने व्यवसाय को नई दिशा दें और सफलता की नई कहानी लिखें।',
    },
    {
      image: 'https://images.unsplash.com/photo-1460472178825-e5240623afd5?w=1920&q=80',
      title: 'EVENTS',
      titleHighlight: 'THAT',
      titleEnd: 'MATTER',
      tagline: 'PLAN · EXECUTE · CELEBRATE',
      hindi: '"यादगार पल बनाएं"',
      description: 'शादी से लेकर कॉर्पोरेट इवेंट तक, हम हर मौके को खास बनाते हैं।',
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const current = slides[currentSlide];

  return (
    <section className="relative h-screen flex items-center px-6 lg:px-16 overflow-hidden pt-20 md:pt-24 lg:pt-32">

      {/* SLIDING IMAGE TRACK */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div 
          className="flex h-full transition-transform duration-[1200ms] ease-in-out"
          style={{
            width: `${slides.length * 100}%`,
            transform: `translateX(-${currentSlide * (100 / slides.length)}%)`,
          }}
        >
          {slides.map((slide, index) => (
            <div 
              key={index}
              className="h-full flex-shrink-0"
              style={{ width: `${100 / slides.length}%` }}
            >
              <img 
                src={slide.image} 
                alt={`Slide ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent z-10"></div>

      {/* MAIN CONTENT */}
      <div className="relative z-20 max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-8 items-center">
        
        {/* LEFT - SLIDING TEXT */}
        <div key={currentSlide} className="animate-slideIn">
          
          {/* ✅ Mobile pe text bada kiya */}
          <h1 className="font-serif-custom text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight md:leading-none mb-3 md:mb-4 drop-shadow-2xl">
            <span className="text-white">{current.title} </span>
            <span className="text-[#e8b339]">{current.titleHighlight}</span>
            <br />
            <span className="text-white">{current.titleEnd}</span>
          </h1>

          <div className="w-16 md:w-20 h-1 bg-[#e8b339] mb-3 md:mb-4 rounded-full"></div>

          <p className="text-[#e8b339] tracking-[0.2em] md:tracking-[0.25em] font-semibold mb-2 md:mb-3 text-[10px] md:text-sm drop-shadow-lg">
            {current.tagline}
          </p>

          <h2 className="text-base md:text-2xl text-white font-light italic mb-3 md:mb-4 font-serif-custom drop-shadow-lg">
            {current.hindi}
          </h2>

          <p className="text-gray-100 text-xs md:text-base mb-4 md:mb-6 max-w-xl leading-relaxed drop-shadow-lg">
            {current.description} <FaRocket className="inline text-[#e8b339]" />
          </p>

          <div className="flex flex-wrap gap-2 md:gap-3">
            <Link
              to="/#services"
              onClick={(e) => {
                e.preventDefault();
                const el = document.querySelector('#services');
                if (el) {
                  const navHeight = 80;
                  const top = el.getBoundingClientRect().top + window.scrollY - navHeight;
                  window.scrollTo({ top, behavior: 'smooth' });
                }
              }}
              className="group flex items-center gap-2 bg-[#e8b339] hover:bg-[#f4c44a] text-[#0a1d3a] font-bold px-4 md:px-6 py-2.5 md:py-3 rounded-full transition-all duration-300 hover:scale-105 shadow-2xl text-xs md:text-sm"
            >
              Explore Services
              <FaArrowRight className="group-hover:translate-x-1 transition-transform text-xs" />
            </Link>

            <Link
              to="/#contact"
              onClick={(e) => {
                e.preventDefault();
                const el = document.querySelector('#contact');
                if (el) {
                  const navHeight = 80;
                  const top = el.getBoundingClientRect().top + window.scrollY - navHeight;
                  window.scrollTo({ top, behavior: 'smooth' });
                }
              }}
              className="flex items-center gap-2 bg-[#0f2a4f]/70 hover:bg-[#0f2a4f] border border-white/20 text-white font-semibold px-4 md:px-6 py-2.5 md:py-3 rounded-full backdrop-blur-sm transition-all duration-300 hover:scale-105 text-xs md:text-sm"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* RIGHT - CIRCLE (Desktop only) */}
        <div className="relative hidden lg:flex items-center justify-center lg:justify-end lg:pr-8">
          <div className="relative">
            <div className="absolute inset-0 bg-[#e8b339] rounded-full blur-3xl opacity-40 scale-110 animate-pulse"></div>
            <div className="absolute -top-3 -right-3 w-5 h-5 bg-[#e8b339] rounded-full animate-pulse"></div>
            <div className="absolute -bottom-4 -left-4 w-3 h-3 bg-white rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* NAVIGATION ARROWS */}
      <button 
        onClick={prevSlide}
        className="absolute left-2 lg:left-4 top-1/2 -translate-y-1/2 z-30 w-8 h-8 md:w-10 md:h-10 bg-black/40 hover:bg-[#e8b339] text-white hover:text-[#0a1d3a] border border-white/20 rounded-full flex items-center justify-center backdrop-blur-sm transition-all hover:scale-110"
      >
        <FaChevronLeft className="text-xs md:text-sm" />
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-2 lg:right-8 top-1/2 -translate-y-1/2 z-30 w-8 h-8 md:w-10 md:h-10 bg-black/40 hover:bg-[#e8b339] text-white hover:text-[#0a1d3a] border border-white/20 rounded-full flex items-center justify-center backdrop-blur-sm transition-all hover:scale-110"
      >
        <FaChevronRight className="text-xs md:text-sm" />
      </button>

      {/* SLIDE INDICATORS */}
      <div className="absolute bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              index === currentSlide 
                ? 'w-8 md:w-10 bg-[#e8b339]' 
                : 'w-3 md:w-4 bg-white/40 hover:bg-white/70'
            }`}
          ></button>
        ))}
      </div>
    </section>
  );
};

export default Hero;