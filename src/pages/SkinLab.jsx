import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Droplets, Moon, Sun, Wind, Sparkles, Microscope, ArrowRight, Fingerprint, RefreshCcw, Info } from 'lucide-react';

// 1. ADVANCED BIO-RHYTHM VISUALIZER
// Visualizes "Skin Cellular Energy" throughout the day based on user inputs
const BioRhythmVisualizer = ({ stress, sleep }) => {
  // Logic: High stress = erratic spikes. Low sleep = low energy dips.
  const hours = Array.from({ length: 12 }, (_, i) => i + 8); // 8 AM to 8 PM

  const getHeight = (h, i) => {
    const base = 50;
    // Sleep affects the baseline energy
    const sleepFactor = (sleep / 10) * 1.5; 
    // Stress creates volatility
    const stressNoise = (Math.sin(i * 3) * stress * 5); 
    
    let height = base * sleepFactor + stressNoise;
    return Math.min(Math.max(height, 10), 100); // Clamp between 10% and 100%
  };

  const getStatus = (h) => {
    if (h < 12) return { label: "Defend", color: "bg-[#2a332a]" }; // Morning: Protect
    if (h >= 12 && h < 16) return { label: "Peak", color: "bg-[#8ba889]" }; // Afternoon: Oily/Peak
    return { label: "Repair", color: "bg-[#C6A688]" }; // Evening: Wind down
  };

  return (
    <div className="w-full mb-10 select-none">
      <div className="flex items-end justify-between h-32 w-full gap-2 px-4 py-4 border-b border-[#2a332a]/10 relative">
        {/* Grid Lines */}
        <div className="absolute inset-0 flex flex-col justify-between opacity-10 pointer-events-none">
            <div className="w-full h-[1px] bg-[#2a332a]"></div>
            <div className="w-full h-[1px] bg-[#2a332a]"></div>
            <div className="w-full h-[1px] bg-[#2a332a]"></div>
        </div>

        {hours.map((h, i) => {
          const height = getHeight(h, i);
          const status = getStatus(h);
          
          return (
            <motion.div 
              key={h}
              initial={{ height: 0 }}
              animate={{ height: `${height}%` }}
              transition={{ type: 'spring', stiffness: 100, damping: 15 }}
              className="flex-1 relative group flex flex-col justify-end items-center"
            >
              <div className={`w-full rounded-t-lg transition-colors duration-500 ${status.color} opacity-80 group-hover:opacity-100 h-full`}></div>
              
              {/* Hover Tooltip */}
              <div className="absolute -top-10 opacity-0 group-hover:opacity-100 transition-opacity bg-[#2a332a] text-white text-[9px] px-2 py-1 rounded">
                {height.toFixed(0)}% Vitality
              </div>
              
              <span className="text-[8px] font-mono text-[#2a332a]/40 mt-2">{h}:00</span>
            </motion.div>
          );
        })}
      </div>
      
      <div className="flex justify-between items-center text-[9px] font-mono text-[#2a332a]/60 mt-4 uppercase tracking-widest px-2">
        <span>Cycle Start: 08:00</span>
        <div className="flex gap-4">
            <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#2a332a]"></div> Defense</span>
            <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#8ba889]"></div> Regeneration</span>
        </div>
      </div>
    </div>
  );
};

