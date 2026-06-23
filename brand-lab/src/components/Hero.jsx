import { useState, useEffect } from 'react';
import { FaArrowRight, FaRocket, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [imagesLoaded, setImagesLoaded] = useState({});

  const slides = [
    {
      image: '/images/slide1.jpg',
      title: 'THE',
      titleHighlight: 'BRAND',
      titleEnd: 'LAB',
      tagline: 'ADVERTISING · EVENTS · EXTERIOR',
      hindi: '"आपके सपनों को सजाये हम"',
      description: 'ऑनलाइन पहचान बनाएं, ग्राहकों का विश्वास जीतें और अपने व्यवसाय को नई ऊँचाइयों तक ले जाएं!',
    },
    {
      image: '/images/slide2.jpeg',
      title: 'DIGITAL',
      titleHighlight: 'BRAND',
      titleEnd: 'STORIES',
      tagline: 'INNOVATION · CREATIVITY · IMPACT',
      hindi: '"हर ब्रांड की एक कहानी"',
      description: 'अपने ब्रांड की कहानी को डिजिटल दुनिया में पहुँचाएं और लाखों लोगों तक अपनी पहचान बनाएं।',
    },
    {
      image: '/images/slide3.jpeg',
      title: 'BUILD',
      titleHighlight: 'YOUR',
      titleEnd: 'EMPIRE',
      tagline: 'STRATEGY · DESIGN · GROWTH',
      hindi: '"सपनों को हकीकत में बदलें"',
      description: 'हमारे साथ अपने व्यवसाय को नई दिशा दें और सफलता की नई कहानी लिखें।',
    },
    {
      image: '/images/slide4.jpg',
      title: 'EVENTS',
      titleHighlight: 'THAT',
      titleEnd: 'MATTER',
      tagline: 'PLAN · EXECUTE · CELEBRATE',
      hindi: '"यादगार पल बनाएं"',
      description: 'शादी से लेकर कॉर्पोरेट इवेंट तक, हम हर मौके को खास बनाते हैं।',
    },
    {
      image: '/images/slide5.jpg',
      title: 'GROW',
      titleHighlight: 'WITH',
      titleEnd: 'US',
      tagline: 'BRANDING · MARKETING · SUCCESS',
      hindi: '"साथ मिलकर बढ़ें"',
      description: 'आपके व्यवसाय की सफलता हमारी प्राथमिकता है। हमारे साथ जुड़ें और आगे बढ़ें!',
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

      {/* ✅ BACKGROUND SLIDES - NO blur, proper z-index */}
      <div className="absolute inset-0 z-0">
        {slides.map((slide, index) => (
          <div
            key={index}
            className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
            style={{ opacity: index === currentSlide ? 1 : 0 }}
          >
            {/* ✅ CSS background-image method - more reliable */}
            <div
              className="w-full h-full bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${slide.image})` }}
            />

            {/* ✅ Fallback img tag */}
            <img
              src={slide.image}
              alt={`Slide ${index + 1}`}
              className="absolute inset-0 w-full h-full object-cover object-center"
              style={{
                display: imagesLoaded[index] === false ? 'none' : 'block',
              }}
              onLoad={() => {
                console.log(`✅ Image loaded: ${slide.image}`);
                setImagesLoaded(prev => ({ ...prev, [index]: true }));
              }}
              onError={(e) => {
                console.error(`❌ Image failed: ${slide.image}`);
                console.error(`👉 Check: http://localhost:5173${slide.image}`);
                setImagesLoaded(prev => ({ ...prev, [index]: false }));
                // ✅ Fallback background color
                e.target.parentElement.style.backgroundColor = '#0a1d3a';
              }}
            />
          </div>
        ))}
      </div>

      {/* ✅ OVERLAY - gradient only, NO backdrop-blur */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background: 'linear-gradient(to right, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.1) 100%)',
        }}
      />

      {/* MAIN CONTENT */}
      <div className="relative z-20 max-w-full mx-auto w-full grid lg:grid-cols-2 gap-8 items-center">

        <div key={currentSlide} className="animate-slideIn">

          <h1 className="font-serif-custom text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight md:leading-none mb-3 md:mb-4 drop-shadow-2xl">
            <span className="text-white">{current.title} </span>
            <span className="text-[#e8b339]">{current.titleHighlight}</span>
            <br />
            <span className="text-white">{current.titleEnd}</span>
          </h1>

          <div className="w-16 md:w-20 h-1 bg-[#e8b339] mb-3 md:mb-4 rounded-full" />

          <p className="text-[#e8b339] tracking-[0.2em] md:tracking-[0.25em] font-semibold mb-2 md:mb-3 text-[10px] md:text-sm drop-shadow-lg">
            {current.tagline}
          </p>

          <h2 className="text-base md:text-2xl text-white font-light italic mb-3 md:mb-4 font-serif-custom drop-shadow-lg">
            {current.hindi}
          </h2>

          <p className="text-gray-100 text-xs md:text-base mb-4 md:mb-6 max-w-xl leading-relaxed drop-shadow-lg">
            {current.description}{' '}
            <FaRocket className="inline text-[#e8b339]" />
          </p>

          <div className="flex flex-wrap gap-2 md:gap-3">
            <Link
              to="/#services"
              onClick={(e) => {
                e.preventDefault();
                const el = document.querySelector('#services');
                if (el) {
                  const top = el.getBoundingClientRect().top + window.scrollY - 80;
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
                  const top = el.getBoundingClientRect().top + window.scrollY - 80;
                  window.scrollTo({ top, behavior: 'smooth' });
                }
              }}
              className="flex items-center gap-2 bg-[#0f2a4f]/70 hover:bg-[#0f2a4f] border border-white/20 text-white font-semibold px-4 md:px-6 py-2.5 md:py-3 rounded-full transition-all duration-300 hover:scale-105 text-xs md:text-sm"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* RIGHT SIDE - Desktop only */}
        <div className="relative hidden lg:flex items-center justify-end lg:pr-8">
          <div className="relative">
            <div className="absolute inset-0 bg-[#e8b339] rounded-full blur-3xl opacity-20 scale-110 animate-pulse" />
            <div className="absolute -top-3 -right-3 w-5 h-5 bg-[#e8b339] rounded-full animate-pulse" />
            <div className="absolute -bottom-4 -left-4 w-3 h-3 bg-white rounded-full animate-pulse" />
          </div>
        </div>
      </div>

      {/* NAVIGATION ARROWS */}
      <button
        onClick={prevSlide}
        className="absolute left-2 lg:left-4 top-1/2 -translate-y-1/2 z-30 w-8 h-8 md:w-10 md:h-10 bg-black/40 hover:bg-[#e8b339] text-white hover:text-[#0a1d3a] border border-white/20 rounded-full flex items-center justify-center transition-all hover:scale-110"
      >
        <FaChevronLeft className="text-xs md:text-sm" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-2 lg:right-8 top-1/2 -translate-y-1/2 z-30 w-8 h-8 md:w-10 md:h-10 bg-black/40 hover:bg-[#e8b339] text-white hover:text-[#0a1d3a] border border-white/20 rounded-full flex items-center justify-center transition-all hover:scale-110"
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
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;