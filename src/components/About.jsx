import { motion } from 'framer-motion';
import { features } from '../data';

const About = () => {
  return (
    <section id="about" className="py-24 bg-accent text-white relative overflow-hidden">
      {/* Decorative gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-primary/15 blur-[120px]"></div>
        <div className="absolute -bottom-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-primary-dark/10 blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left: Text & Features */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-primary font-semibold tracking-wide uppercase mb-3">About The Designer</h2>
            <h3 className="text-3xl md:text-5xl font-bold mb-6 leading-tight font-heading">
              Crafting Elegant Interiors <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-light">
                For Over 20 Years
              </span>
            </h3>

            <p className="text-slate-300 text-lg mb-6 leading-relaxed">
              <strong className="text-white">Vishal Interior Designer</strong> has been at the forefront of interior decoration, bespoke furniture styling, and turnkey renovations in Durgapur since 2004.
            </p>

            <p className="text-slate-400 text-base mb-8 leading-relaxed">
              We specialize in blending luxury aesthetics with daily practicality. Our studio handles everything — from 2D drafts and 3D architectural mockups to material sourcing and final woodcraft. We deliver stress-free turnkey execution, saving you time and avoiding vendor coordination issues.
            </p>

            <div className="space-y-6">
              {features.map((feature, idx) => {
                const Icon = feature.icon;
                return (
                  <div key={idx} className="flex gap-4">
                    <div className="flex-shrink-0 mt-1 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-primary border border-white/10">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold mb-1 font-heading text-white">{feature.title}</h4>
                      <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right: Video Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-white/10 relative">
              <video 
                src="/remove_the_person_only_the_roo.mp4" 
                autoPlay 
                loop 
                muted 
                playsInline
                className="w-full h-full object-cover pointer-events-none"
              ></video>
              <div className="absolute inset-0 bg-accent/40 pointer-events-none"></div>
            </div>

            {/* Stats Card */}
            <div className="absolute -bottom-8 -left-8 rounded-2xl p-6 hidden md:block bg-primary shadow-2xl text-accent border border-primary-dark/20">
              <div className="font-extrabold text-4xl mb-1 font-heading">20+ <span className="text-xl">Years</span></div>
              <div className="text-accent/90 text-sm font-semibold">Transforming Durgapur Homes</div>
            </div>

            {/* Second accent card */}
            <div className="absolute -top-6 -right-4 rounded-2xl p-4 hidden md:block bg-white/5 backdrop-blur border border-white/10 shadow-xl">
              <div className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">Our Studio Address</div>
              <div className="text-white font-bold text-lg font-heading">Jadabendra Panja Ave</div>
              <div className="text-primary text-sm font-medium">Muchipara, Durgapur - 713212</div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
