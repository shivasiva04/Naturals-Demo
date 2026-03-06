import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Leaf, Sparkles, MapPin, ArrowUpRight, Instagram, Phone, Calendar, ArrowRight, Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

// 1. ASYMMETRIC HERO
const Hero = () => {
  return (
    <section className="relative min-h-screen bg-[#fcfaf7] flex flex-col lg:flex-row overflow-hidden">
      <div className="w-full lg:w-1/2 p-8 md:p-20 flex flex-col justify-center z-10">
        <motion.div 
          initial={{ opacity: 0, x: -50 }} 
          animate={{ opacity: 1, x: 0 }} 
          transition={{ duration: 1 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-[1px] bg-[#8ba889]"></div>
            <span className="text-[#8ba889] uppercase tracking-[0.3em] text-[10px] font-bold">The Art of Organic Care</span>
          </div>
          <h1 className="text-7xl md:text-9xl font-serif text-[#2a332a] leading-none mb-8">
            Pure <br /> <span className="italic font-light ml-12 md:ml-24 text-[#8ba889]">Bloom.</span>
          </h1>
          <p className="text-[#5c635c] text-lg max-w-md mb-10 font-light leading-relaxed">
            Experience a sanctuary where botanical science meets holistic wellness. We redefine beauty through nature's lens.
          </p>
          <div className="flex gap-4">
            <button className="group relative px-8 py-4 overflow-hidden border border-[#2a332a] text-[#2a332a]">
              <span className="relative z-10 group-hover:text-white transition-colors duration-500 uppercase text-xs tracking-widest font-bold">Book Treatment</span>
              <div className="absolute inset-0 bg-[#2a332a] translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500"></div>
            </button>
          </div>
        </motion.div>
      </div>

      <div className="w-full lg:w-1/2 relative min-h-[500px] lg:min-h-screen bg-[#ebe7e0]">
        <motion.img 
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5 }}
          src="https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
          className="absolute inset-0 w-full h-full object-cover"
          alt="Natural Skincare"
        />
        <motion.div 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="absolute bottom-12 -left-12 hidden xl:block w-64 h-80 border-[12px] border-white shadow-2xl overflow-hidden"
        >
          <img src="https://images.pexels.com/photos/6621225/pexels-photo-6621225.jpeg?auto=compress&cs=tinysrgb&w=600" className="w-full h-full object-cover" alt="Detail" />
        </motion.div>
      </div>
    </section>
  );
};

// 2. THE FLOATING GALLERY
const FloatingGallery = () => {
  return (
    <section className="py-32 bg-white px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-12 lg:col-span-5 mb-12">
            <h2 className="text-5xl font-serif text-[#2a332a] mb-6">Our Philosophy</h2>
            <p className="text-gray-500 font-light leading-relaxed">
              We curate only the finest organic extracts. No synthetics, no shortcuts. Just the raw power of earth to restore your natural vitality.
            </p>
          </div>
          
          <div className="col-span-12 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <motion.div whileHover={{ y: -20 }} className="pt-20">
              <img src="https://images.pexels.com/photos/3985330/pexels-photo-3985330.jpeg?auto=compress&cs=tinysrgb&w=600" className="rounded-t-full w-full h-[400px] object-cover shadow-lg" alt="Herb" />
              <p className="mt-4 font-serif italic text-center text-[#2a332a]">Botanical Extracts</p>
            </motion.div>
            <motion.div whileHover={{ y: -20 }}>
              <img src="https://images.pexels.com/photos/3865676/pexels-photo-3865676.jpeg?auto=compress&cs=tinysrgb&w=600" className="rounded-full w-full aspect-square object-cover shadow-lg" alt="Treatment" />
              <p className="mt-4 font-serif italic text-center text-[#2a332a]">Gentle Care</p>
            </motion.div>
            <motion.div whileHover={{ y: -20 }} className="pt-40">
              <img src="https://images.pexels.com/photos/4041391/pexels-photo-4041391.jpeg?auto=compress&cs=tinysrgb&w=600" className="rounded-t-full w-full h-[400px] object-cover shadow-lg" alt="Oil" />
              <p className="mt-4 font-serif italic text-center text-[#2a332a]">Essential Oils</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

// 3. ADVANCED SERVICES SECTION
const Services = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const rituals = [
    { 
      title: "Deep Sea Facial", 
      price: "$120", 
      desc: "Mineral-rich hydration for tired skin.",
      image: "https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    { 
      title: "Lava Stone Therapy", 
      price: "$150", 
      desc: "Deep muscle relief with heated basalt.",
      image: "https://images.pexels.com/photos/3865676/pexels-photo-3865676.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    { 
      title: "Herbal Detox", 
      price: "$95", 
      desc: "Purifying treatment using mountain herbs.",
      image: "https://images.pexels.com/photos/3985330/pexels-photo-3985330.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    { 
      title: "Bridal Glow", 
      price: "$200", 
      desc: "The ultimate full-body illumination.",
      image: "https://images.pexels.com/photos/4041391/pexels-photo-4041391.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
  ];

  return (
    <section className="py-32 bg-[#2a332a] overflow-hidden relative">
      <div className="px-8 md:px-20 mb-20 flex flex-col md:flex-row justify-between items-end gap-6">
        <div className="max-w-2xl">
          <motion.span 
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            className="text-[#8ba889] uppercase tracking-[0.4em] text-[10px] font-bold block mb-4"
          >
            Luxury Treatments
          </motion.span>
          <h2 className="text-6xl md:text-8xl font-serif text-[#fcfaf7]">The Rituals.</h2>
        </div>
        <p className="text-[#8ba889]/60 font-light italic text-xl">Est. 2026</p>
      </div>

      <div className="border-t border-[#fcfaf7]/10">
        {rituals.map((item, i) => (
          <motion.div 
            key={i}
            onMouseEnter={() => setHoveredIndex(i)}
            onMouseLeave={() => setHoveredIndex(null)}
            className="group relative border-b border-[#fcfaf7]/10 cursor-pointer"
          >
            <div className="px-8 md:px-20 py-12 md:py-20 flex flex-col md:flex-row justify-between items-center relative z-20 transition-colors duration-700 group-hover:text-white">
              
              <div className="flex items-baseline gap-8 w-full md:w-auto">
                <span className="text-[#8ba889] font-mono text-sm">0{i + 1}</span>
                <div>
                  <h3 className="text-4xl md:text-7xl font-serif transition-transform duration-500 group-hover:translate-x-6">
                    {item.title}
                  </h3>
                  <p className="text-[#8ba889] text-sm mt-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-6 transition-all duration-500 delay-75">
                    {item.desc}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-12 mt-8 md:mt-0 w-full md:w-auto justify-between">
                <span className="text-3xl font-light italic text-[#fcfaf7]/80 group-hover:text-[#8ba889] transition-colors">
                  {item.price}
                </span>
                <div className="w-12 h-12 rounded-full border border-[#fcfaf7]/20 flex items-center justify-center group-hover:bg-[#8ba889] group-hover:border-[#8ba889] transition-all duration-500">
                  <ArrowUpRight className="text-[#fcfaf7]" size={20} />
                </div>
              </div>
            </div>

            <AnimatePresence>
              {hoveredIndex === i && (
                <motion.div 
                  initial={{ clipPath: 'inset(100% 0% 0% 0%)', opacity: 0 }}
                  animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 0.3 }}
                  exit={{ clipPath: 'inset(0% 0% 100% 0%)', opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
                  className="absolute inset-0 z-10"
                >
                  <img 
                    src={item.image} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000" 
                    alt={item.title} 
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#2a332a] via-transparent to-[#2a332a]/50" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

// 4. THE INFOGRAPHIC
const Benefits = () => {
  return (
    <section className="py-32 bg-[#fcfaf7]">
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {[
          { icon: Leaf, val: "100%", label: "Organic Sourced" },
          { icon: Sparkles, val: "25k+", label: "Happy Clients" },
          { icon: Calendar, val: "7 Days", label: "Personal Care" },
          { icon: MapPin, val: "Eco", label: "Studio Design" }
        ].map((item, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ y: -10 }}
            className="text-center p-8 rounded-3xl bg-white shadow-sm border border-gray-50"
          >
            <item.icon className="mx-auto mb-6 text-[#8ba889]" size={32} />
            <h4 className="text-3xl font-serif mb-2 text-[#2a332a]">{item.val}</h4>
            <p className="text-xs uppercase tracking-widest text-gray-400 font-bold">{item.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

// 5. NEW: CUSTOMER REVIEWS SECTION (Advanced Animation)
const Testimonials = () => {
  const [index, setIndex] = useState(0);

  const reviews = [
    {
      name: "Isabella V.",
      role: "Regular Member",
      text: "The moment you step inside, the world simply fades away. The Deep Sea Facial wasn't just a treatment; it was a spiritual reset for my skin. Absolutely unparalleled.",
      rating: 5,
      date: "October 2025"
    },
    {
      name: "Marcus Chen",
      role: "First Time Visitor",
      text: "I was skeptical about organic treatments, but the results speak for themselves. My skin has never looked this vibrant. The staff treats you like royalty.",
      rating: 5,
      date: "January 2026"
    },
    {
      name: "Sophia L.",
      role: "Bride to Be",
      text: "Booked the 'Bridal Glow' package and it was the best decision for my wedding prep. The attention to detail and the calming atmosphere are world-class.",
      rating: 5,
      date: "December 2025"
    }
  ];

  const nextReview = () => {
    setIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section className="py-32 bg-[#2a332a] text-[#fcfaf7] overflow-hidden relative">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 p-20 opacity-5 pointer-events-none">
        <Quote size={400} className="text-[#8ba889]" />
      </div>

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          
          {/* Controls & Title */}
          <div className="w-full md:w-1/3">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[#8ba889] uppercase tracking-[0.3em] text-[10px] font-bold">Client Voices</span>
              <div className="w-12 h-[1px] bg-[#8ba889]"></div>
            </div>
            <h2 className="text-5xl md:text-7xl font-serif mb-12">Stories of <br/><span className="text-[#8ba889] italic">Renewal.</span></h2>
            
            <div className="flex gap-4">
              <button 
                onClick={prevReview}
                className="w-14 h-14 rounded-full border border-[#fcfaf7]/20 flex items-center justify-center hover:bg-[#8ba889] hover:border-[#8ba889] hover:text-white transition-all duration-300"
              >
                <ChevronLeft size={24} />
              </button>
              <button 
                onClick={nextReview}
                className="w-14 h-14 rounded-full border border-[#fcfaf7]/20 flex items-center justify-center hover:bg-[#8ba889] hover:border-[#8ba889] hover:text-white transition-all duration-300"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>

          {/* Review Card Slider */}
          <div className="w-full md:w-2/3">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5, ease: "circOut" }}
                className="bg-[#fcfaf7] text-[#2a332a] p-10 md:p-16 rounded-tl-[4rem] rounded-br-[4rem] shadow-2xl relative"
              >
                <div className="flex gap-1 mb-8">
                  {[...Array(reviews[index].rating)].map((_, i) => (
                    <Star key={i} size={16} fill="#8ba889" className="text-[#8ba889]" />
                  ))}
                </div>
                
                <p className="text-2xl md:text-3xl font-serif leading-relaxed mb-10 italic">
                  "{reviews[index].text}"
                </p>

                <div className="flex justify-between items-end border-t border-[#2a332a]/10 pt-8">
                  <div>
                    <h4 className="text-xl font-bold uppercase tracking-widest">{reviews[index].name}</h4>
                    <p className="text-xs text-[#8ba889] font-bold mt-1 uppercase tracking-[0.2em]">{reviews[index].role}</p>
                  </div>
                  <span className="text-[#2a332a]/40 font-mono text-xs">{reviews[index].date}</span>
                </div>
                
                {/* Decorative Badge */}
                <div className="absolute -top-6 -right-6 w-20 h-20 bg-[#8ba889] rounded-full flex items-center justify-center text-[#fcfaf7] shadow-lg">
                  <Quote size={32} />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};

// 6. MODERN FOOTER
const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-24">
          <div>
            <h3 className="text-2xl font-serif mb-6 underline decoration-[#8ba889] underline-offset-8">Location</h3>
            <p className="text-gray-500 font-light leading-relaxed">
              123 Botanical Ave, <br />
              Wellness District, <br />
              London, UK
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-serif mb-6 underline decoration-[#8ba889] underline-offset-8">Connect</h3>
            <div className="space-y-4">
              <a href="#" className="flex items-center gap-2 text-gray-500 hover:text-[#8ba889] transition group">
                <Instagram size={18} className="group-hover:rotate-12 transition-transform"/> Instagram
              </a>
              <a href="#" className="flex items-center gap-2 text-gray-500 hover:text-[#8ba889] transition group">
                <Phone size={18} className="group-hover:rotate-12 transition-transform"/> +44 20 7946 0958
              </a>
            </div>
          </div>
          <div className="bg-[#fcfaf7] p-10 rounded-3xl border border-gray-50">
            <h3 className="text-xl font-serif mb-4">Newsletter</h3>
            <input type="email" placeholder="Email address" className="w-full bg-transparent border-b border-gray-300 py-3 focus:outline-none focus:border-[#8ba889] mb-6 text-sm" />
            <button className="text-[10px] font-bold uppercase tracking-[0.3em] text-white bg-[#2a332a] px-6 py-3 rounded-full hover:bg-[#8ba889] transition-colors w-full">
              Subscribe
            </button>
          </div>
        </div>
        <div className="text-center text-[9px] text-gray-300 tracking-[0.6em] uppercase border-t border-gray-50 pt-12">
          © 2026 Bloom Natural — Where Nature Meets Luxury
        </div>
      </div>
    </footer>
  );
};

// MAIN PAGE ASSEMBLY
const Home = () => {
  return (
    <main className="bg-[#fcfaf7] selection:bg-[#8ba889] selection:text-white antialiased">
      <Hero />
      <FloatingGallery />
      <Services />
      <Benefits />
      <Testimonials />
      <Footer />
    </main>
  );
};

export default Home;