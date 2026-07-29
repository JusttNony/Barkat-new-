import { AnimatedSection, StaggerContainer, StaggerItem } from './AnimatedSection';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const products = [
  {
    name: 'Classic Penny Loafers',
    category: 'Formal Collection',
    image: 'https://images.pexels.com/photos/31452056/pexels-photo-31452056.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    colors: '12 Colors',
    sizes: 'UK 5–12',
    moq: 'MOQ: 50 pairs',
    tag: 'Bestseller',
  },
  {
    name: 'Tassel Loafers',
    category: 'Premium Range',
    image: 'https://images.pexels.com/photos/13921018/pexels-photo-13921018.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    colors: '8 Colors',
    sizes: 'UK 5–12',
    moq: 'MOQ: 50 pairs',
    tag: 'New',
  },
  {
    name: 'Suede Slip-Ons',
    category: 'Casual Line',
    image: 'https://images.pexels.com/photos/15127337/pexels-photo-15127337.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    colors: '10 Colors',
    sizes: 'UK 5–12',
    moq: 'MOQ: 30 pairs',
    tag: 'Popular',
  },
  {
    name: 'Horsebit Loafers',
    category: 'Luxury Edit',
    image: 'https://images.pexels.com/photos/31452059/pexels-photo-31452059.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    colors: '6 Colors',
    sizes: 'UK 5–12',
    moq: 'MOQ: 50 pairs',
    tag: 'Premium',
  },
  {
    name: 'Driving Moccasins',
    category: 'Comfort Series',
    image: 'https://images.pexels.com/photos/8193568/pexels-photo-8193568.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    colors: '14 Colors',
    sizes: 'UK 5–12',
    moq: 'MOQ: 30 pairs',
    tag: 'Trending',
  },
  {
    name: 'Patent Leather Loafers',
    category: 'Evening Collection',
    image: 'https://images.pexels.com/photos/13923530/pexels-photo-13923530.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    colors: '5 Colors',
    sizes: 'UK 5–12',
    moq: 'MOQ: 50 pairs',
    tag: 'Elegant',
  },
];

const tagColors: Record<string, string> = {
  Bestseller: 'bg-amber-500/90 text-white',
  New: 'bg-emerald-500/90 text-white',
  Popular: 'bg-blue-500/90 text-white',
  Premium: 'bg-purple-500/90 text-white',
  Trending: 'bg-rose-500/90 text-white',
  Elegant: 'bg-brand-800/90 text-white',
};

export default function ProductShowcase() {
  return (
    <section id="products" className="section-padding bg-brand-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gold-500/10 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto relative">
        <AnimatedSection className="text-center mb-14 md:mb-20">
          <p className="text-brand-500 font-semibold text-sm tracking-widest uppercase mb-3">Our Collection</p>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-brand-900 mb-4">
            Loafers That Define
            <br className="hidden sm:block" />
            <span className="text-gradient">Style & Sophistication</span>
          </h2>
          <p className="text-brand-600 max-w-2xl mx-auto text-lg">
            Browse our curated selection of premium loafers. Each design is available 
            for bulk orders with full customization options.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8" staggerDelay={0.1}>
          {products.map((product) => (
            <StaggerItem key={product.name}>
              <motion.div
                whileHover={{ y: -10 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-brand-300/30 transition-all duration-500 border border-brand-100/50"
              >
                {/* Image */}
                <div className="relative overflow-hidden aspect-[4/3]">
                  <motion.img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.6 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                  
                  {/* Tag */}
                  <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold ${tagColors[product.tag] || 'bg-brand-500 text-white'}`}>
                    {product.tag}
                  </span>
                  
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-brand-900/0 group-hover:bg-brand-900/20 transition-all duration-300 flex items-center justify-center">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileHover={{ opacity: 1, scale: 1 }}
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    >
                      <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
                        <ArrowUpRight className="w-5 h-5 text-brand-900" />
                      </div>
                    </motion.div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 md:p-6">
                  <p className="text-xs font-semibold text-brand-500 uppercase tracking-wider mb-1">{product.category}</p>
                  <h3 className="text-lg font-bold text-brand-900 mb-3 group-hover:text-brand-700 transition-colors">{product.name}</h3>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-brand-600">
                    <span className="px-2.5 py-1 rounded-full bg-brand-100/80">{product.colors}</span>
                    <span className="px-2.5 py-1 rounded-full bg-brand-100/80">{product.sizes}</span>
                    <span className="px-2.5 py-1 rounded-full bg-gold-500/10 text-brand-700 font-semibold">{product.moq}</span>
                  </div>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <AnimatedSection delay={0.4} className="text-center mt-12">
          <a
            href="#catalogue"
            className="btn-primary px-10 py-4 rounded-2xl text-base font-semibold inline-flex items-center gap-2 group"
          >
            View Full Catalogue — 200+ Designs
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}
