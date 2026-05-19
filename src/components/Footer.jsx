import { Palette } from 'lucide-react';
import { businessDetails, navLinks } from '../data';

const Footer = () => {
  return (
    <footer className="bg-accent text-slate-400 py-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 border-b border-white/5 pb-12">
          
          <div className="md:col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-white/5 to-white/10 flex items-center justify-center text-primary shadow-md">
                <Palette size={20} />
              </div>
              <span className="font-heading font-bold text-2xl text-white">
                Vishal <span className="text-primary">Interiors</span>
              </span>
            </div>
            <p className="text-slate-300 mb-6 max-w-sm leading-relaxed">
              Premium residential and commercial interior decoration, space planning, modular kitchen design, and turnkey renovations in Durgapur.
            </p>
            <div className="flex gap-4">
              <a href={`https://wa.me/${businessDetails.whatsapp}`} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-accent transition-colors border border-white/10 text-slate-200">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm font-heading">Quick Links</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-primary transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm font-heading">Contact Details</h4>
            <ul className="space-y-3 text-slate-300 text-sm">
              <li className="font-semibold text-white text-base">{businessDetails.phone}</li>
              <li>{businessDetails.address}</li>
              <li>{businessDetails.city}</li>
              <li className="mt-4 pt-4 border-t border-white/5 text-primary font-semibold">
                {businessDetails.hours}
              </li>
            </ul>
          </div>
          
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Vishal Interior Designer. All rights reserved.</p>
          <div className="mt-4 md:mt-0 flex items-center gap-2">
            <span>Concept Mockup by</span>
            <span className="font-bold text-white">Pantechsoft</span>
          </div>
        </div>
        
        <div className="mt-6 text-center text-xs text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Disclaimer: This is a concept mockup created by Pantechsoft for demonstration purposes to showcase modern digital positioning and lead generation funnels for local interior design professionals.
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;
