import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

const SERVICES = [
  {
    category: "Hair Artistry",
    items: [
      { name: "Women's Master Cut", price: "from $120", desc: "Includes consultation, signature wash, and blowout." },
      { name: "Men's Precision Cut", price: "from $75", desc: "Tailored styling with hot towel finish." },
      { name: "Signature Blowout", price: "from $65", desc: "Volume and style that lasts." },
      { name: "Special Occasion Styling", price: "from $150", desc: "Updos and intricate styling for events." }
    ]
  },
  {
    category: "Color & Chemical",
    items: [
      { name: "Single Process Color", price: "from $110", desc: "Root touch-up or all-over color." },
      { name: "Partial Balayage", price: "from $180", desc: "Hand-painted highlights for dimension." },
      { name: "Full Balayage", price: "from $250", desc: "Complete transformative color." },
      { name: "Keratin Treatment", price: "from $300", desc: "Smoothing treatment for frizz-free hair." }
    ]
  },
  {
    category: "Nail Care",
    items: [
      { name: "Spectrum Signature Manicure", price: "$45", desc: "Nail shaping, cuticle care, massage, and polish." },
      { name: "Gel Manicure", price: "$60", desc: "Long-lasting, chip-resistant gel polish." },
      { name: "Luxury Spa Pedicure", price: "$85", desc: "Extended massage, exfoliation, and mask." },
      { name: "Acrylic Full Set", price: "from $90", desc: "Custom length and shape extensions." }
    ]
  }
];

export default function Services() {
  return (
    <div className="w-full bg-brand-black min-h-screen pt-32 pb-24">
      <div className="max-w-5xl mx-auto px-6 md:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h1 className="font-serif text-5xl md:text-6xl text-brand-gold mb-6">Our Services</h1>
          <div className="w-24 h-px bg-brand-gold/50 mx-auto mb-8"></div>
          <p className="text-brand-muted max-w-2xl mx-auto text-lg leading-relaxed">
            Discover our comprehensive menu of luxury treatments, performed by industry-leading professionals using premium products.
          </p>
        </motion.div>

        <div className="space-y-24">
          {SERVICES.map((section, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-serif text-3xl text-white mb-10 text-center uppercase tracking-widest border-b border-brand-gold/20 pb-4">
                {section.category}
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
                {section.items.map((item, itemIdx) => (
                  <div key={itemIdx} className="group">
                    <div className="flex justify-between items-end mb-2 border-b border-brand-gray pb-2 group-hover:border-brand-gold/50 transition-colors">
                      <h3 className="text-lg text-white uppercase tracking-wider">{item.name}</h3>
                      <span className="text-brand-gold font-serif text-xl">{item.price}</span>
                    </div>
                    <p className="text-brand-muted text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-32 text-center bg-brand-gray p-12 border border-brand-gold/20">
          <h3 className="font-serif text-3xl text-brand-gold mb-6">Ready for a Transformation?</h3>
          <p className="text-brand-muted mb-8 max-w-xl mx-auto">
            Book your appointment today and let our experts craft a look that perfectly suits your style and personality.
          </p>
          <Link 
            to="/booking" 
            className="inline-block bg-brand-gold text-brand-black px-10 py-4 uppercase tracking-[0.2em] text-sm font-semibold hover:bg-brand-gold-light transition-colors"
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
}
