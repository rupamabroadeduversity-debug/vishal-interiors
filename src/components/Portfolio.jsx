import { motion } from 'framer-motion';
import { portfolio } from '../data';
import { Sparkles } from 'lucide-react';

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-24 bg-accent text-white border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-primary font-semibold tracking-wide uppercase mb-3">Our Work Portfolio</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-white font-heading">Showcasing Luxury &amp; Comfort</h3>
            <p className="text-slate-400 mt-4 max-w-lg leading-relaxed">
              Explore our completed residential interiors, space-saving modular kitchens, custom carpentry, and false ceiling installations.
            </p>
          </div>
          <div className="flex items-center gap-2 px-5 py-3 rounded-full bg-white/5 border border-white/10 text-primary text-sm font-semibold shadow-inner">
            <Sparkles size={16} />
            <span>Muchipara · City Center · Benachity · Bidhan Nagar</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolio.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative rounded-3xl overflow-hidden h-80 w-full shadow-lg border border-white/5 cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-accent/90 via-accent/25 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-300"></div>

              <div className="absolute bottom-0 left-0 w-full p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <span className="inline-block px-3 py-1 rounded-full bg-primary text-accent text-xs font-bold uppercase tracking-wider mb-2">
                  {item.category}
                </span>
                <h4 className="text-white font-bold text-xl font-heading leading-snug">{item.title}</h4>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Portfolio;
