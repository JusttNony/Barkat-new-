import { AnimatedSection } from './AnimatedSection';
import { MapPin, Phone, Mail, Clock, ChevronRight } from 'lucide-react';

const footerLinks = {
  'Collection': ['Classic Loafers', 'Tassel Loafers', 'Suede Loafers', 'Horsebit Loafers', 'Driving Moccasins', 'Patent Leather'],
  'Company': ['About Us', 'Our Factory', 'Quality Standards', 'Careers', 'Blog', 'Press'],
  'For Buyers': ['Bulk Pricing', 'Private Labeling', 'Order Process', 'Shipping Info', 'Payment Terms', 'Return Policy'],
};

export default function Footer() {
  return (
    <footer className="bg-brand-950 text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400/30 to-transparent" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-800/20 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-20 pb-8 relative">
        {/* Top section */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10 md:gap-8 mb-14">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <AnimatedSection>
              <div className="flex items-center gap-2 mb-5">
                <div className="w-10 h-10 rounded-xl bg-gold-400/20 flex items-center justify-center font-serif font-bold text-lg text-gold-400">
                  B
                </div>
                <span className="font-serif text-2xl font-bold tracking-tight">BARKAT</span>
              </div>
              <p className="text-white/50 leading-relaxed mb-6 max-w-sm text-sm">
                India's trusted manufacturer of premium handcrafted loafers. 
                10+ years of excellence in footwear craftsmanship, serving 
                12+ retailers across India.
              </p>

              <div className="space-y-3">
                <a href="#" className="flex items-start gap-3 text-white/50 hover:text-white/80 transition-colors text-sm group">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-gold-400/60 group-hover:text-gold-400" />
                  <span>Plot 45, Footwear Industrial Zone, Agra, Uttar Pradesh 282001, India</span>
                </a>
                <a href="tel:+919876543210" className="flex items-center gap-3 text-white/50 hover:text-white/80 transition-colors text-sm group">
                  <Phone className="w-4 h-4 shrink-0 text-gold-400/60 group-hover:text-gold-400" />
                  <span>+91 98765 43210</span>
                </a>
                <a href="mailto:bulk@barkatfootwear.com" className="flex items-center gap-3 text-white/50 hover:text-white/80 transition-colors text-sm group">
                  <Mail className="w-4 h-4 shrink-0 text-gold-400/60 group-hover:text-gold-400" />
                  <span>bulk@barkatfootwear.com</span>
                </a>
                <div className="flex items-center gap-3 text-white/50 text-sm">
                  <Clock className="w-4 h-4 shrink-0 text-gold-400/60" />
                  <span>Mon–Sat: 9:00 AM – 7:00 PM IST</span>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <AnimatedSection>
                <h3 className="font-semibold text-sm text-white/80 uppercase tracking-wider mb-4">{title}</h3>
                <ul className="space-y-2.5">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-white/40 hover:text-white/80 transition-colors text-sm inline-flex items-center gap-1 group"
                      >
                        <ChevronRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </AnimatedSection>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <AnimatedSection>
          <div className="rounded-2xl bg-white/5 border border-white/10 p-6 md:p-8 mb-12">
            <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-8">
              <div className="flex-1">
                <h3 className="text-lg font-bold mb-1">Stay Updated on New Collections</h3>
                <p className="text-white/50 text-sm">Get first access to new designs, seasonal collections, and exclusive bulk offers.</p>
              </div>
              <div className="flex gap-3 flex-1 max-w-md">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-gold-400/50 focus:ring-1 focus:ring-gold-400/30 transition-all"
                />
                <button className="btn-primary px-6 py-3 rounded-xl text-sm font-semibold whitespace-nowrap">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-xs">
            © 2025 Barkat Footwear Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-white/30 hover:text-white/60 transition-colors text-xs">Privacy Policy</a>
            <a href="#" className="text-white/30 hover:text-white/60 transition-colors text-xs">Terms of Service</a>
            <a href="#" className="text-white/30 hover:text-white/60 transition-colors text-xs">Sitemap</a>
          </div>
          {/* Social icons */}
          <div className="flex items-center gap-3">
            {['𝕏', 'in', 'f', '📸'].map((icon, i) => (
              <a
                key={i}
                href="#"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all text-xs font-bold"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
