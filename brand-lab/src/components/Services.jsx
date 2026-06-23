import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaCogs } from 'react-icons/fa';
import { publicAPI } from '../services/api';
import { SERVICE_IMAGES } from '../data/serviceImages';  

const STATIC_SERVICES = [
  { id: 'acp-elevation', image: SERVICE_IMAGES['acp-elevation'], title: 'ACP Elevation', desc: 'Premium exterior aluminium composite panel cladding for landmark facades.' },
  { id: 'outdoor-advertising', image: SERVICE_IMAGES['outdoor-advertising'], title: 'Outdoor Advertising', desc: 'Billboards, hoardings, pole kiosks, LED displays & highway branding.' },
  { id: 'transit-media', image: SERVICE_IMAGES['transit-media'], title: 'Transit Media', desc: 'Bus, auto, cab, metro and train advertising across cities.' },
  { id: 'signage-work', image: SERVICE_IMAGES['signage-work'], title: 'Signage Work', desc: 'LED, acrylic, glow sign, corporate and directional signage.' },
  { id: 'printing-solutions', image: SERVICE_IMAGES['printing-solutions'], title: 'Printing Solutions', desc: 'Offset, digital, brochures, flyers, catalogues and posters.' },
  { id: 'newspaper-advertising', image: SERVICE_IMAGES['newspaper-advertising'], title: 'Newspaper Advertising', desc: 'Wide reach, brand visibility and affordable targeted marketing.' },
  { id: 'radio-ads', image: SERVICE_IMAGES['radio-ads'], title: 'Radio Ads', desc: 'Audience engagement with creative, targeted radio campaigns.' },
  { id: 'electronic-media', image: SERVICE_IMAGES['electronic-media'], title: 'Electronic Media', desc: 'Television, LED screens, digital displays and commercial ads.' },
  { id: 'airport-branding', image: SERVICE_IMAGES['airport-branding'], title: 'Airport Branding', desc: 'Luxury premium brand placements at Raipur Airport.' },
  { id: 'mall-branding', image: SERVICE_IMAGES['mall-branding'], title: 'Mall Branding', desc: 'High-footfall in-mall visibility and shopper engagement.' },
  { id: 'event-management', image: SERVICE_IMAGES['event-management'], title: 'Event Management', desc: 'Corporate events, product launches, road shows and exhibitions.' },
  { id: 'digital-marketing', image: SERVICE_IMAGES['digital-marketing'], title: 'Digital Marketing', desc: 'SEO, social, Google & Meta ads, content and lead generation.' },
  { id: 'customize-work', image: SERVICE_IMAGES['customize-work'], title: 'Other Customize Work', desc: 'Tailored creative solutions designed specifically for your unique business needs.' },
];
const toSlug = (title = '') =>
  title.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+$/, '');

const Services = () => {
  const [customServices, setCustomServices] = useState([]);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await publicAPI.getServices();
        if (res.data) {
          const staticTitles = STATIC_SERVICES.map(s => s.title.trim().toLowerCase());
          const custom = res.data.filter(
            s => (s.is_active === true || s.is_active === undefined) &&
                 !staticTitles.includes(s.title?.trim().toLowerCase())
          );
          setCustomServices(custom);
        }
      } catch (err) {
        console.log('Using static services only');
      }
    };
    fetchServices();
  }, []);

  // ✅ Placeholder fallback image
  const fallbackImage = 'https://via.placeholder.com/400x250/0a1d3a/e8b339?text=The+Brand+Lab';

  return (
    <section id="services" className="relative py-16 px-6 lg:px-16 bg-gray-50 overflow-hidden">
      <div className="relative max-w-full mx-auto">
        
        <div className="mb-12">
          <p className="text-[#e8b339] text-sm font-semibold tracking-[0.4em] mb-4">WHAT WE DO</p>
          <h2 className="font-serif-custom text-4xl md:text-5xl lg:text-6xl font-bold text-[#0a1d3a] mb-4 leading-tight">
            Our <span className="text-[#e8b339] italic">Services</span>
          </h2>
          <p className="text-gray-600 text-base mb-5 max-w-2xl">
            Thirteen disciplines, one obsession with premium craft.
          </p>
          <div className="w-20 h-1 bg-[#e8b339] rounded-full"></div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">

          {/* ✅ Static Services with IMAGES */}
          {STATIC_SERVICES.map((service, index) => (
            <Link 
              key={index}
              to={`/service/${service.id}`}
              className="group relative bg-white border border-gray-200 rounded-2xl overflow-hidden hover:border-[#e8b339] hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
            >
              {/* ✅ IMAGE SECTION */}
              <div className="relative w-full h-44 overflow-hidden bg-gray-100">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  onError={(e) => {
                    e.target.src = fallbackImage;
                  }}
                />
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1d3a]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>

              {/* ✅ CONTENT SECTION */}
              <div className="p-6">
                <h3 className="font-serif-custom text-lg font-bold text-[#0a1d3a] mb-2 group-hover:text-[#e8b339] transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-xs leading-relaxed mb-4 line-clamp-2">
                  {service.desc}
                </p>
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <span className="text-[#e8b339] text-[10px] font-bold tracking-[0.2em]">EXPLORE</span>
                  <div className="w-7 h-7 rounded-full bg-[#e8b339]/10 group-hover:bg-[#e8b339] flex items-center justify-center transition-all duration-300">
                    <FaArrowRight className="text-[#e8b339] group-hover:text-white text-[10px] group-hover:translate-x-0.5 transition-all" />
                  </div>
                </div>
              </div>
            </Link>
          ))}

          {/* ✅ Custom Services with IMAGES */}
          {customServices.map((service, index) => (
            <Link
              key={`custom-${service.id || index}`}
              to={`/service/${toSlug(service.title)}`}
              className="group relative bg-white border border-gray-200 rounded-2xl overflow-hidden hover:border-[#e8b339] hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
            >
              {/* ✅ IMAGE SECTION */}
              <div className="relative w-full h-44 overflow-hidden bg-gray-100">
                <img
                  src={service.image_url || service.image || fallbackImage}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  onError={(e) => {
                    e.target.src = fallbackImage;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1d3a]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>

              {/* ✅ CONTENT SECTION */}
              <div className="p-6">
                <h3 className="font-serif-custom text-lg font-bold text-[#0a1d3a] mb-2 group-hover:text-[#e8b339] transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-xs leading-relaxed mb-4 line-clamp-2">
                  {service.description || 'Custom service offering tailored for your brand.'}
                </p>
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <span className="text-[#e8b339] text-[10px] font-bold tracking-[0.2em]">EXPLORE</span>
                  <div className="w-7 h-7 rounded-full bg-[#e8b339]/10 group-hover:bg-[#e8b339] flex items-center justify-center transition-all duration-300">
                    <FaArrowRight className="text-[#e8b339] group-hover:text-white text-[10px] group-hover:translate-x-0.5 transition-all" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;