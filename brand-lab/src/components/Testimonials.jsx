// src/components/Testimonials.jsx

import { useState, useEffect } from 'react';
import { FaStar, FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { publicAPI } from '../services/api';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const FALLBACK = [
  { rating: 5, description: 'The Brand Lab transformed our facade. Their ACP work is genuinely landmark-grade.', name: 'Rohit Sharma', role: 'MD, SKYLINE REALTY' },
  { rating: 5, description: 'Our airport and mall campaigns delivered measurable footfall. Premium work, on time.', name: 'Anjali Mehta', role: 'MARKETING HEAD, AURUM RETAIL' },
  { rating: 5, description: 'From hoardings to a full-city transit launch, they handled it end-to-end.', name: 'Vikram Patel', role: 'FOUNDER, HELIOS GROUP' },
  { rating: 5, description: 'Exceptional service quality and creative solutions that exceeded expectations.', name: 'Priya Singh', role: 'CEO, GLOW VENTURES' },
  { rating: 5, description: 'Professional team that understands brand essence perfectly.', name: 'Neha Reddy', role: 'BRAND MANAGER, NOVA TECH' },
];

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState(FALLBACK);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await publicAPI.getTestimonials();
        if (res.data && res.data.length > 0) setTestimonials(res.data);
      } catch {
        console.log('Using fallback testimonials');
      }
    };
    fetch();
  }, []);

  return (
    <section id="testimonials" className="relative py-16 px-6 lg:px-16 bg-gray-50 overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#e8b339] rounded-full blur-3xl opacity-5"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#f4c44a] rounded-full blur-3xl opacity-5"></div>

      <div className="relative max-w-7xl mx-auto">
        <div className="mb-10">
          <p className="text-[#e8b339] text-sm font-semibold tracking-[0.4em] mb-3">KIND WORDS</p>
          <h2 className="font-serif-custom text-4xl md:text-5xl lg:text-6xl font-bold text-[#0a1d3a] mb-3 leading-tight">
            Client <span className="text-[#e8b339] italic">Testimonials</span>
          </h2>
          <p className="text-gray-600 max-w-2xl text-base mb-4">What our clients say about us</p>
          <div className="w-20 h-1 bg-[#e8b339] rounded-full"></div>
        </div>

        <div className="relative px-4 md:px-12">
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={24} slidesPerView={1}
            loop={testimonials.length > 3}
            autoplay={{ delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true }}
            pagination={{ clickable: true, el: '.swiper-pagination-custom', bulletClass: 'swiper-bullet', bulletActiveClass: 'swiper-bullet-active' }}
            navigation={{ prevEl: '.swiper-button-prev-custom', nextEl: '.swiper-button-next-custom' }}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2, spaceBetween: 24 },
              1024: { slidesPerView: 3, spaceBetween: 24 },
            }}
            className="!pb-14"
          >
            {testimonials.map((t, i) => (
              <SwiperSlide key={t.id || i} className="h-auto">
                <div className="group relative bg-white border border-gray-200 rounded-2xl p-6 hover:border-[#e8b339] hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 h-full">
                  <div className="absolute top-5 right-5 text-[#e8b339]/10 group-hover:text-[#e8b339]/20 transition-colors">
                    <FaQuoteLeft className="text-4xl" />
                  </div>

                  <div className="flex gap-1 mb-4 relative z-10">
                    {[...Array(5)].map((_, j) => (
                      <FaStar key={j} className={`text-base ${j < t.rating ? 'text-[#e8b339]' : 'text-gray-200'}`} />
                    ))}
                  </div>

                  <p className="text-gray-700 text-sm italic mb-6 leading-relaxed font-serif-custom relative z-10">"{t.description}"</p>
                  <div className="w-full h-px bg-gradient-to-r from-[#e8b339]/50 via-[#e8b339]/20 to-transparent mb-4"></div>

                  <div className="flex items-center gap-3">
                    {t.image_url ? (
                      <img src={t.image_url} alt={t.name} className="w-11 h-11 rounded-full object-cover border-2 border-[#e8b339]/20" />
                    ) : (
                      <div className="w-11 h-11 bg-gradient-to-br from-[#e8b339] to-[#f4c44a] rounded-full flex items-center justify-center text-[#0a1d3a] font-bold text-base flex-shrink-0">
                        {t.name.charAt(0)}
                      </div>
                    )}
                    <div>
                      <h4 className="text-[#0a1d3a] font-bold text-sm mb-0.5">{t.name}</h4>
                      <p className="text-[#e8b339] text-[10px] font-semibold tracking-[0.2em]">{t.role}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <button className="swiper-button-prev-custom absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 bg-white hover:bg-gradient-to-br hover:from-[#e8b339] hover:to-[#f4c44a] border border-gray-200 hover:border-transparent rounded-full flex items-center justify-center text-[#0a1d3a] shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110">
            <FaChevronLeft className="text-sm" />
          </button>
          <button className="swiper-button-next-custom absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 bg-white hover:bg-gradient-to-br hover:from-[#e8b339] hover:to-[#f4c44a] border border-gray-200 hover:border-transparent rounded-full flex items-center justify-center text-[#0a1d3a] shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110">
            <FaChevronRight className="text-sm" />
          </button>
          <div className="swiper-pagination-custom flex justify-center gap-2 mt-6"></div>
        </div>
      </div>

      <style jsx>{`
        .swiper-bullet { width: 24px; height: 4px; background-color: #d1d5db; border-radius: 9999px; cursor: pointer; transition: all 0.3s ease; display: inline-block; }
        .swiper-bullet-active { width: 40px; background: linear-gradient(to right, #e8b339, #f4c44a); }
        .swiper-bullet:hover { background-color: #e8b339; opacity: 0.6; }
      `}</style>
    </section>
  );
};

export default Testimonials;