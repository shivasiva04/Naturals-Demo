import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { X, Leaf, Wind, Droplets, ArrowRight, Clock, Zap, ShieldCheck, Star, Sparkles, Minus } from 'lucide-react';
import { Link } from 'react-router-dom';

// VERIFIED HIGH-RES ASSETS
const ritualData = [
  {
    id: "01",
    title: "Organic Essence",
    category: "Facial Care",
    price: "$145",
    image: "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&q=80&w=1200",
    description: "A deep-tissue facial using cold-pressed botanical oils and steam-distilled floral waters to reset your skin's pH balance.",
    stats: { time: "75m", intensity: "Gentle", focus: "Renewal" },
    longDesc: "Our signature facial begins with a personalized skin analysis followed by a double cleanse using organic seed oils. We apply a hand-whisked enzyme mask before finishing with a high-performance botanical serum infused with Alpine stem cells."
  },
  {
    id: "02",
    title: "Verdant Therapy",
    category: "Body Ritual",
    price: "$190",
    image: "https://images.unsplash.com/photo-1519415387722-a1c3bbef716c?auto=format&fit=crop&q=80&w=1200",
    description: "Heated moss-covered stones and forest-scented aromatherapy combine to dissolve muscle tension and chronic stress.",
    stats: { time: "90m", intensity: "Deep", focus: "Release" },
    longDesc: "Drawing inspiration from Shinrin-yoku (forest bathing), this ritual utilizes heated basalt stones and wild-harvested pine needle oil. It is designed to lower cortisol levels and restore the nervous system to a state of rest."
  },
  {
    id: "03",
    title: "Celestial Soak",
    category: "Hydrotherapy",
    price: "$110",
    image: "https://images.unsplash.com/photo-1530177150700-84cd9a3b059b?auto=format&fit=crop&q=80&w=1200",
    description: "Infused with mineral-rich salts and dried wild lavender, this soak detoxifies the lymphatic system and calms the mind.",
    stats: { time: "45m", intensity: "Passive", focus: "Detox" },
    longDesc: "A private hydrotherapy experience in our copper soaking tubs. The water is enriched with magnesium-rich salts and organic lavender harvested from our own gardens, designed to induce deep REM sleep patterns."
  },
  {
    id: "04",
    title: "Aura Cleansing",
    category: "Energy Work",
    price: "$130",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=1200",
    description: "A non-touch therapy utilizing sage smudging and crystal alignment to clear stagnant energy from your personal space.",
    stats: { time: "60m", intensity: "Subtle", focus: "Spirit" },
    longDesc: "We balance your energetic field through a sequence of sound healing (Tibetan bowls) and crystal placement. This ritual is perfect for those seeking mental clarity and a sense of profound spiritual groundedness."
  }
];

