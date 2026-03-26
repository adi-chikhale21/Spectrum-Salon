import { Outlet, Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Menu, X, Instagram, Facebook, MapPin, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const LOGO_URL = "https://scontent.fbom12-1.fna.fbcdn.net/v/t39.30808-6/302198666_488059266662623_7333936695455998110_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=1d70fc&_nc_ohc=ZUzKJmM8rTwQ7kNvwH9J9vD&_nc_oc=AdqTnPCDZPrgZNql2ex1Rkc_wzvSC7qtOopP04ByemFGOIBpsrTcT-5ym22GSWsViYw&_nc_zt=23&_nc_ht=scontent.fbom12-1.fna&_nc_gid=hyDTJgNJTqnFjFL1HimIew&_nc_ss=7a32e&oh=00_AfyVpKtgAfxK9niqoZHeYDUk25PHpoUN_v1Y7Y8Z7fjNAA&oe=69CB4C83";

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'Team', path: '/team' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'About', path: '/about' },
  { name: 'Testimonials', path: '/testimonials' },
];

export default function Layout() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-brand-black text-brand-text">
      {/* Top Bar */}
      <div className="hidden md:flex justify-between items-center py-2 px-8 bg-brand-gray text-xs tracking-widest uppercase text-brand-muted">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1"><MapPin size={12} /> 123 Luxury Ave, NY</span>
          <span className="flex items-center gap-1"><Phone size={12} /> (555) 123-4567</span>
        </div>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-brand-gold transition-colors"><Instagram size={14} /></a>
          <a href="#" className="hover:text-brand-gold transition-colors"><Facebook size={14} /></a>
        </div>
      </div>

      {/* Main Navigation */}
      <header 
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-brand-black/95 backdrop-blur-md py-3 shadow-lg shadow-black/50' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <img src={LOGO_URL} alt="Salon Spectrum" className="h-12 w-auto object-contain rounded-sm" referrerPolicy="no-referrer" />
            <div className="hidden xl:flex flex-col">
              <span className="font-serif text-xl tracking-widest text-brand-gold uppercase leading-none">Salon</span>
              <span className="font-sans text-sm tracking-[0.3em] text-white uppercase leading-none mt-1">Spectrum</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-4 lg:gap-6">
            {NAV_LINKS.map((link) => (
              <Link 
                key={link.name} 
                to={link.path}
                className={`text-xs lg:text-sm uppercase tracking-widest transition-colors hover:text-brand-gold whitespace-nowrap ${
                  location.pathname === link.path ? 'text-brand-gold' : 'text-brand-text'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/booking"
              className="border border-brand-gold text-brand-gold px-4 lg:px-6 py-2 text-xs lg:text-sm uppercase tracking-widest hover:bg-brand-gold hover:text-brand-black transition-all duration-300 whitespace-nowrap shrink-0"
            >
              Book Now
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-brand-gold shrink-0"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-brand-black/98 backdrop-blur-xl pt-32 px-6 flex flex-col items-center gap-8 md:hidden"
          >
            {NAV_LINKS.map((link) => (
              <Link 
                key={link.name} 
                to={link.path}
                className={`text-xl uppercase tracking-widest ${
                  location.pathname === link.path ? 'text-brand-gold' : 'text-brand-text'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/booking"
              className="mt-4 border border-brand-gold text-brand-gold px-8 py-3 text-lg uppercase tracking-widest hover:bg-brand-gold hover:text-brand-black transition-all"
            >
              Book Appointment
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-brand-gray pt-16 pb-8 border-t border-brand-gold/20">
        <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <img src={LOGO_URL} alt="Salon Spectrum" className="h-10 w-auto object-contain rounded-sm grayscale opacity-80" referrerPolicy="no-referrer" />
              <div className="flex flex-col">
                <span className="font-serif text-lg tracking-widest text-brand-gold uppercase leading-none">Salon</span>
                <span className="font-sans text-xs tracking-[0.3em] text-brand-muted uppercase leading-none mt-1">Spectrum</span>
              </div>
            </Link>
            <p className="text-brand-muted text-sm leading-relaxed">
              Experience the pinnacle of luxury hair and nail care. Where artistry meets elegance.
            </p>
          </div>
          
          <div>
            <h4 className="font-serif text-brand-gold text-lg mb-6 uppercase tracking-widest">Explore</h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-brand-muted hover:text-brand-gold transition-colors text-sm uppercase tracking-wider">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-brand-gold text-lg mb-6 uppercase tracking-widest">Contact</h4>
            <ul className="space-y-3 text-brand-muted text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-brand-gold shrink-0 mt-0.5" />
                <span>123 Luxury Avenue<br/>New York, NY 10001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-brand-gold shrink-0" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-brand-gold shrink-0 font-serif italic text-lg">@</span>
                <span>hello@salonspectrum.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-brand-gold text-lg mb-6 uppercase tracking-widest">Hours</h4>
            <ul className="space-y-3 text-brand-muted text-sm">
              <li className="flex justify-between border-b border-brand-gold/10 pb-2">
                <span>Mon - Fri</span>
                <span>9:00 AM - 8:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-brand-gold/10 pb-2">
                <span>Saturday</span>
                <span>9:00 AM - 6:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-brand-gold/10 pb-2">
                <span>Sunday</span>
                <span>Closed</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 md:px-8 pt-8 border-t border-brand-gold/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-brand-muted text-xs uppercase tracking-widest">
            &copy; {new Date().getFullYear()} Salon Spectrum. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-brand-muted hover:text-brand-gold transition-colors"><Instagram size={16} /></a>
            <a href="#" className="text-brand-muted hover:text-brand-gold transition-colors"><Facebook size={16} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
