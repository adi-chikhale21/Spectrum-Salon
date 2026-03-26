import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { TEAM } from '../data/team';

export default function About() {
  return (
    <div className="w-full bg-brand-black min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h1 className="font-serif text-5xl md:text-6xl text-brand-gold mb-6">Our Story</h1>
          <div className="w-24 h-px bg-brand-gold/50 mx-auto mb-8"></div>
          <p className="text-brand-muted max-w-2xl mx-auto text-lg leading-relaxed">
            Founded on the belief that beauty is a spectrum of possibilities, Salon Spectrum is a sanctuary for those seeking refined elegance and unparalleled artistry.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -inset-4 border border-brand-gold/30 translate-x-4 translate-y-4 z-0"></div>
            <img 
              src="https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?q=80&w=2622&auto=format&fit=crop" 
              alt="Salon Interior" 
              className="relative z-10 w-full h-[500px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="font-serif text-3xl md:text-4xl text-white mb-8 leading-tight">
              A Legacy of <br/> <span className="italic text-brand-gold">Excellence</span>
            </h2>
            <p className="text-brand-muted text-lg leading-relaxed mb-6">
              Since our inception, Salon Spectrum has been dedicated to providing an experience that transcends the ordinary. We believe that a visit to the salon should be a transformative journey, not just a routine appointment.
            </p>
            <p className="text-brand-muted text-lg leading-relaxed mb-10">
              Our team of master stylists and technicians are artisans in their craft, continuously honing their skills to bring you the latest techniques and trends, tailored specifically to your unique features and lifestyle.
            </p>
            <div className="grid grid-cols-2 gap-8 border-t border-brand-gold/20 pt-8">
              <div>
                <h4 className="font-serif text-4xl text-brand-gold mb-2">15+</h4>
                <p className="text-brand-muted text-sm uppercase tracking-widest">Years of Excellence</p>
              </div>
              <div>
                <h4 className="font-serif text-4xl text-brand-gold mb-2">10k+</h4>
                <p className="text-brand-muted text-sm uppercase tracking-widest">Satisfied Clients</p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl text-brand-gold mb-4">Meet the Masters</h2>
          <div className="w-24 h-px bg-brand-gold/50 mx-auto mb-6"></div>
          <p className="text-brand-muted max-w-2xl mx-auto tracking-wide">
            The visionary artists behind the Salon Spectrum experience.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {TEAM.map((member, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              className="group text-center cursor-pointer"
            >
              <Link to={`/team/${member.id}`}>
                <div className="relative overflow-hidden mb-6 border border-brand-gold/20">
                  <img 
                    src={member.img} 
                    alt={member.name} 
                    className="w-full aspect-[3/4] object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-brand-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <span className="text-brand-gold uppercase tracking-[0.2em] text-sm font-semibold border border-brand-gold px-6 py-2">View Profile</span>
                  </div>
                </div>
                <h3 className="font-serif text-2xl text-white mb-2 group-hover:text-brand-gold transition-colors">{member.name}</h3>
                <p className="text-brand-gold uppercase tracking-[0.2em] text-xs font-semibold">{member.role}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
