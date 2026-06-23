import { useState, useEffect, useRef } from 'react';
import { FaMapMarkerAlt, FaPaperPlane, FaExternalLinkAlt, FaSearch, FaTimes, FaChevronDown, FaCheck } from 'react-icons/fa';
import { HiSparkles } from 'react-icons/hi';
import { toast } from 'react-toastify';
import { inquiryAPI, publicAPI } from '../services/api';
import { servicesData } from '../data/servicesData';

const Contact = () => {
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    phone: '', 
    service: [],  // ✅ Array for multi-select
    message: '' 
  });
  const [submitting, setSubmitting] = useState(false);
  const [customServices, setCustomServices] = useState([]);
  
  // ✅ Dropdown states
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef(null);

  // ✅ Business details
  const businessAddress = "The Brand Lab, Office No. 421, 4th Floor, Magneto Mall, Raipur, Chhattisgarh 492001";
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent('Magneto The Mall, Raipur, Chhattisgarh 492001')}&t=&z=17&ie=UTF8&iwloc=&output=embed`;
  const openMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Magneto The Mall, Raipur, Chhattisgarh 492001')}`;

  // ✅ Build services + products from servicesData
  const buildServiceGroups = () => {
    const groups = [];
    Object.entries(servicesData).forEach(([key, service]) => {
      const serviceTitle = `${service.title} ${service.titleAccent || ''}`.trim();
      const products = service.subServices?.map(sub => sub.title) || [];
      groups.push({
        groupName: serviceTitle,
        services: [serviceTitle, ...products],
      });
    });
    return groups;
  };

  const serviceGroups = buildServiceGroups();
  
  // ✅ Add custom services as separate group
  const allGroups = [
    ...serviceGroups,
    ...(customServices.length > 0 
      ? [{ groupName: 'Other Services', services: customServices, isCustom: true }] 
      : []
    ),
  ];

  // ✅ Filter groups based on search term
  const filteredGroups = allGroups
    .map(group => {
      // Search match in group name (parent service)
      const groupMatches = group.groupName.toLowerCase().includes(searchTerm.toLowerCase());
      
      if (groupMatches) {
        // If parent matches → show ALL its products
        return group;
      } else {
        // Else filter only matching products
        const filtered = group.services.filter(s =>
          s.toLowerCase().includes(searchTerm.toLowerCase())
        );
        return filtered.length > 0 ? { ...group, services: filtered } : null;
      }
    })
    .filter(Boolean);

  const totalCount = allGroups.reduce((acc, g) => acc + g.services.length, 0);
  const filteredCount = filteredGroups.reduce((acc, g) => acc + g.services.length, 0);

  // ✅ Fetch custom services
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await publicAPI.getServices();
        if (res.data && Array.isArray(res.data)) {
          const existingTitles = serviceGroups
            .flatMap(g => g.services)
            .map(s => s.trim().toLowerCase());
          const custom = res.data
            .filter(s => 
              (s.is_active === true || s.is_active === undefined) &&
              s.title &&
              !existingTitles.includes(s.title.trim().toLowerCase())
            )
            .map(s => s.title);
          setCustomServices(custom);
        }
      } catch (err) {
        console.log('Using static services only');
      }
    };
    fetchServices();
  }, []);

  // ✅ Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
        setSearchTerm('');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // ✅ Toggle service selection
  const toggleService = (service) => {
    setFormData(prev => {
      const exists = prev.service.includes(service);
      return {
        ...prev,
        service: exists 
          ? prev.service.filter(s => s !== service)
          : [...prev.service, service],
      };
    });
  };

  // ✅ Remove single chip
  const removeService = (service, e) => {
    e.stopPropagation();
    setFormData(prev => ({
      ...prev,
      service: prev.service.filter(s => s !== service),
    }));
  };

  // ✅ Clear all selections
  const clearAll = (e) => {
    e.stopPropagation();
    setFormData(prev => ({ ...prev, service: [] }));
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // ✅ Validate at least one service selected
    if (formData.service.length === 0) {
      toast.warning('⚠️ Please select at least one service', { position: 'top-right' });
      return;
    }

    setSubmitting(true);
    try {
      // ✅ Convert array to comma-separated string for API
      const payload = {
        ...formData,
        service: formData.service.join(', '),
      };
      
      await inquiryAPI.create(payload);
      toast.success('🎉 Thank you! We will get back to you soon.', {
        position: 'top-right',
        autoClose: 5000,
      });
      setFormData({ name: '', email: '', phone: '', service: [], message: '' });
    } catch (err) {
      toast.error('❌ Failed to submit. Please try again.', {
        position: 'top-right',
        autoClose: 5000,
      });
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-16 px-6 lg:px-16 bg-white overflow-hidden">
      
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#e8b339] rounded-full blur-3xl opacity-5"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#f4c44a] rounded-full blur-3xl opacity-5"></div>

      <div className="relative max-w-full mx-auto">
        
        {/* Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 bg-[#e8b339]/10 border border-[#e8b339]/30 px-3 py-1.5 rounded-full mb-3">
            <HiSparkles className="text-[#e8b339] text-sm" />
            <span className="text-[#e8b339] text-xs font-semibold tracking-widest">LET'S TALK</span>
          </div>
          <h2 className="font-serif-custom text-4xl md:text-5xl lg:text-6xl font-black text-[#0a1d3a] mb-3">
            Get in <span className="text-[#e8b339] italic">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#e8b339] to-[#f4c44a] rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          
          {/* FORM */}
          <form onSubmit={handleSubmit} className="bg-gray-50 border border-gray-200 rounded-2xl p-6 shadow-sm">
            
            <div className="grid md:grid-cols-2 gap-5 mb-5">
              <div>
                <label className="text-gray-700 text-xs font-semibold mb-1.5 block tracking-widest">FULL NAME</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your Name"
                  className="w-full bg-white border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm text-[#0a1d3a] focus:border-[#e8b339] focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="text-gray-700 text-xs font-semibold mb-1.5 block tracking-widest">EMAIL</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your@email.com"
                  className="w-full bg-white border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm text-[#0a1d3a] focus:border-[#e8b339] focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5 mb-5">
              <div>
                <label className="text-gray-700 text-xs font-semibold mb-1.5 block tracking-widest">PHONE NUMBER</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="9876543210"
                  className="w-full bg-white border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm text-[#0a1d3a] focus:border-[#e8b339] focus:outline-none transition-colors"
                />
              </div>
              
              {/* ✅ MULTI-SELECT DROPDOWN with SEARCH */}
              <div ref={dropdownRef} className="relative">
                <label className="text-gray-700 text-xs font-semibold mb-1.5 block tracking-widest">
                  PRODUCT REQUIRED
                  <span className="text-[#e8b339] ml-1 normal-case">
                    ({formData.service.length} selected)
                  </span>
                </label>

                {/* Selected chips display */}
                <div
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="w-full min-h-[42px] bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-[#0a1d3a] focus-within:border-[#e8b339] cursor-pointer flex flex-wrap items-center gap-1.5 hover:border-[#e8b339] transition-colors"
                >
                  {formData.service.length === 0 ? (
                    <span className="text-gray-400">Select services/products...</span>
                  ) : (
                    <>
                      {formData.service.slice(0, 2).map(s => (
                        <span 
                          key={s} 
                          className="inline-flex items-center gap-1 bg-[#e8b339]/20 text-[#0a1d3a] text-xs font-semibold px-2 py-0.5 rounded-full border border-[#e8b339]/40"
                        >
                          {s}
                          <button
                            type="button"
                            onClick={(e) => removeService(s, e)}
                            className="hover:text-red-600 transition-colors"
                          >
                            <FaTimes className="text-[10px]" />
                          </button>
                        </span>
                      ))}
                      {formData.service.length > 2 && (
                        <span className="text-xs text-[#e8b339] font-bold bg-[#e8b339]/10 px-2 py-0.5 rounded-full">
                          +{formData.service.length - 2} more
                        </span>
                      )}
                    </>
                  )}
                  <FaChevronDown 
                    className={`ml-auto text-gray-400 text-xs transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} 
                  />
                </div>

                {/* ✅ DROPDOWN PANEL */}
                {dropdownOpen && (
                  <div className="absolute z-50 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-2xl max-h-80 overflow-hidden flex flex-col">
                    
                    {/* Search input */}
                    <div className="p-2 border-b border-gray-200 bg-gray-50 sticky top-0">
                      <div className="relative">
                        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs" />
                        <input
                          type="text"
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          placeholder="Search services or products..."
                          autoFocus
                          className="w-full pl-8 pr-3 py-2 text-sm border border-gray-300 rounded-md focus:border-[#e8b339] focus:outline-none"
                        />
                      </div>
                      {searchTerm && (
                        <p className="text-[10px] text-gray-500 mt-1.5 px-1">
                          Showing <span className="font-bold text-[#e8b339]">{filteredCount}</span> of {totalCount} options
                        </p>
                      )}
                    </div>

                    {/* Action buttons */}
                    {formData.service.length > 0 && (
                      <div className="px-3 py-1.5 bg-[#e8b339]/5 border-b border-gray-200 flex items-center justify-between">
                        <span className="text-xs text-gray-600">
                          <span className="font-bold text-[#0a1d3a]">{formData.service.length}</span> selected
                        </span>
                        <button
                          type="button"
                          onClick={clearAll}
                          className="text-xs text-red-600 hover:text-red-700 font-semibold hover:underline"
                        >
                          Clear All
                        </button>
                      </div>
                    )}

                    {/* Groups + Options */}
                    <div className="flex-1 overflow-y-auto">
                      {filteredGroups.length === 0 ? (
                        <div className="p-6 text-center text-gray-400 text-sm">
                          <FaSearch className="text-2xl mx-auto mb-2 opacity-30" />
                          No services found for "{searchTerm}"
                        </div>
                      ) : (
                        filteredGroups.map((group, idx) => (
                          <div key={idx}>
                            {/* Group header */}
                            <div className={`px-3 py-1.5 text-[10px] font-bold tracking-widest sticky top-0 ${
                              group.isCustom 
                                ? 'bg-purple-50 text-purple-700' 
                                : 'bg-[#0a1d3a] text-[#e8b339]'
                            }`}>
                              {group.isCustom ? '⭐ ' : '━━ '}{group.groupName.toUpperCase()}{group.isCustom ? '' : ' ━━'}
                            </div>
                            
                            {/* Options */}
                            {group.services.map((service, i) => {
                              const isSelected = formData.service.includes(service);
                              const isParent = i === 0 && !group.isCustom;
                              return (
                                <div
                                  key={`${idx}-${i}`}
                                  onClick={() => toggleService(service)}
                                  className={`px-3 py-2 text-sm cursor-pointer flex items-center gap-2 hover:bg-[#e8b339]/10 transition-colors border-b border-gray-50
                                    ${isSelected ? 'bg-[#e8b339]/15' : ''}
                                    ${isParent ? 'font-semibold' : 'pl-7'}`}
                                >
                                  <div className={`w-4 h-4 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all
                                    ${isSelected 
                                      ? 'bg-[#e8b339] border-[#e8b339]' 
                                      : 'border-gray-300 bg-white'
                                    }`}>
                                    {isSelected && <FaCheck className="text-white text-[8px]" />}
                                  </div>
                                  <span className={`flex-1 ${isSelected ? 'text-[#0a1d3a] font-semibold' : 'text-gray-700'}`}>
                                    {isParent && '📌 '}
                                    {!isParent && !group.isCustom && '↳ '}
                                    {service}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        ))
                      )}
                    </div>

                    {/* Done button */}
                    <div className="p-2 border-t border-gray-200 bg-gray-50">
                      <button
                        type="button"
                        onClick={() => {
                          setDropdownOpen(false);
                          setSearchTerm('');
                        }}
                        className="w-full py-1.5 bg-[#e8b339] hover:bg-[#f4c44a] text-[#0a1d3a] font-bold text-xs rounded-md transition-colors"
                      >
                        Done ({formData.service.length})
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="mb-5">
              <label className="text-gray-700 text-xs font-semibold mb-1.5 block tracking-widest">MESSAGE</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                placeholder="Tell us about your project..."
                className="w-full bg-white border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm text-[#0a1d3a] placeholder-gray-400 focus:border-[#e8b339] focus:outline-none transition-colors resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className={`group w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#e8b339] to-[#f4c44a] hover:from-[#f4c44a] hover:to-[#e8b339] text-[#0a1d3a] font-bold py-3 rounded-lg transition-all duration-300 shadow-lg text-sm
                ${submitting ? 'opacity-60 cursor-not-allowed' : 'hover:scale-[1.02]'}`}
            >
              {submitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-[#0a1d3a] border-t-transparent rounded-full animate-spin"></div>
                  Sending...
                </>
              ) : (
                <>
                  Send Message
                  <FaPaperPlane className="group-hover:translate-x-1 transition-transform text-xs" />
                </>
              )}
            </button>
          </form>

          {/* MAP SECTION */}
          <div className="bg-gray-50 border border-gray-200 rounded-2xl overflow-hidden shadow-sm flex flex-col">
            <div className="p-3.5 border-b border-gray-200 flex items-center justify-between bg-white">
              <h3 className="text-[#0a1d3a] font-bold flex items-center gap-2 text-sm">
                <FaMapMarkerAlt className="text-[#e8b339]" />
                Our Location
              </h3>
              <a 
                href={openMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#e8b339] text-xs flex items-center gap-1 hover:underline font-semibold"
              >
                Open in Maps <FaExternalLinkAlt className="text-[10px]" />
              </a>
            </div>
            <div className="px-4 py-3 bg-[#0a1d3a] text-white">
              <p className="text-xs font-semibold text-[#e8b339] mb-1">📍 VISIT US</p>
              <p className="text-sm leading-relaxed">
                Office No. 421, 4th Floor,<br />
                Magneto Mall, Raipur (C.G), 492001
              </p>
            </div>
            <div className="flex-1 min-h-[280px]">
              <iframe
                src={mapSrc}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '280px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="The Brand Lab - Magneto Mall Raipur"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;