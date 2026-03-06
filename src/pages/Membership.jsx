import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useMotionTemplate, useMotionValue } from 'framer-motion';
import { 
  Check, Star, Crown, Zap, Flower2, Droplets, Sparkles, 
  ArrowRight, ShieldCheck, Gem, Sprout, ChevronDown, Minus, Plus,
  Info, X, CheckCircle2 // Added missing Info icon
} from 'lucide-react';

// UTILITY: NUMBER COUNTER ANIMATION
const AnimatedCounter = ({ value }) => {
  return (
    <motion.span
      key={value}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="inline-block"
    >
      {value.toLocaleString()}
    </motion.span>
  );
};

// 1. SPOTLIGHT CARD (Mouse Tracking Effect)
const PlanCard = ({ plan, isActive, onClick }) => {
  const isElite = plan.id === 'elite';
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div 
      onClick={onClick}
      onMouseMove={handleMouseMove}
      className={`relative p-8 md:p-12 rounded-[3rem] cursor-pointer transition-all duration-500 overflow-hidden group border ${
        isActive 
        ? (isElite ? 'bg-[#2a332a] border-[#2a332a] text-white shadow-2xl scale-[1.02] z-20' : 'bg-white border-[#8ba889] text-[#2a332a] shadow-xl scale-[1.02] z-20')
        : 'bg-[#fcfaf7] border-[#2a332a]/5 text-[#2a332a]/50 hover:bg-white hover:border-[#2a332a]/20 scale-100 z-10'
      }`}
    >
      {/* Spotlight Gradient */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-[3rem] opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              ${isElite ? 'rgba(139, 168, 137, 0.15)' : 'rgba(42, 51, 42, 0.05)'},
              transparent 80%
            )
          `,
        }}
      />

      {/* Dynamic Background Texture */}
      {isActive && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }} 
          animate={{ opacity: 1, scale: 1 }} 
          transition={{ duration: 1 }}
          className="absolute -top-20 -right-20 pointer-events-none opacity-10"
        >
           {isElite ? <Crown size={300} /> : <Sprout size={300} />}
        </motion.div>
      )}

      <div className="relative z-10">
        <div className="flex justify-between items-start mb-6">
           <div className="space-y-2">
             {isElite && isActive && (
               <motion.div 
                 initial={{ width: 0 }} animate={{ width: 'auto' }}
                 className="inline-block overflow-hidden"
               >
                 <span className="px-3 py-1 bg-[#8ba889] text-white text-[9px] font-bold uppercase tracking-widest rounded-full whitespace-nowrap">
                   Signature Tier
                 </span>
               </motion.div>
             )}
             <h3 className="font-serif text-4xl md:text-5xl">{plan.name}</h3>
           </div>
           {isElite ? <Gem size={32} className={isActive ? 'text-[#8ba889]' : 'text-current'}/> : <Flower2 size={32}/>}
        </div>

        <p className="text-xs font-bold uppercase tracking-widest opacity-60 mb-10 h-8">{plan.tagline}</p>
        
        <div className="flex items-baseline gap-2 mb-10 pb-10 border-b border-current border-opacity-10">
           <span className="text-5xl md:text-6xl font-serif">₹{plan.price}</span>
           <span className="text-[10px] opacity-60 uppercase tracking-widest">/ Month</span>
        </div>

        <ul className="space-y-5">
          {plan.features.map((feature, i) => (
            <motion.li 
              key={i} 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-4 text-sm md:text-base font-light"
            >
              <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border ${
                isActive ? 'border-current' : 'border-gray-300'
              }`}>
                <Check size={12} />
              </div>
              {feature}
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
};

