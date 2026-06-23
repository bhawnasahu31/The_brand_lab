import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaFacebook, FaInstagram, FaLinkedin, FaYoutube, FaArrowRight } from 'react-icons/fa';

const Footer = () => {
  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' },
  ];

  const services = [
    'ACP Elevation',
    'Outdoor Advertising',
    'Transit Media',
    'Signage Work',
    'Printing Solutions',
    'Newspaper Advertising',
  ];

  const socials = [
    { icon: <FaFacebook />, link: '#', label: 'Facebook' },
    { icon: <FaInstagram />, link: '#', label: 'Instagram' },
    { icon: <FaLinkedin />, link: '#', label: 'LinkedIn' },
    { icon: <FaYoutube />, link: '#', label: 'YouTube' },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-[#0a1d3a] to-[#0f2a4f] border-t border-white/10 overflow-hidden">
      
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#e8b339] rounded-full blur-3xl opacity-5"></div>

      <div className="relative max-w-full mx-auto px-6 lg:px-16 py-10">
        
        {/* Main Footer */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-11 h-11 bg-gradient-to-br from-[#e8b339] to-[#f4c44a] rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-[#0a1d3a] font-serif-custom text-2xl font-black">B</span>
              </div>
              <div>
                <h1 className="text-white text-base font-bold">THE BRAND LAB</h1>
                <p className="text-gray-400 text-[10px] tracking-[0.2em]">SINCE 2022</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-4 leading-relaxed">
              Premium advertising, events & exterior solutions since 2022.
            </p>
            <div className="flex gap-2">
              {socials.map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  aria-label={social.label}
                  className="w-9 h-9 bg-[#0f2a4f] hover:bg-gradient-to-br hover:from-[#e8b339] hover:to-[#f4c44a] border border-white/10 hover:border-transparent rounded-lg flex items-center justify-center text-gray-400 hover:text-[#0a1d3a] transition-all duration-300 hover:scale-110 text-base"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-base mb-3">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-400 text-sm hover:text-[#e8b339] transition-colors flex items-center gap-2 group">
                    <FaArrowRight className="text-xs opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-base mb-3">Services</h4>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index}>
                  <a href="#services" className="text-gray-400 text-sm hover:text-[#e8b339] transition-colors flex items-center gap-2 group">
                    <FaArrowRight className="text-xs opacity-0 group-hover:opacity-100 transition-opacity" />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-base mb-3">Contact</h4>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2">
                <div className="w-7 h-7 bg-[#e8b339]/20 rounded-md flex items-center justify-center flex-shrink-0">
                  <FaEnvelope className="text-[#e8b339] text-xs" />
                </div>
                <a href="mailto:brandthelab@gmail.com" className="text-gray-400 text-sm hover:text-[#e8b339] transition-colors break-all">
                  brandthelab@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-7 h-7 bg-[#e8b339]/20 rounded-md flex items-center justify-center flex-shrink-0">
                  <FaPhone className="text-[#e8b339] text-xs" />
                </div>
                <div className="text-gray-400 text-sm flex flex-wrap gap-x-2">
                  <a href="tel:9993333303" className="hover:text-[#e8b339] transition-colors">9993333303</a>
                  <span>·</span>
                  <a href="tel:9755141727" className="hover:text-[#e8b339] transition-colors">9755141727</a>
                  <span>·</span>
                  <a href="tel:9977441727" className="hover:text-[#e8b339] transition-colors">9977441727</a>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-7 h-7 bg-[#e8b339]/20 rounded-md flex items-center justify-center flex-shrink-0">
                  <FaMapMarkerAlt className="text-[#e8b339] text-xs" />
                </div>
                <p className="text-gray-400 text-sm">Office No.421, 4th Floor, Magneto Mall, Raipur (C.G), 492001</p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-4 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-gray-400 text-sm text-center md:text-left">
            © {new Date().getFullYear()} <span className="text-[#e8b339] font-semibold">The Brand Lab</span>. All rights reserved.
          </p>

          <p className="text-gray-400 text-sm text-center md:text-right">
            Powered by{' '}
            <a
              href="https://www.yashvitech.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#e8b339] font-semibold hover:text-[#f4c44a] transition-colors"
            >
              Yashvi Tech IT Solution
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;