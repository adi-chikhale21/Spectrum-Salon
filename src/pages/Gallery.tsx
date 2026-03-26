import { motion } from 'motion/react';
import { useState } from 'react';

const IMAGES = [
  "https://scontent.fbom12-2.fna.fbcdn.net/v/t1.6435-9/118428437_3181651465215518_7956000624002349846_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=0327a3&_nc_ohc=ZK5TW2RU8KMQ7kNvwG8o0Ao&_nc_oc=AdqL5VvkVBXDTWpSdp0ngyISKdNWvFSvMY9FGGMyDIAZ9MhO1--IaQSlL0_QUbTLpB4&_nc_zt=23&_nc_ht=scontent.fbom12-2.fna&_nc_gid=OnMixld_oxucdlE1yJtV9w&_nc_ss=7a3a8&oh=00_Afyn2KEaFN_hoWksFPNtGB0Np7hVD6UkstH4TrVUTdHO8A&oe=69ECF818",
  "https://scontent.fbom12-2.fna.fbcdn.net/v/t39.30808-6/508742426_9955975811116349_1823725411417661976_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=13d280&_nc_ohc=OAK5VX0zqscQ7kNvwHZgYSD&_nc_oc=Adr675i1DH7Ad9g2sEigHa82RjvQ2UpQ8W_EWEEdub3SQ9jMSGLoredVAAab1UT84EE&_nc_zt=23&_nc_ht=scontent.fbom12-2.fna&_nc_gid=OVOzaBb40RtdjV-v9Qo5BQ&_nc_ss=7a32e&oh=00_AfxHP8kdm9M1pr7zlqN6fJRfOPPuwn6pqvhUeup-fUyGRg&oe=69CB4F98",
  "https://scontent.fbom12-1.fna.fbcdn.net/v/t39.30808-6/509015438_9956078177772779_6221014757329455073_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=0327a3&_nc_ohc=0Vw9Q78aK-UQ7kNvwEFxngQ&_nc_oc=Adq--IHSikfTRIykHmYfjh0oR3AgzQDtsi_tkiVkUwdYxaYOQJ0E3ed8-LENZIMN704&_nc_zt=23&_nc_ht=scontent.fbom12-1.fna&_nc_gid=_CESSkCLwx7318wvFWh2YA&_nc_ss=7a32e&oh=00_AfyJ5Jx-JsNH3MO25lOgxayg0wJHca9IVC3-yKc0KUytFw&oe=69CB4957",
  "https://scontent.fbom12-1.fna.fbcdn.net/v/t39.30808-6/508420154_9955926937787903_1150588881833797091_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=0327a3&_nc_ohc=rOXPbtoiH5QQ7kNvwHF2_qq&_nc_oc=AdpnpBX06S-cdT7z_gNoGrUi9L2K7Otec5t-wAtT2X8X0DUtnpHnE21Xw6BKOQCluWE&_nc_zt=23&_nc_ht=scontent.fbom12-1.fna&_nc_gid=Rr4sN6DzNXJjVqNzGJ3MEQ&_nc_ss=7a32e&oh=00_AfwAksf2OEIgPpOcY6wte2AV2dAe6ErtayiTPzkWUHs7gA&oe=69CB6500",
  "https://scontent.fbom12-2.fna.fbcdn.net/v/t39.30808-6/509742918_9962664910447439_118351763641944379_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=0327a3&_nc_ohc=PEXyOxpEh9UQ7kNvwH7sXCp&_nc_oc=AdpjcsN8BakLmMFQ4OKj2vOjH198szK179KO-UZuoo8Qkx56uz1-uvJKS4mSaWTXLf8&_nc_zt=23&_nc_ht=scontent.fbom12-2.fna&_nc_gid=WGE79AiN4R48jQ1diSpFgA&_nc_ss=7a32e&oh=00_AfwnT5XzXB8sJsJSISVjZLBiH6Q9R4N_D6ZbdTJu49EARQ&oe=69CB3B55",
  "https://scontent.fbom12-1.fna.fbcdn.net/v/t39.30808-6/512422521_10005307586183171_2791356440074794787_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=ca4fef&_nc_ohc=6nLoKg08rMUQ7kNvwETel9o&_nc_oc=AdoxZxWba-mQqu6WXOKBqkUJ0es2Xv_itcEpnu7gNIsixK9b1CmSkfjh7FSk4jRkXYo&_nc_zt=23&_nc_ht=scontent.fbom12-1.fna&_nc_gid=GmmZU2t1y18Z2ojwJTPOtg&_nc_ss=7a32e&oh=00_Afw9PVMHW6jh35un9jGWdi9yhk7rktywuivD52BVqYa9UQ&oe=69CB3585",
  "https://scontent.fbom12-2.fna.fbcdn.net/v/t1.6435-9/100073734_2920693631311304_7968921345071251456_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=7b2446&_nc_ohc=L6GXNrWpL1wQ7kNvwGYbM-U&_nc_oc=Adq-43-y9-6dlc00bXtkY57xVHCIuJljcbv5-xvpDvK-9yuYXDKdWv-MNZ2DerdqNoM&_nc_zt=23&_nc_ht=scontent.fbom12-2.fna&_nc_gid=3p1DGTVW6y70uJ2CNi11og&_nc_ss=7a3a8&oh=00_AfwH7irbMGOGaJJc-bGULrc_bXOy5XSESVTeko7Rv-YnnQ&oe=69ECCD7D"
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="w-full bg-brand-black min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h1 className="font-serif text-5xl md:text-6xl text-brand-gold mb-6">Our Portfolio</h1>
          <div className="w-24 h-px bg-brand-gold/50 mx-auto mb-8"></div>
          <p className="text-brand-muted max-w-2xl mx-auto text-lg leading-relaxed">
            A curated collection of our finest work, showcasing the artistry and precision of our master stylists and technicians.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {IMAGES.map((src, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative aspect-square overflow-hidden group cursor-pointer border border-brand-gold/10"
              onClick={() => setSelectedImage(src)}
            >
              <img 
                src={src} 
                alt={`Gallery image ${idx + 1}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <span className="text-brand-gold uppercase tracking-[0.2em] text-sm font-semibold border border-brand-gold px-6 py-2">View</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage && (
          <div 
            className="fixed inset-0 z-50 bg-brand-black/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-12 cursor-pointer"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-8 right-8 text-brand-gold uppercase tracking-[0.2em] text-sm font-semibold hover:text-white transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              Close
            </button>
            <img 
              src={selectedImage} 
              alt="Enlarged gallery image" 
              className="max-w-full max-h-full object-contain border border-brand-gold/20"
              referrerPolicy="no-referrer"
            />
          </div>
        )}
      </div>
    </div>
  );
}
