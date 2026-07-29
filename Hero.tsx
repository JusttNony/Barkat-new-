import { motion } from 'framer-motion';
import { ChevronRight, Play, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-hero">
      {/* Ambient background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-400/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gold-400/8 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-800/30 rounded-full blur-[150px]" />
      </div>

      {/* Subtle grid overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
        backgroundSize: '60px 60px'
      }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 md:pt-32 md:pb-24 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 md:mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-white/80 text-sm font-medium">2025 Collection Now Available</span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-[1.1] mb-6"
            >
              Premium
              <br />
              <span className="text-gradient-gold">Handcrafted</span>
              <br />
              Loafers
            </motion.h1>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-white/60 max-w-lg mx-auto lg:mx-0 mb-8 md:mb-10 leading-relaxed"
            >
              Explore our exclusive catalogue of 200+ premium loafer designs. 
              Crafted for discerning retailers and bulk buyers who demand 
              exceptional quality at wholesale prices.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <a
                href="#catalogue"
                className="btn-primary px-8 py-4 rounded-2xl text-base font-semibold inline-flex items-center justify-center gap-2 group"
              >
                Browse Full Catalogue
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#products"
                className="px-8 py-4 rounded-2xl text-base font-semibold text-white border border-white/20 hover:bg-white/10 transition-all inline-flex items-center justify-center gap-2 group"
              >
                <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
                View Collection
              </a>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-10 md:mt-12 flex flex-wrap gap-6 md:gap-8 justify-center lg:justify-start"
            >
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-white">200+</div>
                <div className="text-xs md:text-sm text-white/50 mt-1">Designs</div>
              </div>
              <div className="w-px h-12 bg-white/20 hidden sm:block" />
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-white">12+</div>
                <div className="text-xs md:text-sm text-white/50 mt-1">Retailers</div>
              </div>
              <div className="w-px h-12 bg-white/20 hidden sm:block" />
              <div className="text-center">
                <div className="flex items-center gap-1 justify-center">
                  <Star className="w-5 h-5 text-gold-400 fill-gold-400" />
                  <span className="text-2xl md:text-3xl font-bold text-white">4.9</span>
                </div>
                <div className="text-xs md:text-sm text-white/50 mt-1">Rating</div>
              </div>
            </motion.div>
          </div>

          {/* Right - Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative lg:pl-8"
          >
            <div className="relative">
              {/* Glow effect behind image */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-gold-400/20 via-brand-400/10 to-transparent rounded-3xl blur-2xl" />
              
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-black/30 border border-white/10">
                <img
                  src="https://images.pexels.com/photos/29258015/pexels-photo-29258015.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                  alt="Collection of premium Barkat Footwear leather loafers"
                  className="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-cover"
                  loading="eager"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-950/60 via-transparent to-transparent" />
                
                {/* Floating badge */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="absolute bottom-6 left-6 right-6 glass rounded-2xl p-4"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-semibold text-sm">New Arrivals</p>
                      <p className="text-white/60 text-xs mt-0.5">45+ styles added this season</p>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-gold-400/20 flex items-center justify-center">
                      <ChevronRight className="w-5 h-5 text-gold-400" />
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Floating card - top right */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 md:top-4 md:-right-8 glass rounded-2xl p-3 md:p-4 shadow-xl"
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                    <span className="text-emerald-400 text-sm">✓</span>
                  </div>
                  <div>
                    <p className="text-white text-xs font-semibold">MOQ 50 Pairs</p>
                    <p className="text-white/50 text-[10px]">Flexible orders</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient transition */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-brand-50 to-transparent" />
    </section>
  );
}
