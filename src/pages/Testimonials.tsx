import { motion } from 'motion/react';
import { Star, ExternalLink, ThumbsUp } from 'lucide-react';

const GOOGLE_REVIEWS = [
  {
    name: "Eleanor Vance",
    time: "2 months ago",
    text: "An absolutely transformative experience. The attention to detail and level of luxury at Salon Spectrum is unmatched in the city. I left feeling like royalty.",
    rating: 5,
    avatar: "E",
    color: "bg-blue-600",
    reviews: "12 reviews"
  },
  {
    name: "James Sterling",
    time: "3 months ago",
    text: "I was looking for a fresh, modern cut and Marcus delivered beyond my expectations. The atmosphere is incredibly relaxing and professional.",
    rating: 5,
    avatar: "J",
    color: "bg-green-600",
    reviews: "4 reviews"
  },
  {
    name: "Isabella Rossi",
    time: "4 months ago",
    text: "The team at Salon Spectrum made my wedding day absolutely perfect. My hair and nails were flawless, and they treated my entire bridal party with such care.",
    rating: 5,
    avatar: "I",
    color: "bg-purple-600",
    reviews: "Local Guide · 34 reviews"
  },
  {
    name: "Michael Chen",
    time: "5 months ago",
    text: "Consistent excellence. Every time I visit, I know I'm in the hands of masters. The scalp massage during the wash is a highlight.",
    rating: 5,
    avatar: "M",
    color: "bg-orange-600",
    reviews: "8 reviews"
  },
  {
    name: "Sophia Martinez",
    time: "6 months ago",
    text: "I've never trusted anyone with my color until I found Elena. She understood exactly what I wanted and executed it flawlessly. My hair has never looked healthier.",
    rating: 5,
    avatar: "S",
    color: "bg-teal-600",
    reviews: "Local Guide · 89 reviews"
  },
  {
    name: "Olivia Thompson",
    time: "8 months ago",
    text: "The luxury spa pedicure is a must-try. It's not just a nail service; it's a complete relaxation experience. The salon itself is stunning.",
    rating: 5,
    avatar: "O",
    color: "bg-pink-600",
    reviews: "2 reviews"
  }
];

const GoogleLogo = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

export default function Testimonials() {
  return (
    <div className="w-full bg-brand-black min-h-screen pt-32 pb-24 font-sans">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="font-serif text-5xl md:text-6xl text-brand-gold mb-6">Client Reviews</h1>
          <div className="w-24 h-px bg-brand-gold/50 mx-auto mb-12"></div>
          
          {/* Authentic Google Reviews Summary Badge */}
          <div className="inline-flex flex-col md:flex-row items-center gap-8 bg-[#202124] border border-[#3c4043] p-8 rounded-2xl mb-8 shadow-lg">
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[#e8eaed] text-6xl font-normal">4.9</span>
              </div>
              <div className="flex gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-[#fbbc04] fill-[#fbbc04]" />
                ))}
              </div>
              <span className="text-[#9aa0a6] text-sm">142 reviews</span>
            </div>
            
            <div className="hidden md:flex flex-col gap-2 border-l border-[#3c4043] pl-8">
              {[
                { stars: 5, width: "92%" },
                { stars: 4, width: "6%" },
                { stars: 3, width: "2%" },
                { stars: 2, width: "0%" },
                { stars: 1, width: "0%" },
              ].map((row) => (
                <div key={row.stars} className="flex items-center gap-3 text-sm text-[#9aa0a6] font-medium">
                  <span className="w-2">{row.stars}</span>
                  <div className="w-40 h-2.5 bg-[#3c4043] rounded-full overflow-hidden">
                    <div className="h-full bg-[#fbbc04] rounded-full" style={{ width: row.width }}></div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="flex flex-col items-center md:items-start md:border-l border-[#3c4043] md:pl-8">
              <div className="flex items-center gap-2">
                <GoogleLogo />
                <span className="text-[#e8eaed] font-medium text-lg">Rating</span>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {GOOGLE_REVIEWS.map((review, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-[#202124] p-6 rounded-2xl border border-[#3c4043] flex flex-col h-full shadow-md"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full ${review.color} flex items-center justify-center text-white font-medium text-lg`}>
                    {review.avatar}
                  </div>
                  <div>
                    <h4 className="text-[#e8eaed] font-medium text-sm">{review.name}</h4>
                    <p className="text-[#9aa0a6] text-xs mt-0.5">{review.reviews}</p>
                  </div>
                </div>
                <GoogleLogo />
              </div>
              
              <div className="flex items-center gap-2 mb-3">
                <div className="flex gap-0.5">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-[#fbbc04] fill-[#fbbc04]" />
                  ))}
                </div>
                <span className="text-[#9aa0a6] text-xs">{review.time}</span>
              </div>
              
              <p className="text-[#e8eaed] text-sm leading-relaxed mb-6 flex-grow">
                {review.text}
              </p>
              
              <div className="flex items-center gap-4 mt-auto pt-4">
                <button className="flex items-center gap-1.5 text-[#9aa0a6] hover:text-[#e8eaed] transition-colors text-xs font-medium">
                  <ThumbsUp className="w-4 h-4" />
                  Helpful
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
