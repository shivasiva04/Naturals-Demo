import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import Home from './pages/Home';
// Note: You will need to rename your page files or update these imports 
// as we transition from photography to the beauty parlour theme.
import Treatments from './pages/Treatments'; 
import About from './pages/Membership';
import Booking from './pages/BookingPage';
import Contact from './pages/SkinLab';

const NavLink = ({ to, children }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link to={to} className="relative group py-2">
      <span className={`text-[10px] lg:text-xs font-bold uppercase tracking-[0.3em] transition-colors duration-300 ${isActive ? 'text-[#8ba889]' : 'text-[#2a332a]/60 group-hover:text-[#2a332a]'}`}>
        {children}
      </span>
      {isActive && (
        <motion.div 
          layoutId="nav-underline"
          className="absolute -bottom-1 left-0 w-full h-[1px] bg-[#8ba889]"
        />
      )}
    </Link>
  );
};

const MobileNavLink = ({ to, label, number, onClick, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay, duration: 0.4 }}
    >
      <Link 
        to={to} 
        onClick={onClick}
        className="group flex items-baseline gap-6 py-6 border-b border-[#2a332a]/5 active:bg-[#8ba889]/5 transition-colors"
      >
        <span className="text-xs font-mono text-[#8ba889]">{number}</span>
        <span className="text-4xl font-serif text-[#2a332a] group-hover:italic group-hover:translate-x-2 transition-all duration-300">
          {label}
        </span>
        <ArrowRight className="ml-auto text-[#8ba889] opacity-0 group-hover:opacity-100 transition-opacity" size={24} />
      </Link>
    </motion.div>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync body scroll with menu state
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
  }, [isOpen]);

  return (
    <>
      <nav 
        className={`fixed w-full z-[999] top-0 left-0 h-24 transition-all duration-500 ${
          isScrolled 
            ? 'bg-[#fcfaf7]/80 backdrop-blur-lg border-b border-[#2a332a]/5 h-20' 
            : 'bg-transparent h-24'
        }`}
      >
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12 h-full">
          <div className="flex items-center justify-between h-full">
            
            {/* Logo */}
            <Link to="/" className="z-[1000] group" onClick={() => setIsOpen(false)}>
              <span className="text-2xl font-serif font-bold tracking-tighter text-[#2a332a]">
                BLOOM<span className="text-[#8ba889]">.</span>
              </span>
            </Link>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-12">
              <NavLink to="/">Home</NavLink>
              <NavLink to="/treatments">Treatments</NavLink>
              <NavLink to="/about">Membership</NavLink>
              <NavLink to="/booking">Book Now</NavLink>
              
              <Link to="/contact" className="group relative px-6 py-3 overflow-hidden border border-[#2a332a] text-[#2a332a]">
                <span className="relative z-10 group-hover:text-[#fcfaf7] transition-colors duration-500 text-[10px] font-bold uppercase tracking-widest">
                  Skin Lab
                </span>
                <div className="absolute inset-0 bg-[#2a332a] translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
              </Link>
            </div>
            
            {/* Mobile Toggle */}
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="md:hidden text-[#2a332a] z-[1000] p-2"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </nav>
      
      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="md:hidden fixed inset-0 z-[990] bg-[#fcfaf7] flex flex-col pt-24"
          >
            <div className="flex-1 overflow-y-auto px-8">
              <div className="flex flex-col">
                <MobileNavLink to="/" label="The Sanctuary" number="01" onClick={() => setIsOpen(false)} delay={0.1} />
                <MobileNavLink to="/treatments" label="The Rituals" number="02" onClick={() => setIsOpen(false)} delay={0.2} />
                <MobileNavLink to="/about" label="Our Philosophy" number="03" onClick={() => setIsOpen(false)} delay={0.3} />
                <MobileNavLink to="/booking" label="Reservations" number="04" onClick={() => setIsOpen(false)} delay={0.4} />
              </div>
            </div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="p-8 bg-white border-t border-[#2a332a]/5"
            >
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#8ba889] font-bold mb-4">Visit Us</p>
              <p className="text-[#2a332a] font-serif italic mb-8">123 Botanical Ave, London</p>
              <Link 
                to="/contact" 
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center w-full py-5 bg-[#2a332a] text-[#fcfaf7] font-bold uppercase tracking-[0.2em] text-xs"
              >
                Get Directions
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#fcfaf7] selection:bg-[#8ba889] selection:text-white">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/treatments" element={<Treatments />} />
          <Route path="/about" element={<About />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;