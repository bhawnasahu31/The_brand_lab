import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaExternalLinkAlt, FaEye } from 'react-icons/fa';
import { HiSparkles } from 'react-icons/hi';
import { publicAPI } from '../services/api';

const Portfolio = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('All');
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const fallbackImage =
    'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80';

  const formatCategory = (service, serviceDisplay) => {
    if (serviceDisplay) return serviceDisplay;
    if (!service) return 'Other';

    return service
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  useEffect(() => {
    const fetchProjects = async () => {
      setLoading(true);
      try {
        const res = await publicAPI.getProjects();
        if (res.data) {
          setProjects(res.data);
        }
      } catch (err) {
        console.log('Failed to fetch portfolio data');
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const categories = [
    'All',
    ...new Set(projects.map((p) => formatCategory(p.service, p.service_display))),
  ];

  const filtered =
    filter === 'All'
      ? projects
      : projects.filter(
          (p) => formatCategory(p.service, p.service_display) === filter
        );

  return (
    <section id="portfolio" className="relative py-16 px-6 lg:px-16 bg-white overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#e8b339] rounded-full blur-3xl opacity-5"></div>

      <div className="relative max-w-full mx-auto">
        
        {/* Header - LEFT ALIGNED */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 bg-[#e8b339]/10 border border-[#e8b339]/30 px-3 py-1.5 rounded-full mb-3">
            <HiSparkles className="text-[#e8b339] text-sm" />
            <span className="text-[#e8b339] text-xs font-semibold tracking-widest">PORTFOLIO</span>
          </div>
          <h2 className="font-serif-custom text-4xl md:text-5xl lg:text-6xl font-black text-[#0a1d3a] mb-3">
            Our Recent <span className="text-[#e8b339] italic">Work</span>
          </h2>
          <p className="text-gray-600 max-w-xl text-base mb-4">
            Explore our portfolio of successful projects and creative solutions
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-[#e8b339] to-[#f4c44a] rounded-full"></div>
        </div>

        {/* Filter Buttons */}
        {categories.length > 1 && (
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-full font-semibold text-xs transition-all duration-300 ${
                  filter === cat
                    ? 'bg-gradient-to-r from-[#e8b339] to-[#f4c44a] text-[#0a1d3a] shadow-lg scale-105'
                    : 'bg-gray-50 text-gray-700 border border-gray-200 hover:border-[#e8b339] hover:text-[#0a1d3a]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-10 h-10 border-4 border-[#e8b339] border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No portfolio items found.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
            {filtered.map((project, index) => {
              const category = formatCategory(project.service, project.service_display);

              return (
                <div
                  key={project.id || index}
                  className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-gray-100 h-full flex flex-col"
                >
                  {/* Image Container */}
                  <div className="relative h-44 w-full overflow-hidden bg-gray-100 flex items-center justify-center flex-shrink-0">
                    <img
                      src={project.image_url || fallbackImage}
                      alt={project.title}
                      className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-700"
                    />

                    {/* Top Gradient for Category Badge */}
                    <div className="absolute inset-0 bg-gradient-to-b from-[#0a1d3a]/40 to-transparent"></div>

                    {/* Category Badge - Top */}
                    <div className="absolute top-3 left-3">
                      <span className="inline-flex items-center gap-1 bg-white/95 backdrop-blur-sm text-[#0a1d3a] text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full shadow-lg">
                        <span className="w-1.5 h-1.5 bg-[#e8b339] rounded-full"></span>
                        {category}
                      </span>
                    </div>

                    {/* Year Badge - Top Right
                    <div className="absolute top-3 right-3">
                      <span className="bg-[#0a1d3a]/80 backdrop-blur-sm text-[#e8b339] text-[11px] font-bold px-2 py-1 rounded-md">
                        {project.year || '2024'}
                      </span>
                    </div> */}

                    {/* Hover Action Buttons */}
                    <div className="absolute inset-0 bg-[#0a1d3a]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                      <button
                        onClick={() => navigate(`/service/${project.service}`)}
                        className="w-10 h-10 bg-white hover:bg-[#e8b339] text-[#0a1d3a] rounded-full flex items-center justify-center transition-all hover:scale-110 shadow-2xl"
                      >
                        <FaEye className="text-sm" />
                      </button>
                      <button
                        onClick={() => navigate(`/service/${project.service}`)}
                        className="w-10 h-10 bg-[#e8b339] hover:bg-white text-[#0a1d3a] rounded-full flex items-center justify-center transition-all hover:scale-110 shadow-2xl"
                      >
                        <FaExternalLinkAlt className="text-xs" />
                      </button>
                    </div>
                  </div>

                  
                  <div className="p-4 flex flex-col min-h-[90px]">
                    {/* <div className="flex items-center justify-between mb-2">
                      <p className="text-gray-500 text-[10px] tracking-widest uppercase font-semibold">
                        Client · {project.client_name || 'Brand Client'}
                      </p>
                    </div> */}

                    <h3 className="font-serif-custom text-base font-bold text-[#0a1d3a] mb-2 group-hover:text-[#e8b339] transition-colors line-clamp-2 min-h-[48px]">
                      {project.title}
                    </h3>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default Portfolio;