import { AnimatedSection } from './AnimatedSection';
import { motion } from 'framer-motion';

const stats = [
  { value: '10+', label: 'Years of Expertise', icon: '🏭' },
  { value: '12+', label: 'Retail Partners', icon: '🤝' },
  { value: '1M+', label: 'Pairs Delivered', icon: '📦' },
];

export default function SocialProof() {
  return (
    <section className="section-padding bg-brand-50 relative overflow-hidden">
      {/* Subtle background element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-200/30 rounded-full blur-[100px]" />
      
      <div className="max-w-7xl mx-auto relative">
        <AnimatedSection className="text-center mb-12 md:mb-16">
          <p className="text-brand-500 font-semibold text-sm tracking-widest uppercase mb-3">Trusted Worldwide</p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-900">
            Powering Retailers Across India
          </h2>
        </AnimatedSection>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
          {stats.map((stat, i) => (
            <AnimatedSection key={stat.label} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -5, scale: 1.02 }}
                className="glass-card rounded-2xl p-6 md:p-8 text-center group cursor-default"
              >
                <span className="text-3xl md:text-4xl mb-3 block group-hover:scale-110 transition-transform duration-300">{stat.icon}</span>
                <div className="text-2xl md:text-3xl font-bold text-brand-900 mb-1">{stat.value}</div>
                <div className="text-sm text-brand-600">{stat.label}</div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
