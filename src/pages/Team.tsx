import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { TEAM } from '../data/team';
import { ArrowRight } from 'lucide-react';

export default function Team() {
  return (
    <div className="w-full bg-brand-black min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h1 className="font-serif text-5xl md:text-6xl text-brand-gold mb-6">Meet the Team</h1>
          <div className="w-24 h-px bg-brand-gold/50 mx-auto mb-8"></div>
          <p className="text-brand-muted max-w-2xl mx-auto text-lg leading-relaxed">
            The visionary artists behind the Salon Spectrum experience. Discover the masters who will bring your vision to life.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {TEAM.map((member, idx) => (
            <motion.div 
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              className="group flex flex-col h-full bg-brand-gray border border-brand-gold/10 hover:border-brand-gold/40 transition-colors"
            >
              <div className="relative overflow-hidden aspect-[3/4]">
                <img 
                  src={member.img} 
                  alt={member.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="font-serif text-2xl text-white mb-2">{member.name}</h3>
                <p className="text-brand-gold uppercase tracking-[0.2em] text-xs font-semibold mb-6">{member.role}</p>
                <p className="text-brand-muted text-sm leading-relaxed mb-8 line-clamp-3 flex-grow">
                  {member.bio}
                </p>
                <Link 
                  to={`/team/${member.id}`}
                  className="inline-flex items-center gap-2 text-brand-gold uppercase tracking-[0.2em] text-xs font-semibold hover:text-white transition-colors mt-auto"
                >
                  View Profile <ArrowRight size={14} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