// 2. INTERACTIVE SAVINGS CALCULATOR (With Animated Numbers)
const SavingsCalculator = ({ planId }) => {
  const [visits, setVisits] = useState(2);
  const baseCost = 1200; 
  
  const discountRate = planId === 'elite' ? 0.4 : 0.2;
  const monthlyCost = planId === 'elite' ? 5999 : 2999;
  
  const totalServiceValue = visits * baseCost;
  const savings = Math.floor((totalServiceValue * discountRate));

  return (
    <div className="bg-[#2a332a] text-[#fcfaf7] rounded-[3rem] p-10 relative overflow-hidden shadow-2xl">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-br from-[#8ba889]/20 to-transparent pointer-events-none"/>

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl font-serif">Value Forecaster</h3>
          <Info size={18} className="text-[#8ba889]"/>
        </div>

        <div className="mb-12">
          <div className="flex justify-between text-[10px] uppercase tracking-widest font-bold mb-4">
            <span>Visits Per Month</span>
            <span className="text-[#8ba889]">{visits} Sessions</span>
          </div>
          <input 
            type="range" 
            min="1" 
            max="8" 
            value={visits} 
            onChange={(e) => setVisits(parseInt(e.target.value))}
            className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#8ba889]"
          />
          <div className="flex justify-between text-[9px] text-white/40 mt-2 font-mono">
            <span>Casual</span>
            <span>Regular</span>
            <span>Devotee</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="p-6 rounded-3xl bg-white/5 border border-white/5 text-center">
            <p className="text-[9px] uppercase tracking-widest opacity-60 mb-2">Monthly Savings</p>
            <p className="text-3xl font-serif text-[#8ba889]">
              ₹<AnimatedCounter value={savings} />
            </p>
          </div>
          <div className="p-6 rounded-3xl bg-white/5 border border-white/5 text-center">
            <p className="text-[9px] uppercase tracking-widest opacity-60 mb-2">Yearly Value</p>
            <p className="text-3xl font-serif">
              ₹<AnimatedCounter value={savings * 12} />
            </p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#8ba889]/10 border border-[#8ba889]/20 flex items-start gap-3">
          <Sparkles size={16} className="text-[#8ba889] shrink-0 mt-1"/>
          <p className="text-xs font-light leading-relaxed">
            Based on {visits} visits/mo, the <span className="font-serif italic capitalize">{planId === 'elite' ? 'Sanctuary' : 'Bloom'}</span> plan pays for itself in <span className="font-bold text-[#8ba889]">{Math.ceil(monthlyCost / (baseCost * discountRate))} visits</span>.
          </p>
        </div>
      </div>
    </div>
  );
};

// 3. APPLICATION MODAL (New Animation)
const ApplicationModal = ({ isOpen, onClose, plan }) => {
  if (!isOpen) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2a332a]/80 backdrop-blur-md"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }}
        className="bg-[#fcfaf7] w-full max-w-lg rounded-[2.5rem] overflow-hidden shadow-2xl relative"
      >
        <button onClick={onClose} className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 transition">
          <X size={20} className="text-[#2a332a]"/>
        </button>
        
        <div className="p-10 text-center">
          <div className="w-16 h-16 bg-[#8ba889]/10 text-[#8ba889] rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={32}/>
          </div>
          <h3 className="text-3xl font-serif text-[#2a332a] mb-2">Welcome to {plan}</h3>
          <p className="text-gray-500 text-sm mb-8">We are preparing your digital membership card.</p>
          
          <form className="space-y-4 text-left">
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-[#2a332a] ml-4 block mb-2">Full Name</label>
              <input type="text" className="w-full bg-white border border-[#2a332a]/10 rounded-full px-6 py-4 focus:outline-none focus:border-[#8ba889]"/>
            </div>
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-[#2a332a] ml-4 block mb-2">WhatsApp Number</label>
              <input type="tel" className="w-full bg-white border border-[#2a332a]/10 rounded-full px-6 py-4 focus:outline-none focus:border-[#8ba889]"/>
            </div>
            <button className="w-full py-5 bg-[#2a332a] text-white rounded-full font-bold uppercase tracking-[0.2em] text-xs hover:bg-[#8ba889] transition-all mt-4">
              Complete Payment
            </button>
          </form>
        </div>
      </motion.div>
    </motion.div>
  );
};

// 4. MAIN MEMBERSHIP PAGE
const Membership = () => {
  const [activePlan, setActivePlan] = useState('elite');
  const [showModal, setShowModal] = useState(false);

  const plans = {
    essential: {
      id: 'essential',
      name: 'Bloom',
      price: '2,999',
      tagline: 'Establish a Ritual',
      features: ['20% Off All Services', 'Priority Weekday Booking', '1 Complimentary Add-on', 'Rollover Unused Credits']
    },
    elite: {
      id: 'elite',
      name: 'Sanctuary',
      price: '5,999',
      tagline: 'Total Transformation',
      features: ['40% Off All Services', 'Anytime VIP Priority', 'Unlimited Oxygen Bar', 'Dedicated Senior Stylist', 'Guest Pass (1/mo)']
    }
  };

  return (
    <div className="min-h-screen bg-[#fcfaf7] pt-28 pb-20 px-6 md:px-12 selection:bg-[#8ba889] selection:text-white overflow-x-hidden">
      
      {/* 1. CINEMATIC HERO */}
      <div className="max-w-[1600px] mx-auto text-center mb-24 relative">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }} 
          animate={{ opacity: 1, scale: 1 }} 
          transition={{ duration: 1 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-[15vw] font-serif uppercase text-[#2a332a]/5 leading-none select-none pointer-events-none"
        >
          Inner Circle
        </motion.div>
        
        <div className="relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-4 mb-6 bg-white px-6 py-2 rounded-full shadow-sm border border-[#2a332a]/5">
             <Star size={12} className="text-[#8ba889] fill-[#8ba889]"/>
             <span className="text-[#2a332a] text-[10px] font-bold uppercase tracking-[0.3em]">Limited Intake: Feb 2026</span>
          </motion.div>
          
          <h1 className="text-6xl md:text-8xl font-serif text-[#2a332a] mb-8 leading-tight">
            Invest in your <br/><span className="italic text-[#8ba889]">Radiance.</span>
          </h1>
          <p className="text-[#5c635c] max-w-2xl mx-auto font-light text-lg leading-relaxed">
            A membership designed for those who view self-care not as a luxury, but as a fundamental discipline.
          </p>
        </div>
      </div>

      {/* 2. SPLIT LAYOUT */}
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
        
        {/* Left: Interactive Plans */}
        <div className="lg:col-span-7 flex flex-col md:flex-row gap-6">
           <div className="flex-1">
             <PlanCard 
               plan={plans.essential} 
               isActive={activePlan === 'essential'} 
               onClick={() => setActivePlan('essential')} 
             />
           </div>
           <div className="flex-1">
             <PlanCard 
               plan={plans.elite} 
               isActive={activePlan === 'elite'} 
               onClick={() => setActivePlan('elite')} 
             />
           </div>
        </div>

        {/* Right: The "Ledger" (Calculator & Benefits) */}
        <div className="lg:col-span-5 flex flex-col gap-8 sticky top-32">
           {/* Calculator Component */}
           <SavingsCalculator planId={activePlan} />
           
           {/* Guarantee Box */}
           <div className="px-10 py-12 border border-[#2a332a]/10 bg-white rounded-[3rem]">
              <div className="flex items-start gap-6 mb-6">
                 <div className="w-12 h-12 rounded-full bg-[#fcfaf7] flex items-center justify-center text-[#2a332a]">
                    <ShieldCheck size={24}/>
                 </div>
                 <div>
                    <h4 className="text-xl font-serif text-[#2a332a] mb-2">Freedom Guarantee</h4>
                    <p className="text-[#5c635c] text-sm font-light leading-relaxed">
                      Life changes, and so should your membership. Pause, downgrade, or cancel anytime with zero hidden fees.
                    </p>
                 </div>
              </div>
              
              <button 
                onClick={() => setShowModal(true)}
                className="w-full py-5 bg-[#2a332a] text-white rounded-full font-bold uppercase tracking-[0.2em] text-xs hover:bg-[#8ba889] transition-all flex items-center justify-center gap-4 group shadow-xl"
              >
                 Begin Application <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform"/>
              </button>
           </div>
        </div>

      </div>

      {/* 3. ADDITIONAL PERKS TICKER */}
      <div className="mt-32 border-t border-b border-[#2a332a]/5 py-8 overflow-hidden bg-white">
         <div className="flex gap-16 animate-marquee whitespace-nowrap opacity-50">
            {["Birthday Rituals", "Priority Support", "Product Launches", "Workshops", "Members Lounge"].map((item, i) => (
                <div key={i} className="flex items-center gap-4 text-[#2a332a] font-serif text-2xl italic">
                   <Sparkles size={16} className="text-[#8ba889]"/> {item}
                </div>
            ))}
             {["Birthday Rituals", "Priority Support", "Product Launches", "Workshops", "Members Lounge"].map((item, i) => (
                <div key={`dup-${i}`} className="flex items-center gap-4 text-[#2a332a] font-serif text-2xl italic">
                   <Sparkles size={16} className="text-[#8ba889]"/> {item}
                </div>
            ))}
         </div>
      </div>

      {/* MODAL */}
      <AnimatePresence>
        {showModal && (
          <ApplicationModal 
            isOpen={showModal} 
            onClose={() => setShowModal(false)} 
            plan={plans[activePlan].name}
          />
        )}
      </AnimatePresence>

    </div>
  );
};

export default Membership;