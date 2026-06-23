import { FaCheck } from 'react-icons/fa';

const About = () => {
  // const stats = [
  //   { number: '500+', label: 'PROJECTS' },
  //   { number: '120+', label: 'CLIENTS' },
  //   { number: '50+', label: 'CITIES' },
  // ];

  const features = [
    'End-to-end creative & execution',
    'Pan-India outdoor footprint',
    'In-house production studio',
  ];

  return (
    <section id="about" className="relative py-16 px-6 lg:px-16 bg-white overflow-hidden">
      
      <div className="relative max-w-full mx-auto">
        
        {/* Section Header */}
        <div className="mb-12">
          <h2 className="font-serif-custom text-4xl md:text-5xl lg:text-6xl font-bold text-[#0a1d3a] mb-5 leading-tight">
            About <span className="text-[#e8b339]">The Brand Lab</span>
          </h2>
          <div className="w-20 h-1 bg-[#e8b339] rounded-full"></div>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-14 items-center">
          
          {/* LEFT - Image */}
          <div className="relative">
            <div className="absolute -inset-4 border-2 border-[#e8b339]/40 rounded-3xl"></div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="/images/about.jpg"  
                alt="The Brand Lab Office"
                className="w-full h-[480px] object-cover"
                onError={(e) => {
                  console.error('❌ About image failed to load');
                  console.error('👉 Check: http://localhost:5173/images/about.jpg');
                  e.target.src = 'https://via.placeholder.com/600x480/0a1d3a/e8b339?text=The+Brand+Lab';
                }}
                onLoad={() => console.log('✅ About image loaded')}
              />
            </div>
          </div>

          {/* RIGHT - Content */}
          <div className="space-y-7">
            
            <p className="text-gray-700 text-base lg:text-lg leading-relaxed">
              We are The Brand Lab. We have been providing promotion & all type of branding to clients. 
              Since{' '}
              <span className="text-[#e8b339] font-semibold">2022</span>, Our clients believe us for our non-
              interrupted, efficient & trustworthy services. We design soulful, beautiful creative ads, graphic designs
              that give mileage & response to our clients business. We transform your craziest ideas into perfect designs 
              and printable which work for your brand.
            </p>

            <div className="w-full h-px bg-gradient-to-r from-[#e8b339]/50 via-[#e8b339]/20 to-transparent"></div>

            {/* Stats Grid */}
            {/* <div className="grid grid-cols-3 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="relative">
                  <h3 className="font-serif-custom text-4xl md:text-5xl font-bold text-[#e8b339] mb-2">
                    {stat.number}
                  </h3>
                  <p className="text-gray-600 text-xs font-semibold tracking-[0.3em]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div> */}

            {/* Features List */}
            <div className="space-y-3 pt-3">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
                    <FaCheck className="text-[#e8b339] text-sm" />
                  </div>
                  <p className="text-[#0a1d3a] font-semibold text-base">
                    {feature}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;