// MAIN PAGE: THE SKIN LAB
const SkinLab = () => {
  const [stress, setStress] = useState(4); // 1-10
  const [sleep, setSleep] = useState(7); // Hours
  const [concerns, setConcerns] = useState([]);

  // Algorithm to determine recommendation
  const getRecommendation = () => {
    let base = "Signature Organic Facial";
    let price = 1200;
    
    if (stress > 7) { base = "Calming CBD Infusion"; price += 300; }
    if (sleep < 6) { base = "Radiance Rescue Facial"; price += 400; }
    
    const addonTotal = concerns.reduce((acc, curr) => acc + (curr === 'LED Therapy' ? 500 : 300), 0);
    return { name: base, price: price + addonTotal };
  };

  const recommendation = getRecommendation();

  const toggleConcern = (item) => {
    setConcerns(prev => prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]);
  };

  return (
    <div className="h-screen bg-[#fcfaf7] text-[#2a332a] pt-24 pb-12 flex flex-col lg:flex-row overflow-hidden selection:bg-[#8ba889] selection:text-white">
      
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; height: 20px; width: 20px; border-radius: 50%; background: #2a332a; border: 2px solid #fcfaf7; margin-top: -8px; box-shadow: 0 4px 10px rgba(0,0,0,0.2); }
        input[type=range]::-webkit-slider-runnable-track { width: 100%; height: 4px; background: #e5e7eb; border-radius: 2px; }
      `}</style>

      {/* LEFT PANEL: DIAGNOSTIC TOOLS */}
      <div className="flex-1 overflow-y-auto no-scrollbar relative z-10 px-6 md:px-12 lg:px-20 pb-40 lg:pb-0">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
          
          <div className="mb-12">
            <span className="text-[#8ba889] uppercase tracking-[0.4em] text-[10px] font-bold flex items-center gap-2 mb-4">
               <Microscope size={14} /> The Skin Lab
            </span>
            <h1 className="font-serif text-5xl md:text-7xl mb-6 leading-none">
              Decode Your <br/><span className="italic text-[#8ba889]">Bio-Rhythm.</span>
            </h1>
            <p className="text-[#5c635c] text-sm font-light max-w-md leading-relaxed">
              Our algorithm analyzes your lifestyle inputs to generate a customized clinical treatment plan tailored to your skin's current cellular energy.
            </p>
          </div>

          <div className="space-y-12">
            {/* Input 1: Stress */}
            <div className="bg-white border border-[#2a332a]/5 p-8 rounded-[2rem] shadow-sm">
              <div className="flex justify-between items-end mb-6">
                <div className="flex items-center gap-3">
                    <Activity className="text-[#8ba889]" size={20}/>
                    <span className="text-xs font-bold uppercase tracking-widest">Stress Load</span>
                </div>
                <span className="font-serif text-2xl">{stress}/10</span>
              </div>
              <input 
                type="range" min="1" max="10" step="1" value={stress} 
                onChange={(e) => setStress(Number(e.target.value))}
                className="w-full cursor-pointer"
              />
              <div className="flex justify-between text-[9px] text-gray-400 mt-3 font-mono uppercase">
                <span>Zen</span>
                <span>Burnout</span>
              </div>
            </div>

            {/* Input 2: Sleep */}
            <div className="bg-white border border-[#2a332a]/5 p-8 rounded-[2rem] shadow-sm">
              <div className="flex justify-between items-end mb-6">
                <div className="flex items-center gap-3">
                    <Moon className="text-[#8ba889]" size={20}/>
                    <span className="text-xs font-bold uppercase tracking-widest">Avg. Sleep</span>
                </div>
                <span className="font-serif text-2xl">{sleep} Hrs</span>
              </div>
              <input 
                type="range" min="3" max="10" step="1" value={sleep} 
                onChange={(e) => setSleep(Number(e.target.value))}
                className="w-full cursor-pointer"
              />
              <div className="flex justify-between text-[9px] text-gray-400 mt-3 font-mono uppercase">
                <span>Deprived</span>
                <span>Restored</span>
              </div>
            </div>

            {/* Input 3: Concerns (Toggles) */}
            <div>
                <span className="text-xs font-bold uppercase tracking-widest mb-6 block text-[#5c635c]">Targeted Boosters</span>
                <div className="flex flex-wrap gap-3">
                    {['LED Therapy', 'Collagen Veil', 'Scalp Tension'].map((item) => (
                        <button 
                            key={item}
                            onClick={() => toggleConcern(item)}
                            className={`px-6 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest border transition-all ${
                                concerns.includes(item) 
                                ? 'bg-[#2a332a] text-white border-[#2a332a]' 
                                : 'bg-white text-[#2a332a] border-[#2a332a]/10 hover:border-[#8ba889]'
                            }`}
                        >
                            {item}
                        </button>
                    ))}
                </div>
            </div>

          </div>
        </motion.div>
      </div>

      {/* RIGHT PANEL: THE PRESCRIPTION */}
      <div className="lg:w-[500px] bg-white border-l border-[#2a332a]/5 relative shadow-2xl z-30 flex flex-col">
        
        <div className="flex-1 p-10 overflow-y-auto relative">
            <div className="absolute top-0 right-0 p-10 opacity-5">
                <Fingerprint size={300} />
            </div>

            <div className="relative z-10">
                <div className="mb-12">
                    <h3 className="font-serif text-3xl text-[#2a332a] mb-2">Diagnostic Result</h3>
                    <p className="text-[10px] text-[#8ba889] uppercase tracking-widest font-bold">Generated {new Date().toLocaleTimeString()}</p>
                </div>

                {/* The Visualizer */}
                <div className="bg-[#fcfaf7] p-6 rounded-3xl border border-[#2a332a]/5 mb-10 shadow-inner">
                    <BioRhythmVisualizer stress={stress} sleep={sleep} />
                </div>

                {/* Analysis Text */}
                <div className="space-y-6 mb-12">
                    <div className="flex gap-4 items-start">
                        <div className="p-2 bg-[#fcfaf7] rounded-full text-[#8ba889]"><Info size={16}/></div>
                        <div>
                            <h4 className="text-sm font-bold uppercase tracking-widest text-[#2a332a] mb-1">Cellular Vitality</h4>
                            <p className="text-xs text-[#5c635c] leading-relaxed">
                                {stress > 6 ? "High cortisol levels detected. Skin barrier function may be compromised." : "Balanced cortisol. Optimal state for nutrient absorption."}
                            </p>
                        </div>
                    </div>
                    <div className="flex gap-4 items-start">
                        <div className="p-2 bg-[#fcfaf7] rounded-full text-[#8ba889]"><Droplets size={16}/></div>
                        <div>
                            <h4 className="text-sm font-bold uppercase tracking-widest text-[#2a332a] mb-1">Hydration Index</h4>
                            <p className="text-xs text-[#5c635c] leading-relaxed">
                                {sleep < 6 ? "Nocturnal water loss risk high. Intensive moisture layering required." : "Hydration retention predicted to be stable."}
                            </p>
                        </div>
                    </div>
                </div>

                {/* The Recommendation Card */}
                <div className="bg-[#2a332a] text-[#fcfaf7] p-8 rounded-[2rem] relative overflow-hidden group cursor-pointer">
                    <Sparkles className="absolute -top-4 -right-4 text-[#8ba889]/20 group-hover:rotate-12 transition-transform duration-700" size={120}/>
                    
                    <p className="text-[9px] uppercase tracking-[0.3em] opacity-60 mb-4">Prescribed Ritual</p>
                    <h3 className="text-3xl font-serif mb-2">{recommendation.name}</h3>
                    
                    <div className="my-6 h-[1px] w-full bg-white/10"></div>
                    
                    <ul className="space-y-2 mb-8">
                        {concerns.map(c => (
                            <li key={c} className="flex items-center gap-2 text-xs font-light text-[#8ba889]">
                                <ArrowRight size={10}/> + {c}
                            </li>
                        ))}
                    </ul>

                    <div className="flex justify-between items-end">
                        <span className="text-4xl font-serif">₹{recommendation.price}</span>
                        <div className="w-10 h-10 bg-[#fcfaf7] rounded-full flex items-center justify-center text-[#2a332a]">
                            <ArrowRight size={16}/>
                        </div>
                    </div>
                </div>

            </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-[#2a332a]/5 bg-[#fcfaf7] text-center">
            <button className="flex items-center justify-center gap-2 text-[10px] uppercase tracking-widest font-bold text-[#8ba889] hover:text-[#2a332a] transition-colors">
                <RefreshCcw size={12}/> Reset Analysis
            </button>
        </div>

      </div>
    </div>
  );
};

export default SkinLab;