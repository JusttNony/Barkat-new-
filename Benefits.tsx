import { AnimatedSection } from './AnimatedSection';
import { motion } from 'framer-motion';
import { TrendingUp, Clock, Award, HeartHandshake } from 'lucide-react';

const benefits = [
  {
    icon: TrendingUp,
    title: 'Maximize Your Margins',
    description: 'Direct factory pricing eliminates middlemen. Our bulk buyers enjoy 40-60% better margins compared to traditional wholesale channels.',
    stat: '60%',
    statLabel: 'Better margins',
  },
  {
    icon: Clock,
    title: 'Fast Turnaround',
    description: 'From order confirmation to dispatch in just 7 days. Our streamlined production ensures you never run out of stock.',
    stat: '7',
    statLabel: 'Days turnaround',
  },
  {
    icon: Award,
    title: 'Zero Defect Policy',
    description: 'Triple-stage quality checks at cutting, stitching, and finishing. Less than 0.1% defect rate across 1 million pairs delivered.',
    stat: '0.1%',
    statLabel: 'Defect rate',
  },
  {
    icon: HeartHandshake,
    title: 'Dedicated Account Manager',
    description: 'Every bulk buyer gets a personal account manager for seamless ordering, custom requests, and priority support.',
    stat: '24/7',
    statLabel: 'Support',
  },
];

export default function Benefits() {
  return (
    <section id="benefits" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-gold-400/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-400/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Image */}
          <AnimatedSection direction="left">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-tr from-gold-400/20 to-brand-400/10 rounded-3xl blur-2xl" />
              <div className="relative rounded-3xl overflow-hidden border border-white/10">
                <img
                  src="https://images.pexels.com/photos/5894231/pexels-photo-5894231.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                  alt="Artisan craftsman handmaking premium leather loafers at Barkat Footwear"
                  className="w-full h-[350px] md:h-[500px] object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-950/60 via-transparent to-transparent" />
                
                {/* Overlay stats card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="absolute bottom-6 left-6 right-6 glass rounded-2xl p-5"
                >
                  <p className="text-white font-semibold mb-1">Handcrafted Excellence</p>
                  <p className="text-white/60 text-sm">Every pair passes through 47 quality checkpoints before reaching your store.</p>
                </motion.div>
              </div>
            </div>
          </AnimatedSection>

          {/* Right - Benefits */}
          <div>
            <AnimatedSection direction="right">
              <p className="text-gold-500 font-semibold text-sm tracking-widest uppercase mb-3">The Barkat Advantage</p>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6 leading-tight">
                Why 12+ Retailers
                <br />
                <span className="text-gradient-gold">Choose Barkat</span>
              </h2>
              <p className="text-white/50 text-lg mb-10 leading-relaxed">
                We don't just supply shoes — we empower your business with exceptional 
                products, competitive pricing, and a partnership you can rely on.
              </p>
            </AnimatedSection>

            <div className="space-y-5">
              {benefits.map((benefit, i) => (
                <AnimatedSection key={benefit.title} delay={i * 0.1} direction="right">
                  <motion.div
                    whileHover={{ x: 8 }}
                    className="glass rounded-2xl p-5 md:p-6 flex gap-5 group cursor-default"
                  >
                    <div className="shrink-0">
                      <div className="w-12 h-12 rounded-xl bg-gold-400/15 flex items-center justify-center group-hover:bg-gold-400/25 transition-colors">
                        <benefit.icon className="w-6 h-6 text-gold-400" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-3 mb-1">
                        <h3 className="text-white font-bold text-lg">{benefit.title}</h3>
                        <div className="text-right shrink-0">
                          <div className="text-gold-400 font-bold text-lg">{benefit.stat}</div>
                          <div className="text-white/40 text-[10px] uppercase tracking-wider">{benefit.statLabel}</div>
                        </div>
                      </div>
                      <p className="text-white/50 text-sm leading-relaxed">{benefit.description}</p>
                    </div>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
