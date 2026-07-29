import { AnimatedSection } from './AnimatedSection';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Phone } from 'lucide-react';

export default function CTA() {
  return (
    <section id="catalogue" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gold-400/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-brand-400/10 rounded-full blur-[100px]" />
      </div>

      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: 'radial-gradient(rgba(255,255,255,0.3) 1px, transparent 1px)',
        backgroundSize: '30px 30px'
      }} />

      <div className="max-w-4xl mx-auto relative text-center">
        <AnimatedSection>
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-block mb-6"
          >
            <span className="text-6xl md:text-7xl">👞</span>
          </motion.div>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight">
            Ready to Elevate
            <br />
            <span className="text-gradient-gold">Your Shoe Business?</span>
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Download our complete catalogue with 200+ premium loafer designs, 
            wholesale pricing, and everything you need to place your first order.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.3}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="#"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary px-10 py-4 rounded-2xl text-base font-semibold inline-flex items-center justify-center gap-2.5 group"
            >
              <Download className="w-5 h-5" />
              Download Catalogue (PDF)
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.a>
            <motion.a
              href="tel:+919876543210"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="px-10 py-4 rounded-2xl text-base font-semibold text-white border-2 border-white/20 hover:bg-white/10 transition-all inline-flex items-center justify-center gap-2.5"
            >
              <Phone className="w-5 h-5" />
              Call: +91 98765 43210
            </motion.a>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.4}>
          <div className="mt-10 flex flex-wrap justify-center gap-6 md:gap-10">
            <div className="flex items-center gap-2 text-white/50 text-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Free catalogue download
            </div>
            <div className="flex items-center gap-2 text-white/50 text-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              No commitment required
            </div>
            <div className="flex items-center gap-2 text-white/50 text-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Instant WhatsApp support
            </div>
          </div>
        </AnimatedSection>

        {/* Trust badges */}
        <AnimatedSection delay={0.5} className="mt-14">
          <div className="glass rounded-2xl p-6 md:p-8 inline-block">
            <div className="flex flex-wrap justify-center gap-8 md:gap-12 items-center">
              <div className="text-center">
                <div className="text-2xl font-bold text-white">ISO 9001</div>
                <div className="text-xs text-white/40 mt-1">Certified</div>
              </div>
              <div className="w-px h-10 bg-white/10 hidden sm:block" />
              <div className="text-center">
                <div className="text-2xl font-bold text-white">BIS</div>
                <div className="text-xs text-white/40 mt-1">Approved</div>
              </div>
              <div className="w-px h-10 bg-white/10 hidden sm:block" />
              <div className="text-center">
                <div className="text-2xl font-bold text-white">MSME</div>
                <div className="text-xs text-white/40 mt-1">Registered</div>
              </div>
              <div className="w-px h-10 bg-white/10 hidden sm:block" />
              <div className="text-center">
                <div className="text-2xl font-bold text-white">GST</div>
                <div className="text-xs text-white/40 mt-1">Verified</div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
