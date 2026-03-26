import { motion } from 'motion/react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { TEAM } from '../data/team';
import { ArrowLeft, Calendar } from 'lucide-react';

export default function StylistProfile() {
  const { id } = useParams();
  const stylist = TEAM.find(s => s.id === id);

  if (!stylist) {
    return <Navigate to="/team" replace />;
  }

  return (
    <div className="w-full bg-brand-black min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <Link to="/team" className="inline-flex items-center gap-2 text-brand-muted hover:text-brand-gold transition-colors uppercase tracking-[0.2em] text-xs font-semibold mb-12">
          <ArrowLeft size={14} /> Back to Team
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="absolute -inset-4 border border-brand-gold/30 translate-x-4 translate-y-4 z-0"></div>
            <img 
              src={stylist.img} 
              alt={stylist.name} 
              className="relative z-10 w-full aspect-[3/4] object-cover grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <h1 className="font-serif text-5xl md:text-6xl text-white mb-4">{stylist.name}</h1>
            <p className="text-brand-gold uppercase tracking-[0.3em] text-sm font-semibold mb-8">{stylist.role}</p>
            
            <div className="w-16 h-px bg-brand-gold/50 mb-8"></div>
            
            <p className="text-brand-muted text-lg leading-relaxed mb-10">
              {stylist.bio}
            </p>

            <div className="mb-12">
              <h3 className="font-serif text-2xl text-white mb-6">Specializations</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {stylist.specializations.map((spec, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-brand-muted">
                    <span className="w-1.5 h-1.5 bg-brand-gold rounded-full"></span>
                    <span className="uppercase tracking-wider text-sm">{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <Link 
                to={`/booking?stylist=${stylist.id}`}
                className="inline-flex items-center gap-3 bg-brand-gold text-brand-black px-8 py-4 uppercase tracking-[0.2em] text-sm font-semibold hover:bg-brand-gold-light transition-colors"
              >
                <Calendar size={18} /> Book with {stylist.name.split(' ')[0]}
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Stylist Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-serif text-3xl md:text-4xl text-center text-brand-gold mb-12">Curated Work</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {stylist.gallery.map((img, idx) => (
              <div key={idx} className="relative aspect-square overflow-hidden group border border-brand-gold/10">
                <img 
                  src={img} 
                  alt={`${stylist.name}'s work ${idx + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
