// src/pages/ServiceDetail.jsx

import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaArrowLeft, FaArrowRight, FaCogs } from 'react-icons/fa';
import { servicesData } from '../data/servicesData';
import { publicAPI } from '../services/api';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1200&q=80';

const toSlug = (title = '') =>
  title.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+$/, '');

const ServiceDetail = () => {
  const { serviceId } = useParams();

  const staticService = servicesData[serviceId];
  const [customService, setCustomService] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [projectsRes, servicesRes] = await Promise.all([
          publicAPI.getProjects(),
          publicAPI.getServices(),
        ]);

        // Static service ke projects
        if (projectsRes.data && staticService) {
          setProjects(projectsRes.data.filter((p) => p.service === serviceId));
        }

        // Custom service find by slug
        if (servicesRes.data && !staticService) {
          const found = servicesRes.data.find(
            (item) => toSlug(item.title) === serviceId && item.is_active !== false
          );
          setCustomService(found || null);
        }
      } catch (err) {
        console.log('Failed to fetch service detail');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    window.scrollTo(0, 0);
  }, [serviceId, staticService]);

  // Loading
  if (loading && !staticService) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-10 h-10 border-4 border-[#e8b339] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // Not found
  if (!staticService && !customService) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[#0a1d3a] mb-4">Service Not Found</h1>
          <Link to="/" className="text-[#e8b339] hover:underline">← Back to Home</Link>
        </div>
      </div>
    );
  }

  // Build service object
  const service = staticService
    ? staticService
    : {
        label: 'CUSTOM SERVICE',
        title: customService.title,
        titleAccent: '',
        tagline: customService.description || 'Premium custom service for your business needs.',
        description: customService.description || 'We offer tailored solutions designed for your business.',
        mainImage: customService.image_url || FALLBACK_IMAGE,
        subServices: [],
      };

  // ✅ Dashboard projects FIRST, then static subServices
  const allOfferings = staticService
    ? [
        // Dashboard projects FRONT me
        ...projects.map((project) => ({
          title: project.title,
          desc: project.description,
          image: project.image_url || service.mainImage,
          client_name: project.client_name,
          year: project.year,
          isProject: true,
        })),
        // Static subServices baad me
        ...(service.subServices || []),
      ]
    : customService.image_url
    ? [
        {
          title: customService.title,
          desc: customService.description || 'Premium custom service.',
          image: customService.image_url,
          isProject: false,
        },
      ]
    : [];

  return (
    <div className="bg-white min-h-screen">

      {/* Hero Section */}
      <section className="relative pt-24 pb-12 px-6 lg:px-16 bg-gradient-to-br from-[#0a1d3a] to-[#0f2a4f]">
        <div className="absolute top-0 right-0 w-72 h-72 bg-[#e8b339] rounded-full blur-3xl opacity-10"></div>

        <div className="relative max-w-6xl mx-auto">
          {/* <Link to="/" className="inline-flex items-center gap-2 text-[#e8b339] hover:text-[#f4c44a] mb-6 transition-colors text-sm">
            <FaArrowLeft className="text-xs" /> Back to Services
          </Link> */}

          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-[#e8b339] text-xs font-semibold tracking-[0.4em] mb-3">
                {service.label}
              </p>
              <h1 className="font-serif-custom text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-4">
                {service.title}{' '}
                {service.titleAccent && (
                  <span className="text-[#e8b339] italic">{service.titleAccent}</span>
                )}
              </h1>
              <p className="text-lg md:text-xl text-[#f4c44a]/90 font-light italic mb-4 font-serif-custom">
                "{service.tagline}"
              </p>
              <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-6">
                {service.description}
              </p>
              <Link to="/#contact"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#e8b339] to-[#f4c44a] text-[#0a1d3a] font-bold px-6 py-3 rounded-full hover:scale-105 transition-all shadow-2xl text-sm">
                Get a Quote <FaArrowRight className="text-xs" />
              </Link>
            </div>

            <div className="relative">
              <div className="absolute -inset-3 border-2 border-[#e8b339]/40 rounded-2xl"></div>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={service.mainImage || FALLBACK_IMAGE}
                  alt={service.title}
                  className="w-full h-[350px] md:h-[400px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      {allOfferings.length > 0 && (
        <section className="py-16 px-6 lg:px-16 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10">
              <p className="text-[#e8b339] text-xs font-semibold tracking-[0.4em] mb-3">OUR OFFERINGS</p>
              <h2 className="font-serif-custom text-3xl md:text-4xl lg:text-5xl font-bold text-[#0a1d3a] mb-3">
                What We <span className="text-[#e8b339] italic">Offer</span>
              </h2>
              <div className="w-16 h-1 bg-[#e8b339] rounded-full mx-auto"></div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {allOfferings.map((item, index) => (
                <div key={index}
                  className={`group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-500 border
                    ${item.isProject ? 'border-[#e8b339]/40 ring-2 ring-[#e8b339]/20' : 'border-gray-100'}`}>

                  {/* Image */}
                  <div className="relative h-40 overflow-hidden bg-gray-100">
                    {item.image ? (
                      <img src={item.image} alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                        <FaCogs className="text-gray-300 text-3xl" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a1d3a]/60 to-transparent opacity-50 group-hover:opacity-80 transition-opacity"></div>
                    <div className="absolute top-3 left-3 w-8 h-8 bg-gradient-to-br from-[#e8b339] to-[#f4c44a] rounded-full flex items-center justify-center text-[#0a1d3a] font-bold text-xs shadow-lg">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                    {item.isProject && (
                      <div className="absolute top-3 right-3 bg-gradient-to-r from-[#e8b339] to-[#f4c44a] text-[#0a1d3a] text-[10px] font-bold px-2.5 py-1 rounded-full shadow-lg">
                        ✨ NEW
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <h3 className="font-serif-custom text-base font-bold text-[#0a1d3a] mb-2 group-hover:text-[#e8b339] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-xs leading-relaxed line-clamp-3">{item.desc}</p>
                    {item.isProject && (item.client_name || item.year) && (
                      <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                        {item.client_name ? (
                          <span className="text-[10px] text-gray-500">{item.client_name}</span>
                        ) : <span></span>}
                        {item.year && (
                          <span className="text-[10px] font-bold text-[#e8b339]">{item.year}</span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Custom service - no image, no offerings */}
      {!staticService && allOfferings.length === 0 && (
        <section className="py-16 px-6 lg:px-16 bg-gray-50">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-gray-500 text-lg mb-2">More details coming soon for this service.</p>
            <p className="text-gray-400 text-sm">Contact us for more information.</p>
            <Link to="/#contact"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#e8b339] to-[#f4c44a] text-[#0a1d3a] font-bold px-6 py-3 rounded-full hover:scale-105 transition-all shadow-2xl text-sm mt-6">
              Get a Quote <FaArrowRight className="text-xs" />
            </Link>
          </div>
        </section>
      )}
    </div>
  );
};

export default ServiceDetail;