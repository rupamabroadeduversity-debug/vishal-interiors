import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, MessageCircle, Mail } from 'lucide-react';
import { businessDetails } from '../data';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary-dark font-semibold tracking-wide uppercase mb-3">Get in Touch</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-accent mb-4 font-heading">Book Free Interior Consultation</h3>
          <p className="text-lg text-slate-600 leading-relaxed">
            Get in touch with us to schedule a site inspection, discuss design layouts, or receive a customized budget estimate for your project.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-8">
              <div className="flex gap-5">
                <div className="w-14 h-14 rounded-2xl bg-primary-light flex items-center justify-center text-primary-dark flex-shrink-0 border border-primary-light/50 shadow-inner">
                  <Phone size={26} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-accent mb-1 font-heading">Call / WhatsApp</h4>
                  <a
                    href={`tel:${businessDetails.phone}`}
                    className="text-slate-600 hover:text-primary transition-colors text-lg font-semibold"
                  >
                    {businessDetails.phone}
                  </a>
                  <p className="text-sm text-slate-400 mt-0.5 font-medium">Direct line to Vishal Interior Designer.</p>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="w-14 h-14 rounded-2xl bg-primary-light flex items-center justify-center text-primary-dark flex-shrink-0 border border-primary-light/50 shadow-inner">
                  <Mail size={26} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-accent mb-1 font-heading">Email Address</h4>
                  <a
                    href={`mailto:${businessDetails.email}`}
                    className="text-slate-600 hover:text-primary transition-colors text-lg font-semibold"
                  >
                    {businessDetails.email}
                  </a>
                  <p className="text-sm text-slate-400 mt-0.5 font-medium">Send us your floor plan or requirements via email.</p>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="w-14 h-14 rounded-2xl bg-primary-light flex items-center justify-center text-primary-dark flex-shrink-0 border border-primary-light/50 shadow-inner">
                  <MapPin size={26} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-accent mb-1 font-heading">Our Studio Address</h4>
                  <p className="text-slate-600 font-medium">{businessDetails.address}</p>
                  <p className="text-slate-600 font-medium">{businessDetails.city}</p>
                  <p className="text-sm text-slate-400 mt-1 font-medium">Muchipara · City Center · Benachity · Bidhan Nagar</p>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="w-14 h-14 rounded-2xl bg-primary-light flex items-center justify-center text-primary-dark flex-shrink-0 border border-primary-light/50 shadow-inner">
                  <Clock size={26} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-accent mb-1 font-heading">Working Hours</h4>
                  <p className="text-slate-600 font-medium">{businessDetails.hours}</p>
                  <p className="text-sm text-slate-400 mt-0.5 font-medium">Open throughout the week for consultations.</p>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="mt-12 flex flex-col sm:flex-row gap-4">
              <a
                href={`https://wa.me/${businessDetails.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                id="contact-whatsapp-cta"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-all duration-300 shadow-lg hover:shadow-emerald-500/20 text-lg"
              >
                <MessageCircle size={22} />
                Chat on WhatsApp
              </a>
              <a
                href={`tel:${businessDetails.phone}`}
                id="contact-call-cta"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-accent text-white font-bold hover:bg-primary hover:text-accent transition-all duration-300 shadow-lg text-lg"
              >
                <Phone size={22} />
                Call Studio
              </a>
            </div>
          </motion.div>

          {/* Map Integration — Durgapur Muchipara */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative h-[420px] lg:h-auto rounded-3xl overflow-hidden shadow-2xl bg-slate-100 border border-slate-200"
          >
            <iframe
              src="https://maps.google.com/maps?q=Vishal%20Interior%20Designer%20Durgapur%20Muchipara&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full"
              title="Vishal Interior Designer, Muchipara, Durgapur"
            ></iframe>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
