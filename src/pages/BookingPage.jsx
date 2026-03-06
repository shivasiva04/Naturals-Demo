import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Clock, Check, ArrowRight, Loader2, Sparkles, 
  MapPin, Calendar, User, ShieldCheck, Info, 
  Wind, Coffee, Star, ChevronRight, Sun, Moon
} from 'lucide-react';

// STYLIST DATA
const stylists = {
  Elena: { specialty: "Botanical Color", rating: 4.9, avatar: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150" },
  Marcus: { specialty: "Precision Cut", rating: 5.0, avatar: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=150" },
  Sia: { specialty: "Scalp Rituals", rating: 4.8, avatar: "https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=150" }
};

// GENERATE DATES
const generateDates = () => {
  const dates = [];
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const today = new Date();
  
  for (let i = 0; i < 5; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    dates.push({
      full: d,
      day: d.getDate(),
      weekday: i === 0 ? 'Today' : days[d.getDay()],
      month: d.toLocaleString('default', { month: 'short' })
    });
  }
  return dates;
};

// TIME SLOTS
const timeSlots = [
  { time: "09:00 AM", period: "Morning" },
  { time: "10:30 AM", period: "Morning" },
  { time: "12:00 PM", period: "Afternoon" },
  { time: "02:30 PM", period: "Afternoon" },
  { time: "04:00 PM", period: "Afternoon" },
  { time: "06:30 PM", period: "Evening" },
  { time: "08:00 PM", period: "Evening" },
];

const BookingPage = () => {
  const [dates] = useState(generateDates());
  const [selectedDate, setSelectedDate] = useState(dates[0]);
  const [selectedTime, setSelectedTime] = useState(timeSlots[0]);
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [isBooking, setIsBooking] = useState(false);
  const [activeStep, setActiveStep] = useState(1);

  // Seat Data
  const seats = [
    { id: 1, name: "Lotus Station", status: "occupied", timeLeft: 12, stylist: "Elena", vibe: "Calm" },
    { id: 2, name: "Willow Station", status: "available", timeLeft: 0, stylist: "Marcus", vibe: "Zen" },
    { id: 3, name: "Fern Station", status: "occupied", timeLeft: 38, stylist: "Sia", vibe: "Vitality" },
  ];

  const PRE_BOOK_FEE = 59;
  
  // DERIVED STATE
  const isOccupied = selectedSeat?.status === 'occupied';
  // Always show 59 if a seat is selected
  const displayPrice = selectedSeat ? PRE_BOOK_FEE : 0;

  const handleBooking = () => {
    setIsBooking(true);
    setTimeout(() => {
        setIsBooking(false);
        alert(`Reservation Confirmed for ${selectedDate.weekday} at ${selectedTime.time}. Payment: ₹${displayPrice}`);
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-[#fcfaf7] pt-24 pb-12 overflow-hidden selection:bg-[#8ba889] selection:text-white">
      
      {/* BACKGROUND TEXT DECORATION */}
      <div className="fixed top-20 left-10 pointer-events-none opacity-[0.02] select-none">
        <h1 className="text-[25vw] font-serif leading-none uppercase">Reserve</h1>
      </div>

      <div className="max-w-[1700px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
        
        {/* LEFT SIDE: THE EXPERIENCE BUILDER */}
        <div className="lg:col-span-8 space-y-16">
          
          {/* HEADER SECTION */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-4 mb-6">
                <span className="text-[#8ba889] font-mono text-xs tracking-widest uppercase">Step 0{activeStep} / 03</span>
                <div className="h-[1px] w-20 bg-[#8ba889]/30"></div>
            </div>
            <h1 className="text-7xl md:text-9xl font-serif text-[#2a332a] leading-[0.85] mb-8">
                Secure <br/><span className="italic font-light text-[#8ba889]">Your Place.</span>
            </h1>
          </motion.div>

          {/* 1. DATE SELECTION */}
          <section>
             <h2 className="text-2xl font-serif text-[#2a332a] mb-8">Select Date</h2>
             <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
                {dates.map((date, i) => (
                  <motion.button
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    onClick={() => setSelectedDate(date)}
                    className={`min-w-[100px] p-6 rounded-[2rem] border transition-all duration-300 flex flex-col items-center justify-center gap-2 group ${
                      selectedDate.day === date.day 
                      ? 'bg-[#2a332a] border-[#2a332a] text-white shadow-xl scale-105' 
                      : 'bg-white border-[#2a332a]/5 text-[#2a332a] hover:border-[#8ba889]'
                    }`}
                  >
                    <span className={`text-[10px] uppercase tracking-widest font-bold ${selectedDate.day === date.day ? 'text-[#8ba889]' : 'text-gray-400'}`}>
                      {date.weekday}
                    </span>
                    <span className="text-3xl font-serif">{date.day}</span>
                    <span className="text-[9px] opacity-60">{date.month}</span>
                  </motion.button>
                ))}
             </div>
          </section>

          {/* 2. TIME SELECTION */}
          <section>
             <h2 className="text-2xl font-serif text-[#2a332a] mb-8">Select Time</h2>
             <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4">
                {timeSlots.map((slot, i) => (
                  <motion.button
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => setSelectedTime(slot)}
                    className={`p-4 rounded-2xl border flex items-center justify-between group transition-all duration-300 ${
                      selectedTime.time === slot.time
                      ? 'bg-[#8ba889] border-[#8ba889] text-white shadow-lg'
                      : 'bg-white border-[#2a332a]/5 text-[#2a332a] hover:border-[#8ba889]'
                    }`}
                  >
                    <div className="flex flex-col text-left">
                      <span className="font-serif text-lg">{slot.time}</span>
                      <span className={`text-[9px] uppercase tracking-widest ${selectedTime.time === slot.time ? 'text-white/80' : 'text-gray-400'}`}>{slot.period}</span>
                    </div>
                    {slot.period === "Evening" ? <Moon size={14} className="opacity-50"/> : <Sun size={14} className="opacity-50"/>}
                  </motion.button>
                ))}
             </div>
          </section>

          {/* 3. INTERACTIVE STATION MAP */}
          <section>
            <div className="flex justify-between items-end mb-10">
                <h2 className="text-2xl font-serif text-[#2a332a]">Station Selection</h2>
                <div className="flex gap-6 text-[10px] uppercase tracking-widest font-bold">
                    <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#8ba889]"></div> Available</div>
                    <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#C6A688]"></div> Occupied (Pre-Book)</div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {seats.map((seat, i) => {
                   const isSelected = selectedSeat?.id === seat.id;
                   const isSeatOccupied = seat.status === 'occupied';

                   return (
                    <motion.div
                        key={seat.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        onClick={() => setSelectedSeat(seat)}
                        className={`relative cursor-pointer p-10 rounded-[3rem] border-2 transition-all duration-500 group overflow-hidden ${
                            isSelected 
                            ? (isSeatOccupied ? 'bg-[#C6A688] border-[#C6A688] text-white' : 'bg-[#2a332a] border-[#2a332a] text-white') + ' shadow-2xl scale-[1.02]'
                            : 'bg-white border-[#2a332a]/5 text-[#2a332a] hover:border-[#2a332a]/20'
                        }`}
                    >
                        {/* Header Status */}
                        <div className="flex justify-between items-start mb-6">
                            {isSeatOccupied ? (
                                <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest ${isSelected ? 'bg-black/10' : 'bg-[#C6A688]/10 text-[#C6A688]'}`}>
                                   <Clock size={10} className={isSelected ? 'animate-pulse' : ''}/> {seat.timeLeft}m Wait
                                </div>
                            ) : (
                                <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest ${isSelected ? 'bg-white/10' : 'bg-[#8ba889]/10 text-[#8ba889]'}`}>
                                   <Sparkles size={10}/> Open
                                </div>
                            )}
                        </div>
                        
                        <span className={`text-[10px] uppercase tracking-widest block mb-4 ${isSelected ? 'opacity-60' : 'text-gray-400'}`}>{seat.vibe} Vibe</span>
                        <h3 className="text-3xl font-serif mb-2">{seat.name}</h3>
                        <p className={`text-xs uppercase tracking-widest font-bold mb-8 ${isSelected ? 'opacity-100' : 'text-gray-400'}`}>
                            w/ {seat.stylist}
                        </p>

                        {/* Visual Indicator of Pre-Book Fee - NOW SHOWS FOR ALL */}
                        <div className={`mt-4 pt-4 border-t ${isSelected ? 'border-white/20' : 'border-black/5'}`}>
                            <div className="flex justify-between items-center text-[10px] uppercase tracking-widest font-bold">
                                <span>Pre-Book Fee</span>
                                <span>+₹{PRE_BOOK_FEE}</span>
                            </div>
                        </div>

                        <div className={`mt-6 h-1 w-full rounded-full bg-current opacity-10 transition-all ${isSelected ? 'w-full' : 'w-0'}`}></div>
                    </motion.div>
                   )
                })}
            </div>
          </section>

          {/* 4. INFO BANNER */}
          <div className="p-10 rounded-[3rem] bg-[#2a332a] text-white flex flex-col justify-between group overflow-hidden relative">
            <Wind className="absolute -bottom-10 -right-10 text-white/5 group-hover:rotate-45 transition-transform duration-1000" size={200}/>
            <div>
                <div className="flex gap-2 mb-6">
                    {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="#8ba889" color="#8ba889" />)}
                </div>
                <h3 className="text-2xl font-serif mb-4 italic">The Sanctuary Promise</h3>
                <p className="text-sm text-white/40 font-light">Organic products, purified air, and silent appointments available on request.</p>
            </div>
            <div className="mt-8 flex items-center gap-2 text-[#8ba889] font-bold text-[10px] uppercase tracking-widest">
                Dermatologist Verified <ShieldCheck size={14}/>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: THE DYNAMIC BILLBOARD */}
        <div className="lg:col-span-4 relative">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="sticky top-28"
          >
            {/* STYLIST AURA (Visual Detail) */}
            <AnimatePresence mode="wait">
                {selectedSeat && (
                    <motion.div 
                        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                        className="bg-white p-8 rounded-[2.5rem] mb-6 border border-[#2a332a]/5 shadow-sm flex items-center gap-6"
                    >
                        <div className="relative">
                            <img src={stylists[selectedSeat.stylist].avatar} className="w-16 h-16 rounded-full object-cover border-2 border-[#8ba889]" alt="stylist"/>
                            <div className="absolute -bottom-1 -right-1 bg-[#8ba889] p-1 rounded-full"><Check size={10} className="text-white"/></div>
                        </div>
                        <div>
                            <h4 className="font-serif text-xl text-[#2a332a]">{selectedSeat.stylist}</h4>
                            <p className="text-[10px] uppercase tracking-widest text-[#8ba889] font-bold">{stylists[selectedSeat.stylist].specialty}</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* TOTALS CARD */}
            <div className="bg-white rounded-[3rem] border border-[#2a332a]/5 shadow-2xl overflow-hidden transition-all duration-500">
                <div className={`p-10 text-white transition-colors duration-500 ${isOccupied ? 'bg-[#C6A688]' : 'bg-[#2a332a]'}`}>
                    <p className="text-[10px] uppercase tracking-[0.4em] text-white/60 mb-4">
                        {isOccupied ? 'Priority Waitlist' : 'Standard Reservation'}
                    </p>
                    <div className="flex justify-between items-end">
                        <span className="text-5xl font-serif">₹{displayPrice}</span>
                        <p className="text-[10px] text-white/40 italic">Total Due Now</p>
                    </div>
                </div>

                <div className="p-10 space-y-6">
                    {/* Date Summary */}
                    <div className="flex justify-between items-center pb-4 border-b border-[#2a332a]/5">
                        <div className="flex items-center gap-3 text-gray-400"><Calendar size={14}/> <span className="text-[10px] uppercase tracking-widest">Date</span></div>
                        <span className="font-serif text-[#2a332a]">{selectedDate.weekday}, {selectedDate.month} {selectedDate.day}</span>
                    </div>

                    {/* Pre-Book Fee Line Item (NOW SHOWS FOR ALL SELECTED SEATS) */}
                    <AnimatePresence>
                        {selectedSeat && (
                            <motion.div 
                                initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                                className="flex justify-between items-center pb-4 border-b border-[#2a332a]/5"
                            >
                                <div className="flex items-center gap-3 text-[#C6A688]"><Clock size={14}/> <span className="text-[10px] uppercase tracking-widest font-bold">Pre-Book Fee</span></div>
                                <span className="font-serif text-[#2a332a]">+₹{PRE_BOOK_FEE}</span>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Time Summary */}
                    <div className="flex justify-between items-center pb-4 border-b border-[#2a332a]/5">
                        <div className="flex items-center gap-3 text-gray-400"><Clock size={14}/> <span className="text-[10px] uppercase tracking-widest">Time</span></div>
                        <span className="font-serif text-[#2a332a]">{selectedTime.time}</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3 text-gray-400"><Coffee size={14}/> <span className="text-[10px] uppercase tracking-widest">Refreshments</span></div>
                        <span className="text-[10px] font-bold uppercase text-[#8ba889]">Complimentary</span>
                    </div>

                    <div className="pt-10">
                        <button 
                            onClick={handleBooking}
                            disabled={!selectedSeat || isBooking}
                            className={`w-full py-6 text-white rounded-full font-bold uppercase tracking-[0.2em] text-xs transition-all disabled:opacity-20 flex items-center justify-center gap-4 group ${
                                isOccupied ? 'bg-[#C6A688] hover:bg-[#b08d6d]' : 'bg-[#2a332a] hover:bg-[#8ba889]'
                            }`}
                        >
                            {isBooking ? (
                                <Loader2 className="animate-spin" size={20}/>
                            ) : (
                                <>
                                    {isOccupied ? 'Join Priority Queue' : 'Confirm Reservation'} 
                                    <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform"/>
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            <div className="mt-8 text-center">
                <p className="text-[9px] text-gray-400 uppercase tracking-[0.5em] flex items-center justify-center gap-2">
                   <MapPin size={10} className="text-[#8ba889]"/> Botanical Ave, District 12
                </p>
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
};

export default BookingPage;