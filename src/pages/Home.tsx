import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Star, Scissors, Sparkles, Droplets } from 'lucide-react';

const LOGO_URL = "https://scontent.fbom12-1.fna.fbcdn.net/v/t39.30808-6/302198666_488059266662623_7333936695455998110_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=1d70fc&_nc_ohc=ZUzKJmM8rTwQ7kNvwH9J9vD&_nc_oc=AdqTnPCDZPrgZNql2ex1Rkc_wzvSC7qtOopP04ByemFGOIBpsrTcT-5ym22GSWsViYw&_nc_zt=23&_nc_ht=scontent.fbom12-1.fna&_nc_gid=hyDTJgNJTqnFjFL1HimIew&_nc_ss=7a32e&oh=00_AfyVpKtgAfxK9niqoZHeYDUk25PHpoUN_v1Y7Y8Z7fjNAA&oe=69CB4C83";

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=2574&auto=format&fit=crop" 
            alt="Luxury Salon Interior" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-black/80 via-brand-black/50 to-brand-black"></div>
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto flex flex-col items-center">
          <motion.img 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            src={LOGO_URL} 
            alt="Salon Spectrum Logo" 
            className="w-32 h-32 md:w-48 md:h-48 object-contain mb-8 rounded-full border border-brand-gold/30 p-2"
            referrerPolicy="no-referrer"
          />
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-4xl md:text-6xl lg:text-7xl text-white mb-6 tracking-wide leading-tight"
          >
            Elevate Your <br className="hidden md:block" />
            <span className="text-brand-gold italic">Natural Beauty</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-brand-text/80 text-lg md:text-xl mb-10 max-w-2xl font-light tracking-wide"
          >
            Experience the pinnacle of luxury hair and nail care in an atmosphere of refined elegance.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6"
          >
            <Link 
              to="/booking" 
              className="bg-brand-gold text-brand-black border border-brand-gold px-8 py-4 uppercase tracking-[0.2em] text-sm font-semibold hover:bg-brand-gold-light transition-colors flex items-center justify-center gap-2"
            >
              Book Appointment <ArrowRight size={16} />
            </Link>
            <Link 
              to="/services" 
              className="border border-brand-gold text-brand-gold px-8 py-4 uppercase tracking-[0.2em] text-sm font-semibold hover:bg-brand-gold/10 transition-colors flex items-center justify-center"
            >
              Our Services
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-24 bg-brand-black">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl text-brand-gold mb-4">Signature Services</h2>
            <div className="w-24 h-px bg-brand-gold/50 mx-auto mb-6"></div>
            <p className="text-brand-muted max-w-2xl mx-auto tracking-wide">
              Curated treatments designed to transform and rejuvenate, delivered by our master stylists and technicians.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Master Styling", icon: <Scissors className="w-8 h-8 text-brand-gold" />, desc: "Precision cuts, bespoke coloring, and transformative styling tailored to your unique features." },
              { title: "Luxury Nails", icon: <Sparkles className="w-8 h-8 text-brand-gold" />, desc: "Impeccable manicures and pedicures using premium products for lasting elegance." },
              { title: "Spa Treatments", icon: <Droplets className="w-8 h-8 text-brand-gold" />, desc: "Rejuvenating scalp and hand treatments designed to relax and restore." }
            ].map((service, idx) => (
              <div key={idx} className="bg-brand-gray p-10 border border-brand-gold/10 hover:border-brand-gold/40 transition-colors group cursor-pointer text-center flex flex-col items-center">
                <div className="mb-6 p-4 rounded-full bg-brand-black border border-brand-gold/20 group-hover:scale-110 transition-transform duration-500">
                  {service.icon}
                </div>
                <h3 className="font-serif text-xl text-white mb-4 tracking-wider uppercase">{service.title}</h3>
                <p className="text-brand-muted text-sm leading-relaxed mb-8 flex-grow">{service.desc}</p>
                <Link to="/services" className="text-brand-gold text-xs uppercase tracking-[0.2em] font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                  Discover More <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Split Section */}
      <section className="py-24 bg-brand-gray border-y border-brand-gold/10">
        <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -inset-4 border border-brand-gold/30 translate-x-4 translate-y-4 z-0"></div>
            <img 
              src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=2669&auto=format&fit=crop" 
              alt="Stylist working" 
              className="relative z-10 w-full h-[600px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h4 className="text-brand-gold uppercase tracking-[0.3em] text-xs font-semibold mb-4">The Spectrum Experience</h4>
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-8 leading-tight">
              Where Artistry <br/> <span className="italic text-brand-gold">Meets Elegance</span>
            </h2>
            <p className="text-brand-muted text-lg leading-relaxed mb-6">
              At Salon Spectrum, we believe that beauty is a spectrum of possibilities. Our master artisans are dedicated to discovering and enhancing your unique radiance.
            </p>
            <p className="text-brand-muted text-lg leading-relaxed mb-10">
              Using only the finest luxury products and cutting-edge techniques, we provide an unparalleled salon experience that leaves you feeling confident, refreshed, and truly spectacular.
            </p>
            <Link 
              to="/about" 
              className="inline-block border-b border-brand-gold pb-1 text-brand-gold uppercase tracking-[0.2em] text-sm font-semibold hover:text-white hover:border-white transition-colors"
            >
              Read Our Story
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonial Preview */}
      <section className="py-24 bg-brand-black text-center">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex justify-center gap-2 mb-8">
            {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 text-brand-gold fill-brand-gold" />)}
          </div>
          <h3 className="font-serif text-2xl md:text-4xl text-white italic leading-relaxed mb-8">
            "An absolutely transformative experience. The attention to detail and level of luxury at Salon Spectrum is unmatched in the city. I left feeling like royalty."
          </h3>
          <p className="text-brand-gold uppercase tracking-[0.2em] text-sm font-semibold">— Eleanor V.</p>
          
          <div className="mt-16">
            <Link 
              to="/testimonials" 
              className="text-brand-muted hover:text-brand-gold transition-colors uppercase tracking-[0.2em] text-xs"
            >
              Read More Reviews
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
