import { motion } from 'motion/react';
import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Calendar, Clock, User, Phone, Mail, MessageSquare, Users } from 'lucide-react';
import { TEAM } from '../data/team';

export default function Booking() {
  const [searchParams] = useSearchParams();
  const initialStylist = searchParams.get('stylist') || '';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    stylist: initialStylist,
    date: '',
    time: '',
    notes: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('https://formspree.io/f/mnjonndn', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        setIsSubmitted(true);
        setFormData({ name: '', email: '', phone: '', service: '', stylist: '', date: '', time: '', notes: '' });
      } else {
        alert('There was a problem submitting your request. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('There was a problem submitting your request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full bg-brand-black min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h1 className="font-serif text-5xl md:text-6xl text-brand-gold mb-6">Reserve Your Time</h1>
          <div className="w-24 h-px bg-brand-gold/50 mx-auto mb-8"></div>
          <p className="text-brand-muted max-w-2xl mx-auto text-lg leading-relaxed">
            Schedule your appointment with our master stylists and technicians. We look forward to welcoming you to Salon Spectrum.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-brand-gray p-10 md:p-12 border border-brand-gold/20"
          >
            {isSubmitted ? (
              <div className="text-center py-20">
                <div className="w-20 h-20 bg-brand-gold/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Calendar className="w-10 h-10 text-brand-gold" />
                </div>
                <h3 className="font-serif text-3xl text-white mb-4">Request Received</h3>
                <p className="text-brand-muted mb-8">
                  Thank you for choosing Salon Spectrum. An immediate confirmation has been sent to your email, and our salon has been notified of your request. We will contact you shortly to finalize your appointment details.
                </p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="bg-brand-gold text-brand-black px-8 py-3 uppercase tracking-[0.2em] text-sm font-semibold hover:bg-brand-gold-light transition-colors"
                >
                  Book Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="font-serif text-2xl text-brand-gold mb-8 uppercase tracking-widest border-b border-brand-gold/10 pb-4">Appointment Details</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-brand-muted text-xs uppercase tracking-widest mb-2 flex items-center gap-2"><User size={14}/> Full Name</label>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-brand-black border border-brand-gold/30 text-white px-4 py-3 focus:outline-none focus:border-brand-gold transition-colors"
                      placeholder="Jane Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-brand-muted text-xs uppercase tracking-widest mb-2 flex items-center gap-2"><Phone size={14}/> Phone Number</label>
                    <input 
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full bg-brand-black border border-brand-gold/30 text-white px-4 py-3 focus:outline-none focus:border-brand-gold transition-colors"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-brand-muted text-xs uppercase tracking-widest mb-2 flex items-center gap-2"><Mail size={14}/> Email Address</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-brand-black border border-brand-gold/30 text-white px-4 py-3 focus:outline-none focus:border-brand-gold transition-colors"
                    placeholder="jane@example.com"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-brand-muted text-xs uppercase tracking-widest mb-2 flex items-center gap-2"><MessageSquare size={14}/> Service Requested</label>
                    <select 
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      className="w-full bg-brand-black border border-brand-gold/30 text-white px-4 py-3 focus:outline-none focus:border-brand-gold transition-colors appearance-none"
                    >
                      <option value="" disabled>Select a service</option>
                      <optgroup label="Hair Artistry">
                        <option value="womens-cut">Women's Master Cut</option>
                        <option value="mens-cut">Men's Precision Cut</option>
                        <option value="blowout">Signature Blowout</option>
                      </optgroup>
                      <optgroup label="Color & Chemical">
                        <option value="single-color">Single Process Color</option>
                        <option value="balayage">Balayage</option>
                        <option value="keratin">Keratin Treatment</option>
                      </optgroup>
                      <optgroup label="Nail Care">
                        <option value="manicure">Spectrum Signature Manicure</option>
                        <option value="pedicure">Luxury Spa Pedicure</option>
                        <option value="acrylic">Acrylic Full Set</option>
                      </optgroup>
                    </select>
                  </div>
                  <div>
                    <label className="block text-brand-muted text-xs uppercase tracking-widest mb-2 flex items-center gap-2"><Users size={14}/> Preferred Stylist</label>
                    <select 
                      name="stylist"
                      value={formData.stylist}
                      onChange={handleChange}
                      required
                      className="w-full bg-brand-black border border-brand-gold/30 text-white px-4 py-3 focus:outline-none focus:border-brand-gold transition-colors appearance-none"
                    >
                      <option value="" disabled>Select a stylist</option>
                      <option value="any">Any Available Stylist</option>
                      {TEAM.map(member => (
                        <option key={member.id} value={member.id}>{member.name} - {member.role}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-brand-muted text-xs uppercase tracking-widest mb-2 flex items-center gap-2"><Calendar size={14}/> Preferred Date</label>
                    <input 
                      type="date" 
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      className="w-full bg-brand-black border border-brand-gold/30 text-white px-4 py-3 focus:outline-none focus:border-brand-gold transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-brand-muted text-xs uppercase tracking-widest mb-2 flex items-center gap-2"><Clock size={14}/> Preferred Time</label>
                    <select 
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      required
                      className="w-full bg-brand-black border border-brand-gold/30 text-white px-4 py-3 focus:outline-none focus:border-brand-gold transition-colors appearance-none"
                    >
                      <option value="" disabled>Select a time</option>
                      <option value="morning">Morning (9AM - 12PM)</option>
                      <option value="afternoon">Afternoon (12PM - 4PM)</option>
                      <option value="evening">Evening (4PM - 8PM)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-brand-muted text-xs uppercase tracking-widest mb-2">Additional Notes (Optional)</label>
                  <textarea 
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    rows={4}
                    className="w-full bg-brand-black border border-brand-gold/30 text-white px-4 py-3 focus:outline-none focus:border-brand-gold transition-colors resize-none"
                    placeholder="Any specific requests or stylist preferences..."
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-brand-gold text-brand-black py-4 uppercase tracking-[0.2em] text-sm font-semibold hover:bg-brand-gold-light transition-colors mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Submitting...' : 'Request Appointment'}
                </button>
              </form>
            )}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col justify-center"
          >
            <div className="mb-12">
              <h3 className="font-serif text-3xl text-white mb-6">Booking Policy</h3>
              <p className="text-brand-muted leading-relaxed mb-6">
                To ensure the highest level of service for all our clients, we require a credit card on file to secure your appointment. 
              </p>
              <ul className="space-y-4 text-brand-muted">
                <li className="flex items-start gap-3">
                  <span className="text-brand-gold font-serif text-xl leading-none">&bull;</span>
                  <span>Cancellations must be made at least 24 hours in advance.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-brand-gold font-serif text-xl leading-none">&bull;</span>
                  <span>Late cancellations or no-shows will be charged 50% of the scheduled service fee.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-brand-gold font-serif text-xl leading-none">&bull;</span>
                  <span>Please arrive 10 minutes prior to your appointment time to enjoy a complimentary beverage and consultation.</span>
                </li>
              </ul>
            </div>

            <div className="bg-brand-gray p-8 border-l-4 border-brand-gold">
              <h4 className="font-serif text-xl text-brand-gold mb-4">Need Immediate Assistance?</h4>
              <p className="text-brand-muted mb-4">
                For same-day appointments or specific inquiries, please contact our concierge directly.
              </p>
              <p className="text-white font-serif text-2xl tracking-wider">(555) 123-4567</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
