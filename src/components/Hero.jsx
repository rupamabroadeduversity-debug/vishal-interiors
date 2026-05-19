import { motion } from 'framer-motion';
import { ArrowRight, Star, Sparkles } from 'lucide-react';
import { businessDetails } from '../data';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-gradient-to-b from-primary-light via-white to-primary-light/10">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-primary/10 blur-3xl opacity-60"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-primary-dark/5 blur-3xl opacity-60"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary-light/40 blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center md:text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border border-primary-light mb-6 text-sm font-medium text-primary-dark">
              <Sparkles className="w-4 h-4 text-primary" />
              <span>Premium Interior &amp; Decoration in Durgapur</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-accent leading-tight mb-6">
              Premium Interior Design for Homes &amp;{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-dark to-primary">
                Workspaces
              </span>
            </h1>

            <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-xl mx-auto md:mx-0 leading-relaxed">
              Bespoke space planning, luxury modular kitchens, modular furniture, and custom false ceilings — designed and executed with over 20 years of local trust in Durgapur.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
              <a
                href={`https://wa.me/${businessDetails.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-whatsapp-cta"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-accent hover:bg-primary text-white hover:text-accent font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-primary/30 flex items-center justify-center gap-2"
              >
                Book Free Consultation
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#portfolio"
                id="hero-projects-link"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-slate-800 border border-slate-200 hover:border-primary font-semibold text-lg transition-all hover:bg-primary-light/50 flex items-center justify-center"
              >
                Explore Projects
              </a>
            </div>

            {/* Trust signals */}
            <div className="mt-10 flex items-center gap-6 justify-center md:justify-start text-sm text-slate-500">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
                <span className="ml-1 font-medium text-slate-700">5.0 Rating</span>
              </div>
              <span className="text-slate-300">|</span>
              <span>20+ Years Excellence</span>
              <span className="text-slate-300">|</span>
              <span>Muchipara, Durgapur</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5] md:aspect-square border border-primary-light">
              <img
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80"
                alt="Luxury living room design by Vishal Interior Designer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-accent/70 to-transparent"></div>

              {/* Floating Badge */}
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl p-4 flex items-center gap-4 bg-white/95 backdrop-blur-sm shadow-xl border border-primary-light">
                <div className="w-12 h-12 rounded-full bg-primary-light flex items-center justify-center flex-shrink-0 text-primary-dark">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-accent">Vishal Interior Designer</p>
                  <p className="text-sm text-primary-dark font-medium">Jadabendra Panja Ave · Muchipara · Durgapur</p>
                </div>
              </div>
            </div>

            {/* Floating stat card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="absolute -top-6 -right-4 bg-primary text-accent rounded-2xl p-4 shadow-xl hidden md:block border border-primary-dark/20"
            >
              <p className="text-2xl font-extrabold text-center">100+</p>
              <p className="text-sm font-medium opacity-90 text-center">Projects Done</p>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
