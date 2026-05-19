import { motion } from 'framer-motion';
import { services } from '../data';

const Services = () => {
  return (
    <section id="services" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary-dark font-semibold tracking-wide uppercase mb-3">Our Services</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-accent mb-6 font-heading">Complete Interior Design Solutions</h3>
          <p className="text-lg text-slate-600 leading-relaxed">
            From initial 2D layout planning to detailed 3D renderings and final on-site turnkey carpentry execution, we design spaces that inspire.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group p-8 rounded-3xl bg-slate-50 hover:bg-white border border-slate-100 hover:border-primary-light hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent to-accent-light flex items-center justify-center text-primary mb-6 shadow-md group-hover:scale-110 transition-transform duration-300">
                  <Icon size={28} />
                </div>
                <h4 className="text-xl font-bold text-accent mb-3 font-heading">{service.title}</h4>
                <p className="text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <a
            href="#contact"
            id="services-consultation-cta"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-accent text-white font-semibold hover:bg-primary hover:text-accent transition-all duration-300 shadow-lg hover:shadow-primary/20 text-lg"
          >
            Start Your Free Consultation
          </a>
        </div>

      </div>
    </section>
  );
};

export default Services;