// 1. ADVANCED MODAL POP-UP
const ServiceModal = ({ ritual, onClose }) => {
  if (!ritual) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0, transition: { delay: 0.4 } }}
      className="fixed inset-0 z-[1000] flex items-center justify-center p-0 md:p-12 bg-[#2a332a]/80 backdrop-blur-xl"
      onClick={onClose}
    >
      <motion.div 
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="bg-[#fcfaf7] w-full max-w-6xl h-full md:h-auto md:max-h-[90vh] overflow-hidden md:rounded-[3rem] shadow-2xl flex flex-col md:flex-row relative"
        onClick={e => e.stopPropagation()}
      >
        <div className="w-full md:w-1/2 h-80 md:h-auto relative overflow-hidden group">
          <motion.img 
            initial={{ scale: 1.4 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src={ritual.image} 
            className="w-full h-full object-cover" 
            alt={ritual.title} 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2a332a]/40 to-transparent" />
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
            className="absolute bottom-10 left-10 text-white"
          >
            <p className="text-[10px] uppercase tracking-[0.5em] mb-2">Signature Series</p>
            <p className="font-serif italic text-3xl">Volume {ritual.id}</p>
          </motion.div>
        </div>

        <div className="w-full md:w-1/2 p-8 md:p-20 overflow-y-auto flex flex-col">
          <button onClick={onClose} className="self-end mb-8 p-3 hover:bg-[#2a332a]/5 rounded-full transition-colors group">
            <X size={20} className="text-[#2a332a] group-hover:rotate-90 transition-transform" />
          </button>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
            <div className="flex items-center gap-3 mb-4">
               <span className="text-[#8ba889] text-[10px] font-bold uppercase tracking-widest">{ritual.category}</span>
               <Minus size={12} className="text-[#8ba889]"/>
               <span className="text-[#8ba889] text-[10px] font-bold uppercase tracking-widest">{ritual.stats.time}</span>
            </div>
            
            <h2 className="text-5xl md:text-7xl font-serif text-[#2a332a] mb-8 leading-none">{ritual.title}</h2>
            
            <div className="grid grid-cols-2 gap-8 mb-12">
                <div className="border-l border-[#8ba889] pl-4">
                    <p className="text-[9px] uppercase text-gray-400 mb-1">Intensity</p>
                    <p className="text-sm font-bold text-[#2a332a]">{ritual.stats.intensity}</p>
                </div>
                <div className="border-l border-[#8ba889] pl-4">
                    <p className="text-[9px] uppercase text-gray-400 mb-1">Core Focus</p>
                    <p className="text-sm font-bold text-[#2a332a]">{ritual.stats.focus}</p>
                </div>
            </div>

            <p className="text-[#5c635c] leading-relaxed mb-12 font-light text-lg">{ritual.longDesc}</p>

            <div className="mt-auto flex items-center justify-between">
                <span className="text-3xl font-serif italic text-[#2a332a]">{ritual.price}</span>
                <button className="px-10 py-5 bg-[#2a332a] text-[#fcfaf7] text-[10px] uppercase tracking-widest font-bold hover:bg-[#8ba889] transition-all rounded-full">
                    Confirm Selection
                </button>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// 2. ADVANCED RITUAL PROCESS SECTION
const RitualProcess = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const steps = [
    { icon: Leaf, title: "Consultation", desc: "A deep dive into your skin's current state and your emotional goals for the ritual." },
    { icon: Droplets, title: "Immersion", desc: "The core experience where we use temperature, sound, and scent to bypass the mind." },
    { icon: Wind, title: "Integration", desc: "A slow awakening with botanical tea and breathwork to carry the peace back home." }
  ];

  return (
    <section ref={containerRef} className="py-40 bg-[#2a332a] text-[#fcfaf7] relative overflow-hidden">
      {/* Background Decorative Element */}
      <motion.div 
        style={{ rotate: useTransform(scrollYProgress, [0, 1], [0, 90]) }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] aspect-square border border-white/5 rounded-full pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="text-center mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-6xl md:text-8xl font-serif mb-6">The Path to <span className="italic font-light text-[#8ba889]">Purity.</span></h2>
            <div className="flex items-center justify-center gap-4">
              <span className="h-[1px] w-12 bg-[#8ba889]"></span>
              <p className="text-[#8ba889] text-[10px] uppercase tracking-[0.5em] font-bold">A Three-Phase Methodology</p>
              <span className="h-[1px] w-12 bg-[#8ba889]"></span>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
          {steps.map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
              className="relative group text-center"
            >
              {/* Connector Line (Desktop Only) */}
              {i < 2 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-[1px] bg-gradient-to-r from-white/20 to-transparent z-0" />
              )}
              
              <div className="w-24 h-24 mx-auto rounded-full border border-white/10 flex items-center justify-center mb-10 bg-[#2a332a] relative z-10 group-hover:border-[#8ba889] group-hover:scale-110 transition-all duration-500 shadow-xl shadow-black/20">
                <step.icon size={36} className="text-[#8ba889] group-hover:text-white transition-colors" />
                <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-[#8ba889] text-[#2a332a] text-[10px] font-bold flex items-center justify-center border-4 border-[#2a332a]">0{i+1}</span>
              </div>
              
              <h3 className="text-3xl font-serif mb-6 italic group-hover:text-[#8ba889] transition-colors">{step.title}</h3>
              <p className="text-white/40 text-sm font-light leading-relaxed max-w-xs mx-auto group-hover:text-white/70 transition-colors">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// 3. FEEDBACK SECTION
const FeedbackSection = () => (
  <section className="py-32 bg-white px-8">
    <div className="max-w-5xl mx-auto border-[1px] border-[#2a332a]/5 p-12 md:p-24 rounded-[3rem] text-center shadow-sm">
      <div className="flex justify-center gap-1 text-[#8ba889] mb-8">
        {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
      </div>
      <h3 className="text-3xl md:text-5xl font-serif text-[#2a332a] mb-12 italic leading-relaxed">
        "The Atmosphere alone cured my headache. By the time the Verdant Therapy was over, I felt like a version of myself I hadn't seen in years."
      </h3>
      <div className="flex flex-col items-center">
        <div className="w-16 h-[1px] bg-[#8ba889] mb-4"></div>
        <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-[#2a332a]">Elena Kostas</p>
        <p className="text-[9px] text-[#8ba889] uppercase tracking-widest mt-1">London, UK</p>
      </div>
    </div>
  </section>
);

// MAIN TREATMENTS PAGE
const Treatments = () => {
  const [selectedRitual, setSelectedRitual] = useState(null);

  return (
    <main className="bg-[#fcfaf7] selection:bg-[#8ba889] selection:text-white antialiased">
      {/* Hero Section with Perfect Centering */}
      <section className="h-[95vh] flex flex-col items-center justify-center text-center px-8 relative overflow-hidden">
        {/* Background "Bloom" Text - Fully Centered */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <motion.h1 
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 0.04, scale: 1 }}
              transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-[20vw] font-serif uppercase leading-none text-center w-full"
          >
            Bloom
          </motion.h1>
        </div>

        {/* Signature Rituals Content */}
        <motion.div 
            initial={{ opacity: 0, scale: 0.8, y: 30 }} 
            animate={{ opacity: 1, scale: 1, y: 0 }} 
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10"
        >
          <h2 className="text-[#8ba889] text-[10px] uppercase tracking-[0.8em] font-bold mb-8">Sanctuary of Senses</h2>
          <h1 className="text-7xl md:text-[11vw] font-serif text-[#2a332a] leading-[0.9] mb-10">
            Signature <br/>
            <motion.span 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              transition={{ delay: 0.6, duration: 1.2 }}
              className="italic font-light text-[#8ba889]"
            >
              Rituals.
            </motion.span>
          </h1>
          <p className="text-[#5c635c] max-w-lg mx-auto font-light text-lg italic leading-relaxed">
            Experience the junction where botanical wisdom meets <br className="hidden md:block" /> high-performance science.
          </p>
        </motion.div>
      </section>

      {/* Grid of Ritual Cards */}
      <section className="px-6 md:px-20 pb-40">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-32 max-w-[1600px] mx-auto">
          {ritualData.map((ritual) => (
            <motion.div 
              key={ritual.id} 
              whileHover={{ y: -15 }}
              onClick={() => setSelectedRitual(ritual)}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-tl-[10rem] rounded-br-[10rem] mb-10 border border-[#2a332a]/5 shadow-sm">
                <img src={ritual.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[2s] group-hover:scale-110" alt={ritual.title} />
                <div className="absolute inset-0 bg-[#2a332a]/15 group-hover:bg-transparent transition-colors duration-700" />
                <div className="absolute bottom-12 right-12 w-20 h-20 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-2xl transform translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 border border-[#8ba889]/20">
                  <ArrowRight size={32} className="text-[#2a332a]"/>
                </div>
              </div>
              <div className="flex justify-between items-end px-4">
                <div>
                  <span className="text-[#8ba889] text-[10px] uppercase tracking-[0.4em] font-bold block mb-3">{ritual.category}</span>
                  <h3 className="text-4xl md:text-5xl font-serif text-[#2a332a] group-hover:italic transition-all duration-500">{ritual.title}</h3>
                </div>
                <span className="text-3xl font-serif italic text-[#8ba889]">{ritual.price}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <RitualProcess />
      <FeedbackSection />

      {/* Footer CTA */}
      <section className="py-40 bg-white text-center px-8 relative overflow-hidden">
        <Sparkles className="absolute top-10 right-10 text-[#8ba889]/10" size={200} />
        <div className="relative z-10">
          <div className="flex items-center justify-center gap-4 mb-8">
            <ShieldCheck className="text-[#8ba889]" size={20} />
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#2a332a]">Dermatologist Verified Products</span>
          </div>
          <h2 className="text-6xl font-serif text-[#2a332a] mb-12 italic">Step into your <span className="text-[#8ba889]">Sanctuary.</span></h2>
          <Link to="/booking" className="inline-flex px-12 py-6 bg-[#2a332a] text-[#fcfaf7] text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-[#8ba889] transition-all rounded-full shadow-2xl">
             Reserve Your Time
          </Link>
        </div>
      </section>

      <AnimatePresence>
        {selectedRitual && (
          <ServiceModal 
            ritual={selectedRitual} 
            onClose={() => setSelectedRitual(null)} 
          />
        )}
      </AnimatePresence>
    </main>
  );
};

export default Treatments;