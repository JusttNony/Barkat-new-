import { AnimatedSection, StaggerContainer, StaggerItem } from './AnimatedSection';
import { motion } from 'framer-motion';
import { Gem, Shield, Truck, Layers, BadgeCheck } from 'lucide-react';

const features = [
  {
    icon: Gem,
    title: 'Premium Materials',
    description: 'Genuine leather and suede sourced from the finest tanneries. Every pair is built to last and exude luxury.',
    gradient: 'from-amber-500/20 to-orange-500/20',
    iconColor: 'text-amber-600',
  },
  {
    icon: Layers,
    title: '200+ Designs',
    description: 'From classic penny loafers to modern tassel and bit designs. Our extensive catalogue covers every trend.',
    gradient: 'from-blue-500/20 to-indigo-500/20',
    iconColor: 'text-blue-600',
  },
  {
    icon: Shield,
    title: 'Quality Guaranteed',
    description: 'Triple-stage quality inspection ensures zero defects. 100% replacement guarantee on manufacturing issues.',
    gradient: 'from-emerald-500/20 to-teal-500/20',
    iconColor: 'text-emerald-600',
  },
  {
    icon: Truck,
    title: 'Pan-India Delivery',
    description: 'Reliable shipping across India. Door-to-door delivery within 7-14 business days.',
    gradient: 'from-sky-500/20 to-cyan-500/20',
    iconColor: 'text-sky-600',
  },
  {
    icon: BadgeCheck,
    title: 'Competitive Pricing',
    description: 'Factory-direct pricing with transparent bulk discounts. No middlemen — maximum margins for your business.',
    gradient: 'from-rose-500/20 to-red-500/20',
    iconColor: 'text-rose-600',
  },
];

export default function Features() {
  return (
    <section id="features" className="section-padding bg-gradient-warm relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-300/20 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto relative">
        <AnimatedSection className="text-center mb-14 md:mb-20">
          <p className="text-brand-500 font-semibold text-sm tracking-widest uppercase mb-3">Why Barkat Footwear</p>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-brand-900 mb-4">
            Crafted for Excellence,
            <br className="hidden sm:block" />
            <span className="text-gradient">Built for Business</span>
          </h2>
          <p className="text-brand-600 max-w-2xl mx-auto text-lg leading-relaxed">
            Every pair tells a story of meticulous craftsmanship, premium materials, and 
            uncompromising attention to detail.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6" staggerDelay={0.08}>
          {features.map((feature) => (
            <StaggerItem key={feature.title}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="glass-card rounded-2xl p-6 md:p-8 h-full group cursor-default hover:shadow-xl hover:shadow-brand-200/50 transition-shadow duration-500"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`w-7 h-7 ${feature.iconColor}`} />
                </div>
                <h3 className="text-xl font-bold text-brand-900 mb-3">{feature.title}</h3>
                <p className="text-brand-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
