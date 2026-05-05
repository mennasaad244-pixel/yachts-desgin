import React, { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun, ChevronDown, ArrowRight } from 'lucide-react';

const MennaYachtInteriors = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [isDark, setIsDark] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const pages = {
    home: <HomePage isDark={isDark} setCurrentPage={setCurrentPage} />,
    about: <AboutPage isDark={isDark} />,
    services: <ServicesPage isDark={isDark} />,
    portfolio: <PortfolioPage isDark={isDark} />,
    process: <ProcessPage isDark={isDark} />,
    contact: <ContactPage isDark={isDark} setCurrentPage={setCurrentPage} />,
  };

  const bgColor = isDark ? 'bg-slate-950' : 'bg-white';
  const textColor = isDark ? 'text-white' : 'text-slate-950';
  const navBg = isDark 
    ? isScrolled ? 'bg-slate-950/95 backdrop-blur-md border-b border-slate-800/50' : 'bg-transparent'
    : isScrolled ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/30' : 'bg-transparent';

  return (
    <div className={`${bgColor} ${textColor} min-h-screen transition-colors duration-300 overflow-x-hidden`}>
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${navBg}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          {/* Logo */}
          <div 
            onClick={() => { setCurrentPage('home'); setIsMobileMenuOpen(false); }}
            className="cursor-pointer font-serif text-2xl font-light tracking-wider"
          >
            <span className="text-cyan-400 font-semibold">MENNA</span>
            <span className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}> Est. 2026</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 items-center">
            {['home', 'about', 'services', 'portfolio', 'process', 'contact'].map((page) => (
              <button
                key={page}
                onClick={() => { setCurrentPage(page); setIsMobileMenuOpen(false); }}
                className={`text-sm uppercase tracking-widest font-light transition-colors duration-300 ${
                  currentPage === page
                    ? 'text-cyan-400 border-b border-cyan-400'
                    : isDark ? 'text-slate-300 hover:text-cyan-300' : 'text-slate-600 hover:text-cyan-500'
                }`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => setIsDark(!isDark)}
              className={`p-2 rounded-full transition-colors duration-300 ${
                isDark ? 'bg-slate-800 hover:bg-slate-700' : 'bg-slate-200 hover:bg-slate-300'
              }`}
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex gap-4 items-center">
            <button
              onClick={() => setIsDark(!isDark)}
              className={`p-2 rounded-full transition-colors duration-300 ${
                isDark ? 'bg-slate-800 hover:bg-slate-700' : 'bg-slate-200 hover:bg-slate-300'
              }`}
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-lg transition-colors duration-300 ${
                isDark ? 'bg-slate-800 hover:bg-slate-700' : 'bg-slate-200 hover:bg-slate-300'
              }`}
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className={`md:hidden ${isDark ? 'bg-slate-900/95' : 'bg-slate-50/95'} backdrop-blur-md border-b ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-4">
              {['home', 'about', 'services', 'portfolio', 'process', 'contact'].map((page) => (
                <button
                  key={page}
                  onClick={() => { setCurrentPage(page); setIsMobileMenuOpen(false); }}
                  className={`text-left text-sm uppercase tracking-widest font-light transition-colors duration-300 py-2 ${
                    currentPage === page
                      ? 'text-cyan-400'
                      : isDark ? 'text-slate-300 hover:text-cyan-300' : 'text-slate-600 hover:text-cyan-500'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Page Content */}
      <main className="pt-16">
        {pages[currentPage]}
      </main>

      {/* Floating Booking Button */}
      <button
        onClick={() => setCurrentPage('contact')}
        className="fixed bottom-8 right-8 px-6 py-3 bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-semibold rounded-full shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105 z-40 md:flex hidden items-center gap-2"
      >
        Book Now <ArrowRight size={16} />
      </button>
    </div>
  );
};

// ==================== HOME PAGE ====================
const HomePage = ({ isDark, setCurrentPage }) => {
  return (
    <div>
      {/* Hero Section */}
      <section className={`relative h-screen flex items-center justify-center overflow-hidden ${isDark ? 'bg-gradient-to-b from-slate-900 to-slate-950' : 'bg-gradient-to-b from-slate-100 to-white'}`}>
        {/* Background Image */}
        <div 
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1551632786-de41ec16e41a?w=1200&h=900&fit=crop")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className={`absolute inset-0 ${isDark ? 'bg-slate-950/60' : 'bg-white/40'}`}></div>
        </div>

        {/* Ocean Wave Background */}
        <div className="absolute inset-0 opacity-30">
          <svg className="w-full h-full" viewBox="0 0 1200 600" preserveAspectRatio="none">
            <defs>
              <linearGradient id="oceanGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={isDark ? '#06b6d4' : '#0891b2'} stopOpacity="0.2" />
                <stop offset="100%" stopColor={isDark ? '#0e7490' : '#0369a1'} stopOpacity="0.05" />
              </linearGradient>
            </defs>
            <path
              d="M0,300 Q300,250 600,300 T1200,300 L1200,600 L0,600 Z"
              fill="url(#oceanGradient)"
              className="animate-pulse"
            />
            <path
              d="M0,350 Q300,320 600,350 T1200,350 L1200,600 L0,600 Z"
              fill={isDark ? '#06b6d4' : '#0891b2'}
              opacity="0.05"
              className="animate-pulse"
              style={{ animationDelay: '1s' }}
            />
          </svg>
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <div className="mb-6 inline-block">
            <span className="text-cyan-400 text-sm uppercase tracking-[3px] font-light">Welcome to Luxury</span>
          </div>
          
          <h1 className={`font-serif text-6xl md:text-7xl mb-6 font-light tracking-tight ${isDark ? 'text-white' : 'text-slate-950'}`}>
            Designing Experiences Beyond the Horizon
          </h1>

          <p className={`text-lg md:text-xl mb-12 font-light leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            MENNA transforms the most exclusive maritime spaces into bespoke sanctuaries. Where contemporary design meets timeless elegance, crafted for those who demand perfection.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => setCurrentPage('portfolio')}
              className="px-8 py-4 bg-cyan-400 text-slate-950 font-semibold rounded-full hover:bg-cyan-300 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/50"
            >
              View Portfolio
            </button>
            <button 
              onClick={() => setCurrentPage('contact')}
              className={`px-8 py-4 border-2 border-cyan-400 text-cyan-400 font-semibold rounded-full hover:bg-cyan-400/10 transition-all duration-300 ${isDark ? 'hover:border-cyan-300' : 'hover:border-cyan-500'}`}
            >
              Book Consultation
            </button>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
            <ChevronDown className="text-cyan-400" size={24} />
          </div>
        </div>
      </section>

      {/* Featured Projects Preview */}
      <section className={`py-24 px-6 ${isDark ? 'bg-slate-950' : 'bg-slate-50'}`}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-cyan-400 text-sm uppercase tracking-[3px] font-light">Our Work</span>
            <h2 className={`font-serif text-5xl md:text-6xl mt-4 font-light ${isDark ? 'text-white' : 'text-slate-950'}`}>
              Featured Designs by MENNA
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                title: 'Marina Elegance', 
                category: 'Modern', 
                desc: 'Minimalist cabin with integrated smart systems',
                image: 'https://images.unsplash.com/photo-1578663978898-ec309f1655ee?w=600&h=400&fit=crop'
              },
              { 
                title: 'Coastal Sanctuary', 
                category: 'Classic', 
                desc: 'Timeless nautical inspired master suite',
                image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&h=400&fit=crop'
              },
              { 
                title: 'Twilight Lounge', 
                category: 'Experimental', 
                desc: 'Contemporary entertainment deck reimagined',
                image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&h=400&fit=crop'
              },
            ].map((project, idx) => (
              <div
                key={idx}
                className={`group cursor-pointer rounded-lg overflow-hidden transition-all duration-500 ${
                  isDark ? 'bg-slate-900/50 hover:bg-slate-800/50' : 'bg-white hover:bg-slate-100'
                } border ${isDark ? 'border-slate-800 hover:border-cyan-400/50' : 'border-slate-200 hover:border-cyan-400/50'}`}
              >
                <div 
                  className="h-48 rounded-lg mb-6 overflow-hidden group-hover:scale-110 transition-transform duration-500"
                  style={{
                    backgroundImage: `url("${project.image}")`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                ></div>
                <div className="px-6 pb-6">
                  <p className="text-cyan-400 text-xs uppercase tracking-wider font-semibold mb-2">{project.category}</p>
                  <h3 className={`font-serif text-2xl mb-3 font-light ${isDark ? 'text-white' : 'text-slate-950'}`}>
                    {project.title}
                  </h3>
                  <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    {project.desc}
                  </p>
                  <div className="flex items-center text-cyan-400 group-hover:translate-x-2 transition-transform duration-300">
                    <span className="text-sm font-semibold">Explore</span>
                    <ArrowRight size={16} className="ml-2" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className={`py-24 px-6 ${isDark ? 'bg-slate-900' : 'bg-white'}`}>
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-cyan-400 text-sm uppercase tracking-[3px] font-light">Excellence Crafted</span>
          <h2 className={`font-serif text-5xl md:text-6xl mt-4 mb-8 font-light ${isDark ? 'text-white' : 'text-slate-950'}`}>
            MENNA: Luxury That Floats
          </h2>
          <p className={`text-lg leading-relaxed mb-8 font-light ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Established in 2026, MENNA is the visionary partner for yacht owners who refuse compromise. We don't just design interiors—we architect dreams, optimizing every centimeter for luxury, functionality, and the art of living well at sea.
          </p>
          <button 
            onClick={() => setCurrentPage('about')}
            className="text-cyan-400 font-semibold text-sm uppercase tracking-wider hover:text-cyan-300 transition-colors"
          >
            Learn Our Story →
          </button>
        </div>
      </section>
    </div>
  );
};

// ==================== ABOUT PAGE ====================
const AboutPage = ({ isDark }) => {
  return (
    <div className={`${isDark ? 'bg-slate-950' : 'bg-white'} pt-24`}>
      {/* Hero Section */}
      <section className={`py-20 px-6 border-b ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
        <div className="max-w-4xl mx-auto">
          <span className="text-cyan-400 text-sm uppercase tracking-[3px] font-light">Our Story</span>
          <h1 className={`font-serif text-6xl md:text-7xl mt-4 mb-8 font-light ${isDark ? 'text-white' : 'text-slate-950'}`}>
            MENNA: Redefining Maritime Luxury
          </h1>
          <p className={`text-xl leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Founded in 2026, MENNA Yacht Interiors emerged from a singular vision: to elevate luxury yacht design to an art form. Our founding team of award-winning architects and marine designers brings decades of collective expertise to every project, transforming the ocean's most exclusive spaces into sanctuaries of uncompromising elegance.
          </p>
        </div>
      </section>

      {/* Background Image */}
      <section className={`py-24 px-6 ${isDark ? 'bg-slate-900' : 'bg-slate-50'}`}>
        <div className="max-w-6xl mx-auto">
          <div 
            className="rounded-lg overflow-hidden h-96 mb-16"
            style={{
              backgroundImage: 'url("https://images.unsplash.com/photo-1544959309-efb46494c377?w=1200&h=600&fit=crop")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          ></div>
        </div>
      </section>

      {/* Values */}
      <section className={`py-24 px-6 ${isDark ? 'bg-slate-950' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className={`font-serif text-5xl md:text-6xl mb-16 font-light text-center ${isDark ? 'text-white' : 'text-slate-950'}`}>
            Our Philosophy
          </h2>
          
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                title: 'Bespoke Craftsmanship',
                description: 'Every project is a unique masterpiece. MENNA rejects templates, embracing instead the distinctive character of each vessel and owner.',
              },
              {
                title: 'Spatial Mastery',
                description: 'Compact spaces demand genius. We transform constraints into opportunities, maximizing luxury within every available inch.',
              },
              {
                title: 'Material Excellence',
                description: 'We source only the finest materials—sustainable, durable, and stunning. Quality that endures the harshest marine environments.',
              },
            ].map((value, idx) => (
              <div key={idx} className={`${isDark ? 'bg-slate-900/50' : 'bg-slate-50'} p-8 rounded-lg border ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
                <h3 className={`font-serif text-2xl mb-4 font-light ${isDark ? 'text-white' : 'text-slate-950'}`}>
                  {value.title}
                </h3>
                <p className={`font-light leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className={`py-24 px-6 border-t ${isDark ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-slate-50'}`}>
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { number: '50+', label: 'Yacht Projects' },
              { number: '8', label: 'Design Awards' },
              { number: '6', label: 'Countries' },
              { number: '100%', label: 'Client Satisfaction' },
            ].map((stat, idx) => (
              <div key={idx}>
                <div className="font-serif text-5xl md:text-6xl font-light text-cyan-400 mb-2">
                  {stat.number}
                </div>
                <p className={`text-sm uppercase tracking-wider font-light ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className={`py-24 px-6 ${isDark ? 'bg-slate-950' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className={`font-serif text-5xl md:text-6xl mb-16 font-light text-center ${isDark ? 'text-white' : 'text-slate-950'}`}>
            The Visionaries Behind MENNA
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Menna', role: 'Founder & Creative Director', bio: 'Architect and marine designer with a passion for transforming luxury spaces into masterpieces.' },
              { name: 'Marcus Chen', role: 'Design Lead', bio: 'Specializes in spatial optimization and sustainable materials for marine environments.' },
              { name: 'Sophie Leclerc', role: 'Lead Interior Architect', bio: 'Expert in luxury material selection and bespoke furnishings for elite clientele.' },
            ].map((member, idx) => (
              <div
                key={idx}
                className={`text-center p-8 rounded-lg ${isDark ? 'bg-slate-900/50 border border-slate-800' : 'bg-slate-50 border border-slate-200'}`}
              >
                <div 
                  className="w-24 h-24 rounded-full mx-auto mb-6 overflow-hidden"
                  style={{
                    backgroundImage: `url("https://images.unsplash.com/photo-${['1494790108377-be9c29b29330', '1507003211169-0a1dd7228f2d', '1438761681033-6461ffad8d80'][idx]}?w=200&h=200&fit=crop")`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                ></div>
                <h3 className={`font-serif text-xl mb-2 font-light ${isDark ? 'text-white' : 'text-slate-950'}`}>
                  {member.name}
                </h3>
                <p className="text-cyan-400 text-sm uppercase tracking-wider font-semibold mb-3">
                  {member.role}
                </p>
                <p className={`text-sm leading-relaxed font-light ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

// ==================== SERVICES PAGE ====================
const ServicesPage = ({ isDark }) => {
  return (
    <div className={`${isDark ? 'bg-slate-950' : 'bg-white'} pt-24`}>
      <section className={`py-20 px-6 border-b ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
        <div className="max-w-4xl mx-auto">
          <span className="text-cyan-400 text-sm uppercase tracking-[3px] font-light">What We Offer</span>
          <h1 className={`font-serif text-6xl md:text-7xl mt-4 font-light ${isDark ? 'text-white' : 'text-slate-950'}`}>
            MENNA Complete Design Solutions
          </h1>
        </div>
      </section>

      <section className={`py-24 px-6 ${isDark ? 'bg-slate-900' : 'bg-slate-50'}`}>
        <div className="max-w-6xl mx-auto">
          <div className="space-y-12">
            {[
              {
                icon: '🎨',
                title: 'Full Yacht Interior Design',
                description: 'From concept to final execution, MENNA orchestrates every element. Comprehensive design services covering layout optimization, material selection, custom furniture, and installation supervision.',
              },
              {
                icon: '📐',
                title: 'Space Optimization',
                description: 'The art of maximizing luxury in compact environments. Our spatial architects redesign every centimeter, creating multifunctional spaces that feel expansive without sacrificing elegance.',
              },
              {
                icon: '🛋️',
                title: 'Custom Furniture & Materials',
                description: 'Bespoke furnishings crafted by master artisans. We source premium materials from global suppliers, ensuring durability, sustainability, and uncompromising aesthetics.',
              },
              {
                icon: '🎬',
                title: '3D Visualization & Rendering',
                description: 'See your design before it\'s built. Photorealistic 3D renderings and interactive visualizations help you envision the final result with precision and confidence.',
              },
            ].map((service, idx) => (
              <div
                key={idx}
                className={`flex flex-col md:flex-row gap-8 p-12 rounded-lg transition-all duration-300 ${
                  isDark ? 'bg-slate-950/50 border border-slate-800 hover:border-cyan-400/50' : 'bg-white border border-slate-200 hover:border-cyan-400/50'
                }`}
              >
                <div className="text-5xl flex-shrink-0">{service.icon}</div>
                <div>
                  <h3 className={`font-serif text-2xl mb-3 font-light ${isDark ? 'text-white' : 'text-slate-950'}`}>
                    {service.title}
                  </h3>
                  <p className={`leading-relaxed font-light ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose MENNA */}
      <section className={`py-24 px-6 ${isDark ? 'bg-slate-950' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className={`font-serif text-5xl md:text-6xl mb-16 font-light text-center ${isDark ? 'text-white' : 'text-slate-950'}`}>
            Why Choose MENNA
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            {[
              'Personalized approach tailored to your vision',
              'Award-winning design team with global experience',
              'Cutting-edge 3D visualization technology',
              'Sustainable, luxury material sourcing',
              'End-to-end project management & supervision',
              'Lifetime design support and consultations',
            ].map((reason, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="w-6 h-6 rounded-full bg-cyan-400/20 border border-cyan-400 flex-shrink-0 flex items-center justify-center mt-1">
                  <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
                </div>
                <p className={`font-light text-lg ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  {reason}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

// ==================== PORTFOLIO PAGE ====================
const PortfolioPage = ({ isDark }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const projects = [
    { 
      id: 1, 
      title: 'Marina Elegance', 
      category: 'modern', 
      desc: 'Minimalist cabin with integrated smart systems', 
      size: '85ft Superyacht',
      image: 'https://images.unsplash.com/photo-1578663978898-ec309f1655ee?w=600&h=400&fit=crop'
    },
    { 
      id: 2, 
      title: 'Coastal Sanctuary', 
      category: 'classic', 
      desc: 'Timeless nautical inspired master suite', 
      size: '120ft Motor Yacht',
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&h=400&fit=crop'
    },
    { 
      id: 3, 
      title: 'Twilight Lounge', 
      category: 'experimental', 
      desc: 'Contemporary entertainment deck reimagined', 
      size: '95ft Sailing Yacht',
      image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&h=400&fit=crop'
    },
    { 
      id: 4, 
      title: 'Zen Haven', 
      category: 'minimal', 
      desc: 'Spa-inspired relaxation spaces', 
      size: '75ft Superyacht',
      image: 'https://images.unsplash.com/photo-1576321348314-f7084e914230?w=600&h=400&fit=crop'
    },
    { 
      id: 5, 
      title: 'Opulent Dreams', 
      category: 'classic', 
      desc: 'Palatial master cabin with panoramic views', 
      size: '180ft Mega Yacht',
      image: 'https://images.unsplash.com/photo-1551632786-de41ec16e41a?w=600&h=400&fit=crop'
    },
    { 
      id: 6, 
      title: 'Digital Horizon', 
      category: 'modern', 
      desc: 'Smart home integration in luxury environment', 
      size: '110ft Motor Yacht',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop'
    },
  ];

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(p => p.category === selectedCategory);

  return (
    <div className={`${isDark ? 'bg-slate-950' : 'bg-white'} pt-24`}>
      <section className={`py-20 px-6 border-b ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
        <div className="max-w-4xl mx-auto">
          <span className="text-cyan-400 text-sm uppercase tracking-[3px] font-light">Gallery</span>
          <h1 className={`font-serif text-6xl md:text-7xl mt-4 font-light ${isDark ? 'text-white' : 'text-slate-950'}`}>
            MENNA Portfolio
          </h1>
        </div>
      </section>

      {/* Filters */}
      <section className={`py-12 px-6 border-b ${isDark ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-slate-50'}`}>
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap gap-4 justify-center">
            {['all', 'modern', 'classic', 'minimal', 'experimental'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-2 rounded-full uppercase text-xs tracking-wider font-semibold transition-all duration-300 ${
                  selectedCategory === cat
                    ? 'bg-cyan-400 text-slate-950'
                    : isDark 
                      ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className={`py-24 px-6 ${isDark ? 'bg-slate-950' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className={`group cursor-pointer rounded-lg overflow-hidden transition-all duration-300 ${
                  isDark ? 'bg-slate-900 hover:bg-slate-800' : 'bg-slate-50 hover:bg-slate-100'
                } border ${isDark ? 'border-slate-800 hover:border-cyan-400/50' : 'border-slate-200 hover:border-cyan-400/50'}`}
              >
                <div 
                  className="h-64 overflow-hidden group-hover:scale-110 transition-transform duration-500"
                  style={{
                    backgroundImage: `url("${project.image}")`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                ></div>
                <div className="p-6">
                  <p className="text-cyan-400 text-xs uppercase tracking-wider font-semibold mb-2">{project.size}</p>
                  <h3 className={`font-serif text-xl mb-2 font-light ${isDark ? 'text-white' : 'text-slate-950'}`}>
                    {project.title}
                  </h3>
                  <p className={`text-sm font-light leading-relaxed mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    {project.desc}
                  </p>
                  <div className="flex items-center text-cyan-400 group-hover:translate-x-2 transition-transform duration-300">
                    <span className="text-xs font-semibold uppercase tracking-wider">View Details</span>
                    <ArrowRight size={14} className="ml-2" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

// ==================== PROCESS PAGE ====================
const ProcessPage = ({ isDark }) => {
  const steps = [
    {
      number: '01',
      title: 'Consultation',
      description: 'We begin with an in-depth consultation to understand your vision, vessel specifications, lifestyle, and design preferences.',
    },
    {
      number: '02',
      title: 'Concept Design',
      description: 'Our design team creates multiple design concepts, mood boards, and spatial layouts tailored to your yacht and vision.',
    },
    {
      number: '03',
      title: '3D Visualization',
      description: 'We produce photorealistic 3D renderings and interactive walkthroughs, allowing you to experience the design before execution.',
    },
    {
      number: '04',
      title: 'Execution',
      description: 'Expert craftsmen bring the design to life, overseeing material sourcing, custom furniture creation, and precise installation.',
    },
    {
      number: '05',
      title: 'Final Styling',
      description: 'Curated accessories, lighting, and finishing touches complete your sanctuary, perfecting every detail.',
    },
  ];

  return (
    <div className={`${isDark ? 'bg-slate-950' : 'bg-white'} pt-24`}>
      <section className={`py-20 px-6 border-b ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
        <div className="max-w-4xl mx-auto">
          <span className="text-cyan-400 text-sm uppercase tracking-[3px] font-light">Our Method</span>
          <h1 className={`font-serif text-6xl md:text-7xl mt-4 font-light ${isDark ? 'text-white' : 'text-slate-950'}`}>
            MENNA Design Process
          </h1>
        </div>
      </section>

      {/* Timeline */}
      <section className={`py-24 px-6 ${isDark ? 'bg-slate-900' : 'bg-slate-50'}`}>
        <div className="max-w-4xl mx-auto">
          <div className="space-y-12">
            {steps.map((step, idx) => (
              <div key={idx} className="flex gap-8 items-start">
                {/* Timeline Line */}
                <div className="flex flex-col items-center">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center font-serif text-xl font-light ${
                    isDark ? 'bg-slate-950 border-2 border-cyan-400 text-cyan-400' : 'bg-white border-2 border-cyan-400 text-cyan-400'
                  }`}>
                    {step.number}
                  </div>
                  {idx !== steps.length - 1 && (
                    <div className={`w-1 h-20 mt-4 ${isDark ? 'bg-slate-700' : 'bg-slate-300'}`}></div>
                  )}
                </div>

                {/* Content */}
                <div className={`flex-1 pt-2 pb-8 ${isDark ? 'bg-slate-950/50 border border-slate-800 hover:border-cyan-400/30' : 'bg-white border border-slate-200 hover:border-cyan-400/30'} p-8 rounded-lg transition-all duration-300`}>
                  <h3 className={`font-serif text-2xl mb-3 font-light ${isDark ? 'text-white' : 'text-slate-950'}`}>
                    {step.title}
                  </h3>
                  <p className={`font-light leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Duration */}
      <section className={`py-20 px-6 ${isDark ? 'bg-slate-950' : 'bg-white'} border-t ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className={`font-serif text-4xl font-light mb-12 text-center ${isDark ? 'text-white' : 'text-slate-950'}`}>
            Timeline & Investment
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { label: 'Concept Phase', duration: '2-3 weeks' },
              { label: 'Design & Visualization', duration: '4-6 weeks' },
              { label: 'Execution & Installation', duration: '3-6 months' },
            ].map((item, idx) => (
              <div key={idx} className={`text-center p-8 rounded-lg ${isDark ? 'bg-slate-900 border border-slate-800' : 'bg-slate-50 border border-slate-200'}`}>
                <p className={`text-sm uppercase tracking-wider font-semibold text-cyan-400 mb-2`}>
                  {item.label}
                </p>
                <p className={`font-serif text-3xl font-light ${isDark ? 'text-white' : 'text-slate-950'}`}>
                  {item.duration}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

// ==================== CONTACT PAGE ====================
const ContactPage = ({ isDark, setCurrentPage }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    budget: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your interest! Menna will contact you shortly.');
    setFormData({ name: '', email: '', projectType: '', budget: '' });
  };

  return (
    <div className={`${isDark ? 'bg-slate-950' : 'bg-white'} pt-24`}>
      <section className={`py-20 px-6 border-b ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-cyan-400 text-sm uppercase tracking-[3px] font-light">Get In Touch</span>
          <h1 className={`font-serif text-6xl md:text-7xl mt-4 font-light ${isDark ? 'text-white' : 'text-slate-950'}`}>
            Let's Create Together with MENNA
          </h1>
          <p className={`text-lg mt-6 font-light ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Ready to transform your yacht into a luxury sanctuary? We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Background Image */}
      <section className={`py-24 px-6 ${isDark ? 'bg-slate-900' : 'bg-slate-50'}`}>
        <div className="max-w-6xl mx-auto mb-16">
          <div 
            className="rounded-lg overflow-hidden h-96"
            style={{
              backgroundImage: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&h=600&fit=crop',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          ></div>
        </div>

        {/* Contact Content */}
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div>
            <h2 className={`font-serif text-3xl mb-8 font-light ${isDark ? 'text-white' : 'text-slate-950'}`}>
              Contact MENNA
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className={`block text-sm font-semibold uppercase tracking-wider mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-3 rounded-lg font-light transition-all duration-300 ${
                    isDark
                      ? 'bg-slate-950 border border-slate-700 text-white focus:border-cyan-400 outline-none'
                      : 'bg-white border border-slate-300 text-slate-950 focus:border-cyan-400 outline-none'
                  }`}
                  placeholder="Your Name"
                />
              </div>

              <div>
                <label className={`block text-sm font-semibold uppercase tracking-wider mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-3 rounded-lg font-light transition-all duration-300 ${
                    isDark
                      ? 'bg-slate-950 border border-slate-700 text-white focus:border-cyan-400 outline-none'
                      : 'bg-white border border-slate-300 text-slate-950 focus:border-cyan-400 outline-none'
                  }`}
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className={`block text-sm font-semibold uppercase tracking-wider mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  Project Type
                </label>
                <select
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-3 rounded-lg font-light transition-all duration-300 ${
                    isDark
                      ? 'bg-slate-950 border border-slate-700 text-white focus:border-cyan-400 outline-none'
                      : 'bg-white border border-slate-300 text-slate-950 focus:border-cyan-400 outline-none'
                  }`}
                >
                  <option value="">Select Project Type</option>
                  <option value="full-design">Full Interior Design</option>
                  <option value="partial-design">Partial Redesign</option>
                  <option value="consultation">Consultation Only</option>
                  <option value="visualization">3D Visualization</option>
                </select>
              </div>

              <div>
                <label className={`block text-sm font-semibold uppercase tracking-wider mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  Budget Range
                </label>
                <select
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-3 rounded-lg font-light transition-all duration-300 ${
                    isDark
                      ? 'bg-slate-950 border border-slate-700 text-white focus:border-cyan-400 outline-none'
                      : 'bg-white border border-slate-300 text-slate-950 focus:border-cyan-400 outline-none'
                  }`}
                >
                  <option value="">Select Budget Range</option>
                  <option value="100k-250k">$100K - $250K</option>
                  <option value="250k-500k">$250K - $500K</option>
                  <option value="500k-1m">$500K - $1M</option>
                  <option value="1m+">$1M+</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 mt-8"
              >
                Send Inquiry to MENNA
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div>
            <h2 className={`font-serif text-3xl mb-8 font-light ${isDark ? 'text-white' : 'text-slate-950'}`}>
              Connect with MENNA
            </h2>
            
            <div className="space-y-8">
              <div>
                <p className="text-cyan-400 text-sm uppercase tracking-wider font-semibold mb-2">Phone</p>
                <p className={`text-lg font-light ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  +1 (305) 555-MENNA
                </p>
              </div>

              <div>
                <p className="text-cyan-400 text-sm uppercase tracking-wider font-semibold mb-2">Email</p>
                <p className={`text-lg font-light ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  hello@mennainteriors.com
                </p>
              </div>

              <div>
                <p className="text-cyan-400 text-sm uppercase tracking-wider font-semibold mb-2">Address</p>
                <p className={`text-lg font-light ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  Miami, Florida<br />
                  Design Studio & Showroom<br />
                  Est. 2026
                </p>
              </div>

              <div>
                <p className="text-cyan-400 text-sm uppercase tracking-wider font-semibold mb-4">WhatsApp</p>
                <button className="px-6 py-3 bg-green-500 text-white font-semibold rounded-full hover:bg-green-600 transition-all duration-300 flex items-center gap-2">
                  💬 Message MENNA on WhatsApp
                </button>
              </div>

              <div className={`mt-12 pt-8 border-t ${isDark ? 'border-slate-700' : 'border-slate-200'}`}>
                <p className={`font-light mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  Follow MENNA's latest projects and design inspiration
                </p>
                <div className="flex gap-4">
                  {['Instagram', 'LinkedIn', 'Pinterest'].map((platform, idx) => (
                    <button
                      key={idx}
                      className={`px-4 py-2 text-sm font-semibold uppercase tracking-wider rounded-lg transition-colors duration-300 ${
                        isDark
                          ? 'bg-slate-800 hover:bg-slate-700 text-cyan-400'
                          : 'bg-slate-100 hover:bg-slate-200 text-cyan-600'
                      }`}
                    >
                      {platform}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={`py-24 px-6 border-t ${isDark ? 'border-slate-800 bg-slate-950' : 'border-slate-200 bg-white'}`}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className={`font-serif text-5xl md:text-6xl mb-6 font-light ${isDark ? 'text-white' : 'text-slate-950'}`}>
            Ready to Begin Your Journey with MENNA?
          </h2>
          <p className={`text-lg mb-8 font-light ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Schedule a free consultation with MENNA's design team to discuss your vision.
          </p>
          <button className="px-10 py-4 bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-semibold rounded-full hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 inline-flex items-center gap-2">
            Book Consultation <ArrowRight size={18} />
          </button>
        </div>
      </section>
    </div>
  );
};

export default MennaYachtInteriors;