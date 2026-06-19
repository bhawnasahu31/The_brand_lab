import { useState } from 'react';
import { FaMapMarkerAlt, FaPaperPlane, FaExternalLinkAlt } from 'react-icons/fa';
import { HiSparkles } from 'react-icons/hi';
import { toast } from 'react-toastify';
import { inquiryAPI } from '../services/api';

const Contact = () => {
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    phone: '', 
    service: 'ACP Elevation', 
    message: '' 
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await inquiryAPI.create(formData);
      toast.success('🎉 Thank you! We will get back to you soon.', {
        position: 'top-right',
        autoClose: 5000,
      });
      setFormData({ name: '', email: '', phone: '', service: 'ACP Elevation', message: '' });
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

  const services = [
    'ACP Elevation',
    'Outdoor Advertising',
    'Transit Media',
    'Signage Work',
    'Printing Solutions',
    'Newspaper Advertising',
    'Radio Ads',
    'Electronic Media',
    'Airport Branding',
    'Mall Branding',
    'Event Management',
    'Digital Marketing',
    'Other Customize Work',
  ];

  const mapSrc = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d29756.71!2d81.6296!3d21.2514!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDE1JzA1LjAiTiA4McKwMzcnNDYuNCJF!5e0!3m2!1sen!2sin!4v1700000000000";

  return (
    <section id="contact" className="relative py-16 px-6 lg:px-16 bg-white overflow-hidden">
      
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#e8b339] rounded-full blur-3xl opacity-5"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#f4c44a] rounded-full blur-3xl opacity-5"></div>

      <div className="relative max-w-7xl mx-auto">
        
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

        {/* Form + Map */}
        <div className="grid lg:grid-cols-2 gap-6">
          
          {/* Form */}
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

              <div>
                <label className="text-gray-700 text-xs font-semibold mb-1.5 block tracking-widest">SERVICE REQUIRED</label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full bg-white border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm text-[#0a1d3a] focus:border-[#e8b339] focus:outline-none transition-colors cursor-pointer"
                >
                  {services.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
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

          {/* Map */}
          <div className="bg-gray-50 border border-gray-200 rounded-2xl overflow-hidden shadow-sm flex flex-col">
            <div className="p-3.5 border-b border-gray-200 flex items-center justify-between bg-white">
              <h3 className="text-[#0a1d3a] font-bold flex items-center gap-2 text-sm">
                <FaMapMarkerAlt className="text-[#e8b339]" />
                Our Location
              </h3>
              <a 
                href="https://www.google.com/maps/place/Raipur,+Chhattisgarh"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#e8b339] text-xs flex items-center gap-1 hover:underline font-semibold"
              >
                Open in Maps <FaExternalLinkAlt className="text-[10px]" />
              </a>
            </div>
            <div className="flex-1 min-h-[350px]">
              <iframe
                src={mapSrc}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '350px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="The Brand Lab Location"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;