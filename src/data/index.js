import { Home, Utensils, Lightbulb, Hammer, Armchair, Palette, ShieldCheck, MapPin, Award, Sparkles } from 'lucide-react';

export const navLinks = [
  { name: 'Services', href: '#services' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#portfolio' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'FAQ', href: '#faq' },
];

export const services = [
  {
    id: 1,
    title: 'Residential Interior Design',
    description: 'Bespoke design plans for living rooms, bedrooms, dining halls, and complete flats, tailored specifically to your lifestyle and taste.',
    icon: Home,
    color: 'from-amber-600 to-amber-800',
  },
  {
    id: 2,
    title: 'Modular Kitchens',
    description: 'Sleek, highly functional kitchens built using marine plywood, premium laminates, and soft-close smart storage accessories.',
    icon: Utensils,
    color: 'from-neutral-700 to-neutral-900',
  },
  {
    id: 3,
    title: 'False Ceilings & Lighting',
    description: 'Modern gypsum and POP false ceiling concepts integrated with warm ambient LED strips, COB spotlights, and custom fixtures.',
    icon: Lightbulb,
    color: 'from-amber-500 to-amber-700',
  },
  {
    id: 4,
    title: 'Turnkey Execution',
    description: 'Stress-free, end-to-end site management including plumbing, electrical work, paint finishing, and final structural styling.',
    icon: Hammer,
    color: 'from-neutral-800 to-neutral-950',
  },
  {
    id: 5,
    title: 'Custom Furniture',
    description: 'Elegant custom-crafted wardrobes, TV media walls, luxury sofas, dining sets, and space-saving folding beds designed and built locally.',
    icon: Armchair,
    color: 'from-amber-700 to-amber-900',
  },
  {
    id: 6,
    title: '2D & 3D Design Layouts',
    description: 'Accurate floor space planning and photorealistic 3D renderings to help you visualize your dream interiors before execution begins.',
    icon: Palette,
    color: 'from-neutral-600 to-neutral-800',
  },
];

export const features = [
  {
    title: 'Transforming Spaces Since 2004',
    description: 'Over 20 years of trusted local experience designing durable, gorgeous home and commercial interiors in the Durgapur industrial belt.',
    icon: Award,
  },
  {
    title: 'Local Muchipara Presence',
    description: 'Centrally located on Jadabendra Panja Ave, Muchipara. We are easily accessible for on-site visits and fast project coordination.',
    icon: MapPin,
  },
  {
    title: 'Quality-First Turnkey Service',
    description: 'We manage every aspect of the project — sourcing top materials, employing skilled carpenters, and delivering on-time results.',
    icon: ShieldCheck,
  },
  {
    title: 'Custom Budget Optimization',
    description: 'We balance aesthetics with practicality, creating personalized packages that deliver maximum value for your budget.',
    icon: Sparkles,
  },
];

export const portfolio = [
  {
    id: 1,
    title: 'Modern Living Room with TV Wall',
    category: 'Residential',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    title: 'Premium Modular Kitchen',
    category: 'Modular Kitchen',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    title: 'Luxury Master Bedroom Design',
    category: 'Residential',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    title: 'Contemporary Dining Space',
    category: 'Residential',
    image: 'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 5,
    title: 'Executive Corporate Office',
    category: 'Commercial',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 6,
    title: 'False Ceiling & Accent Lighting',
    category: 'False Ceiling',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'Rajesh K.',
    role: 'Flat Owner, Muchipara',
    content: 'Vishal and his team transformed our flat in Muchipara into a luxury home. Their modular kitchen design is incredibly space-efficient, and they finished the work right on schedule!',
    rating: 5,
  },
  {
    id: 2,
    name: 'Dr. Amit S.',
    role: 'Clinic Owner, City Center',
    content: 'I hired them for my new clinic\'s interiors. The false ceiling and custom lighting make the space feel calm and highly professional. Very satisfied with their turnkey execution.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Priya D.',
    role: 'Homeowner, Benachity',
    content: 'Excellent 3D designs. They helped me visualize the entire living room layout before construction began. The final hand-crafted custom furniture looks exactly like the 3D renders.',
    rating: 5,
  },
];

export const faqs = [
  {
    question: 'Which areas in Durgapur do you serve?',
    answer: 'We primarily design and decorate properties in Durgapur, including Muchipara, City Center, Benachity, Bidhan Nagar, and surrounding residential communities. We also take up premium projects in nearby cities like Asansol and Raniganj.',
  },
  {
    question: 'How do you structure the design and execution process?',
    answer: 'Our workflow consists of 4 main phases: (1) Free Initial Consultation and Site Measurement, (2) 2D Space Layout and 3D Visual Rendering, (3) Material Selection and Budget Estimation, and (4) Turnkey Carpentry, False Ceiling, and Electrical Execution.',
  },
  {
    question: 'What is the estimated cost of a modular kitchen or living room project?',
    answer: 'Prices vary based on project dimensions, choice of materials (e.g., plywood grade, laminate finish, acrylic panels), and accessory hardware. We provide a transparent, line-itemized quote matching your budget after our initial site inspection.',
  },
  {
    question: 'Do you manage complete turnkey interior renovations?',
    answer: 'Yes. As a full-service provider, we take care of all coordination between carpenters, electric contractors, painters, and plumbers. You do not need to coordinate with multiple vendors — we handle everything.',
  },
  {
    question: 'Can you design and execute layouts in accordance with Vastu?',
    answer: 'Absolutely. We are well-versed in designing layouts and furniture arrangements that align with traditional Vastu Shastra principles to ensure balance, harmony, and positive energy flow in your home.',
  },
];

export const businessDetails = {
  name: 'Vishal Interior Designer',
  tagline: 'Premium Interior Design & Decoration',
  address: 'Jadabendra Panja Ave, Muchipara, Industrial Area',
  city: 'Durgapur, West Bengal - 713212',
  phone: '+91 94757 52828',
  whatsapp: '919475752828',
  email: 'vishalinterior007@gmail.com',
  hours: 'Mon – Sun: 9:00 AM – 8:00 PM',
};
