import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaBars, FaTimes, FaUserShield } from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Body scroll lock when menu open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  const handleNavClick = (href) => {
    setIsOpen(false);
    const scrollToSection = () => {
      const el = document.querySelector(href);
      if (el) {
        const navHeight = 80;
        const top = el.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    };
    if (window.location.pathname !== '/') {
      navigate('/');
      setTimeout(scrollToSection, 300);
    } else {
      scrollToSection();
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0a1d3a]/85 backdrop-blur-xl shadow-2xl shadow-black/30 border-b border-white/10'
            : 'bg-gradient-to-b from-black/60 via-black/30 to-transparent'
        }`}
      >
        <nav className="max-w-full mx-auto px-2 sm:px-4 lg:px-8 h-20">
          <div className="flex items-center justify-between h-full relative">

            {/* Logo */}
            <Link to="/" className="flex items-center group relative -ml-2 lg:-ml-4">
              <img
                src="/logo2.png"
                alt="The Brand Lab"
                className="h-28 md:h-32 w-auto object-contain absolute left-0 top-1/2 -translate-y-1/2
                           group-hover:scale-105 transition-transform"
                style={{
                  filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.4)) brightness(1.15) contrast(1.1)',
                  imageRendering: '-webkit-optimize-contrast',
                }}
              />
              <span className="invisible w-40 md:w-44"></span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8 pr-2 lg:pr-4">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.href)}
                  className="text-white hover:text-[#e8b339] font-semibold transition-colors relative group drop-shadow-lg"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#e8b339] group-hover:w-full transition-all duration-300"></span>
                </button>
              ))}

              <Link
                to="/admin/login"
                className="flex items-center gap-2 text-white hover:text-[#e8b339] font-semibold transition-colors text-sm drop-shadow-lg"
              >
                <FaUserShield />
                Admin
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden text-white text-2xl p-2 drop-shadow-lg z-50 relative"
              aria-label="Toggle menu"
            >
              {isOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </nav>
      </header>

      {/* ✅ Mobile Menu Overlay */}
      <div
        className={`lg:hidden fixed inset-0 z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
      </div>

      {/* ✅ Mobile Menu - Right Side Slide */}
      <aside
        className={`lg:hidden fixed top-0 right-0 h-screen w-72 sm:w-80 z-40 
                    bg-gradient-to-b from-[#0a1d3a] to-[#0f2a4f] 
                    border-l border-white/10 shadow-2xl
                    transform transition-transform duration-500 ease-out
                    ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex flex-col h-full pt-24 pb-6 px-6">

          {/* Menu Header */}
          <div className="mb-8">
            <p className="text-[#e8b339] text-[10px] font-bold tracking-[0.3em] mb-2">MENU</p>
            <div className="w-12 h-0.5 bg-[#e8b339] rounded-full"></div>
          </div>

          {/* Nav Links */}
          <div className="space-y-2 flex-1">
            {navLinks.map((link, index) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.href)}
                className="block w-full text-left text-white hover:text-[#e8b339] 
                           font-semibold py-3 px-4 rounded-lg hover:bg-white/5 
                           transition-all duration-300 text-base
                           border-l-2 border-transparent hover:border-[#e8b339]
                           transform hover:translate-x-2"
                style={{
                  animationDelay: `${index * 100}ms`,
                  animation: isOpen ? 'slideInRight 0.5s ease-out forwards' : 'none',
                }}
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* Admin Button - Bottom */}
          <div className="pt-6 border-t border-white/10">
            <Link
              to="/admin/login"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 w-full
                         bg-[#e8b339] hover:bg-[#f4c44a] text-[#0a1d3a] 
                         font-bold py-3 px-6 rounded-full
                         transition-all duration-300 hover:scale-105 shadow-lg"
            >
              <FaUserShield />
              Admin Login
            </Link>

            {/* Brand Info */}
            <div className="mt-6 text-center">
              <p className="text-white text-sm font-bold">THE BRAND LAB</p>
              <p className="text-gray-400 text-[10px] tracking-widest mt-1">
                ADVERTISING · EVENTS · EXTERIOR
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Animation Style */}
      <style jsx>{`
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;