/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Pizza, 
  MapPin, 
  Phone, 
  Clock, 
  Facebook, 
  ChevronRight, 
  Menu as MenuIcon, 
  X, 
  Star, 
  ArrowRight,
  ShoppingBag
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Menu', href: '#menu' },
    { name: 'About', href: '#about' },
    { name: 'Visit Us', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-charcoal/95 backdrop-blur-md py-3 shadow-lg border-b border-white/10' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <a href="#" className="flex items-center gap-2 group">
          <div className="flex flex-col leading-none">
            <span className="logo-text text-3xl">Crust</span>
            <span className="logo-text-solid text-sm -mt-1 tracking-[0.2em]">Pizzarium</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-parchment/80 hover:text-pink font-medium transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#menu" 
            className="bg-pink hover:bg-pink/90 text-white px-6 py-2.5 rounded-full font-bold transition-all transform hover:scale-105 active:scale-95 shadow-lg"
          >
            Order Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-parchment p-2"
          onClick={() => setMobileMenuOpen(true)}
        >
          <MenuIcon size={28} />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-charcoal z-[60] flex flex-col p-8"
          >
            <div className="flex justify-end">
              <button onClick={() => setMobileMenuOpen(false)} className="text-parchment p-2">
                <X size={32} />
              </button>
            </div>
            <div className="flex flex-col items-center justify-center flex-1 gap-8 text-center">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-3xl font-serif text-parchment hover:text-pink"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#menu" 
                onClick={() => setMobileMenuOpen(false)}
                className="bg-pink text-white px-10 py-4 rounded-full text-xl font-bold shadow-xl"
              >
                Order Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-charcoal z-0" />
      <div className="absolute inset-0 z-1 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-from)_0%,_transparent_70%)] from-pink/10 via-transparent to-transparent opacity-50" />
      <div className="grain-overlay absolute inset-0 z-2" />
      
      {/* Decorative SVG Dough / Flour Flakes */}
      <div className="absolute inset-0 z-1 pointer-events-none">
        <motion.div 
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-[20%] right-[10%] opacity-10"
        >
          <Pizza size={180} className="text-pink" />
        </motion.div>
        <motion.div 
          animate={{ y: [0, 15, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 5, repeat: Infinity, delay: 1 }}
          className="absolute bottom-[15%] left-[5%] opacity-10"
        >
          <div className="w-32 h-32 rounded-full border-4 border-dashed border-pink/30" />
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
        >
          <div className="mb-8 flex justify-center">
             <div className="flex flex-col leading-none items-center">
                <span className="logo-text text-6xl md:text-9xl">Crust</span>
                <span className="logo-text-solid text-xl md:text-3xl -mt-2 tracking-[0.3em]">Pizzarium</span>
              </div>
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-parchment tracking-tighter leading-none mb-8">
            ROMA<br />
            <span className="text-pink italic font-serif">NAGA.</span>
          </h1>
          <p className="text-lg md:text-xl text-parchment/40 max-w-xl mx-auto mb-12 font-medium tracking-wide">
            Artisan al taglio pizza. Baked fresh. Cut to order. 
            The soul of Rome in the heart of Naga.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#menu" 
              className="w-full sm:w-auto bg-pink hover:bg-pink/90 text-white px-10 py-5 rounded-full text-lg font-black transition-all shadow-2xl flex items-center justify-center gap-2"
            >
              Order Now <ArrowRight size={20} />
            </a>
            <a 
              href="#menu" 
              className="w-full sm:w-auto border-2 border-white/10 hover:border-pink text-parchment px-10 py-5 rounded-full text-lg font-bold transition-all flex items-center justify-center gap-2"
            >
              View Menu
            </a>
          </div>
        </motion.div>
      </div>

      {/* Hero Pizza Component (CSS Art alternative) */}
      <div className="absolute bottom-[-10%] left-1/2 -translate-x-1/2 w-[120%] h-40 bg-charcoal blur-3xl rounded-full" />
    </section>
  );
};

const TrustBar = () => {
  const signals = [
    { icon: "🍕", text: "Roman Style" },
    { icon: "🌿", text: "Fresh Daily" },
    { icon: "⭐", text: "Naga's Best" },
    { icon: "📦", text: "Delivery" },
  ];

  return (
    <section className="bg-charcoal border-y border-white/5 py-4 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 relative">
        <div className="flex items-center justify-center gap-12 text-parchment/40">
          {signals.map((s, idx) => (
            <div key={idx} className="flex items-center gap-2 font-black tracking-[0.2em] uppercase text-[10px]">
              <span className="text-pink scale-75 opacity-70 border border-pink/30 rounded-full w-6 h-6 flex items-center justify-center">{s.icon}</span>
              <span>{s.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-pink">What is a Pizzarium?</h2>
            <div className="space-y-6 text-parchment/80 leading-relaxed text-lg">
              <p>
                In Rome, pizza is more than a round pie. <span className="text-parchment font-bold italic">Pizza al Taglio</span> is a tradition — artisan dough baked in large rectangular blue-steel trays, displaying a vibrant array of colors and toppings. It's sold by the cut, allowing you to try one, two, or ten different flavors in one meal.
              </p>
              <p>
                At <span className="text-pink font-bold">Crust Pizzarium</span>, we've brought this Roman soul to the heart of Naga City. Our signature dough undergoes a meticulous 72-hour cold fermentation process, resulting in a crust that is incredibly light, airy on the inside, and perfectly crisp on the bottom. 
              </p>
              <p>
                Whether you're grabbing a quick slice on the go or sharing a full tray with family, we believe every cut should be a celebration of craft, quality, and community.
              </p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square bg-pink/5 border border-pink/10 rounded-[3rem] flex flex-col items-center justify-center p-12 text-center group">
              <div className="absolute inset-0 bg-pink/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-[3rem]" />
              <Pizza className="w-24 h-24 text-pink mb-8 group-hover:rotate-45 transition-transform" />
              <blockquote className="text-3xl md:text-4xl font-serif italic text-parchment font-medium relative z-10">
                "Our pizza is not just fast food. It's an artisan craft, cut to perfection for the soul of Naga."
              </blockquote>
              <p className="mt-8 font-bold text-pink tracking-[0.3em] uppercase text-xs">— THE CRUST PROMISE —</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Menu = () => {
  const pizzas = [
    {
      name: "The Roman Classic",
      desc: "San Marzano tomatoes, fresh buffalo mozzarella, basil, and a drizzle of extra virgin olive oil.",
      price: "₱89 / ₱450",
      color: "bg-pink/10",
      tag: "Best Seller"
    },
    {
      name: "Bicol Express Cut",
      desc: "Creamy white base, local spiced longganisa, green chilies, and coconut reduction. A Naga original.",
      price: "₱105 / ₱520",
      color: "bg-charcoal",
      border: "border-pink/20",
      tag: "Fusion"
    },
    {
      name: "Carnivoro Nero",
      desc: "Pepperoni, Italian sausage, smoked ham, and mozzarella on our deep charcoal-infused crust option.",
      price: "₱115 / ₱580",
      color: "bg-charcoal",
      border: "border-pink/30",
      tag: "Hearty"
    },
    {
      name: "Tartufo Bianco",
      desc: "Black truffle cream, wild mushrooms, toasted garlic, and fresh rosemary. No tomato sauce.",
      price: "₱125 / ₱650",
      color: "bg-pink/5",
      tag: "Premium"
    },
    {
      name: "Orto Fresco",
      desc: "Roasted bell peppers, zucchini, caramelized onions, olives, and cashew cheese crumble.",
      price: "₱95 / ₱480",
      color: "bg-white text-charcoal",
      tag: "Vegan friendly"
    },
    {
      name: "Diavola 4400",
      desc: "Spicy salami, hot honey, chili flakes, and provolone. Named after our city's zip code.",
      price: "₱105 / ₱520",
      color: "bg-pink",
      tag: "Spicy"
    }
  ];

  return (
    <section id="menu" className="py-24 bg-cream text-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Signature Slices</h2>
          <p className="text-lg text-charcoal/60 max-w-2xl mx-auto">
            Each pizza is baked in Roman-style rectangular trays — sold by the cut, fresh all day.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pizzas.map((p, idx) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`${p.color} ${p.border || 'border-transparent'} border-2 p-8 rounded-[2rem] flex flex-col justify-between shadow-sm hover:shadow-xl transition-all h-full relative overflow-hidden group`}
            >
              <div className="absolute top-4 right-4 bg-pink/20 text-pink px-3 py-1 rounded-full text-[10px] uppercase font-black tracking-widest">
                {p.tag}
              </div>
              <div className={p.color === 'bg-pink' ? 'text-white' : ''}>
                <h3 className="text-2xl font-bold mb-4 tracking-tight leading-tight">{p.name}</h3>
                <p className={`mb-8 text-sm ${p.color === 'bg-pink' ? 'text-white/80' : 'text-charcoal/50'}`}>
                  {p.desc}
                </p>
              </div>
              <div className={`flex items-center justify-between mt-auto ${p.color === 'bg-pink' ? 'text-white' : ''}`}>
                <span className="text-xl font-bold">{p.price}</span>
                <button className={`p-3 rounded-full transition-colors ${p.color === 'bg-pink' ? 'bg-white text-pink hover:bg-black hover:text-white' : 'bg-charcoal text-white hover:bg-pink'}`}>
                  <ShoppingBag size={20} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a href="#" className="inline-flex items-center gap-2 font-bold text-pink hover:gap-4 transition-all">
            See Our Daily Special Menu <ChevronRight size={20} />
          </a>
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    {
      num: "01",
      title: "Choose Your Base",
      desc: "Browse our daily selection of fresh-baked Roman rectangular trays."
    },
    {
      num: "02",
      title: "We Cut It Fresh",
      desc: "Tell us exactly how much you want. We sell by the square slice or full tray."
    },
    {
      num: "03",
      title: "Enjoy Your Cut",
      desc: "Dine in with our cozy vibes, take it on the go, or have it delivered."
    }
  ];

  return (
    <section className="py-24 bg-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-parchment mb-4">Roman Style, Your Way</h2>
          <p className="text-parchment/60">The al taglio experience is built for variety and freshness.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((s, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="text-center space-y-6"
            >
              <div className="text-7xl font-serif text-pink/10 font-black mb-2">{s.num}</div>
              <h3 className="text-2xl font-bold text-parchment">{s.title}</h3>
              <p className="text-parchment/70 leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      name: "Maria S.",
      role: "Naga Foodie",
      text: "Literally the best crust I've had in Bicol. The airy light dough is insane. The Bicol Express flavor is surprisingly good!"
    },
    {
      name: "Rafael D.",
      role: "Local Architect",
      text: "Love the vibe here. Being able to buy by the slice means I can try 3 different kinds every visit. Perfect lunch spot."
    },
    {
      name: "Elena G.",
      role: "Regular Customer",
      text: "Finally, real pizza al taglio in Naga! It reminds me so much of the small pizzariums in Rome. 5 stars all the way."
    }
  ];

  return (
    <section className="py-24 bg-cream text-charcoal overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-16">What Naga Says About Us</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((r, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10 }}
              className="bg-white p-10 rounded-[2rem] shadow-sm border border-charcoal/5 relative"
            >
              <div className="flex gap-1 text-pink mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
              </div>
              <p className="text-lg italic text-charcoal/80 mb-8 leading-relaxed">"{r.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-pink/10 flex items-center justify-center font-bold text-pink">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold">{r.name}</div>
                  <div className="text-sm text-charcoal/50">{r.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  return (
    <section className="py-24 bg-charcoal">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-parchment mb-4">The Crust Experience</h2>
          <p className="text-parchment/60">Artisan details in every corner of our kitchen.</p>
        </div>
        <a 
          href="https://www.facebook.com/profile.php?id=61586214307559" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-2 font-bold text-pink hover:gap-3 transition-all"
        >
          Follow @CrustPizzarium <Facebook size={20} />
        </a>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 grid-rows-2 gap-4 h-[600px]">
          <div className="col-span-2 row-span-2 bg-pink rounded-[2rem] relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-8">
              <span className="text-pink-200 font-bold uppercase tracking-widest text-xs mb-2">Artisan Technique</span>
              <h4 className="text-3xl font-bold text-white">72H Fermented Dough</h4>
            </div>
          </div>
          <div className="bg-pink/20 rounded-[2rem] relative overflow-hidden flex items-center justify-center p-6 text-center font-serif text-2xl italic group">
            <div className="absolute inset-0 bg-charcoal/40 group-hover:opacity-0 transition-opacity" />
            <span className="relative z-10 text-white">Straight from the oven</span>
          </div>
          <div className="bg-charcoal border border-pink/20 rounded-[2rem] relative overflow-hidden flex flex-col justify-between p-6 group">
             <Pizza className="text-pink w-10 h-10 group-hover:scale-125 transition-transform" />
             <div className="text-parchment font-bold text-xl">Naga's Only Pizzarium</div>
          </div>
          <div className="col-span-2 bg-charcoal border border-pink/50 rounded-[2rem] relative overflow-hidden flex items-center justify-center p-8 group">
            <div className="text-center">
              <div className="text-4xl font-black text-pink mb-2">#SliceOfNaga</div>
              <p className="text-white/60 text-sm">Join the community at @CrustPizzarium</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-cream text-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Visit Us in Naga</h2>
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="bg-pink/10 p-4 rounded-2xl text-pink h-fit">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Our Location</h4>
                  <p className="text-charcoal/70">123 Magsaysay Ave, Naga City<br />Camarines Sur, 4400 Bicol</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-pink/10 p-4 rounded-2xl text-pink h-fit">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Opening Hours</h4>
                  <p className="text-charcoal/70">Mon – Sun: 10:00 AM – 9:00 PM<br />Fresh trays every hour until closing.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-pink/10 p-4 rounded-2xl text-pink h-fit">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Call or Text</h4>
                  <p className="text-charcoal/70">+63 912 345 6789</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
               <a 
                href="https://www.google.com/maps/search/Naga+City"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-charcoal text-white px-8 py-4 rounded-full font-bold hover:bg-pink transition-colors"
               >
                 Get Directions
               </a>
               <a 
                href="https://www.facebook.com/profile.php?id=61586214307559"
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-charcoal/20 text-charcoal px-8 py-4 rounded-full font-bold hover:bg-charcoal hover:text-white transition-all flex items-center gap-2"
               >
                 <Facebook size={20} /> Facebook
               </a>
            </div>
          </div>

          <div className="relative">
             <div className="aspect-video md:aspect-square bg-charcoal/5 rounded-3xl border-2 border-dashed border-charcoal/20 flex flex-col items-center justify-center p-12 text-center overflow-hidden">
                <div className="text-6xl mb-6">📍</div>
                <h4 className="text-2xl font-bold mb-2">Interactive Map</h4>
                <p className="text-charcoal/50 text-sm max-w-xs">
                  Imagine a beautiful styled map here pointing to the best pizza in Bicol.
                </p>
                {/* Embedded Map Frame Style Placeholder */}
                <div className="mt-8 w-full h-1 bg-pink/20 rounded-full" />
             </div>
             {/* Decorative Flour Element */}
             <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-pink/5 blur-2xl rounded-full" />
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-24 border border-pink/20 bg-charcoal p-12 md:p-32 rounded-[4rem] text-center text-white relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-pink/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="grain-overlay opacity-5 absolute inset-0" />
          <h2 className="text-4xl md:text-8xl font-black mb-8 relative z-10 leading-[0.9] tracking-tighter">
            THE BEST SLICE<br />
            <span className="logo-text">IN THE CITY.</span>
          </h2>
          <p className="text-xl text-parchment/40 mb-12 max-w-lg mx-auto relative z-10">
            Fresh trays coming out every hour.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center relative z-10">
            <a href="#menu" className="bg-pink text-white px-16 py-6 rounded-full font-black text-xl hover:scale-105 transition-all shadow-[0_0_30px_rgba(235,0,255,0.3)]">
              Order Now
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-charcoal border-t-2 border-pink pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="flex flex-col leading-none">
                <span className="logo-text text-4xl">Crust</span>
                <span className="logo-text-solid text-lg -mt-1 tracking-[0.2em]">Pizzarium</span>
              </div>
            </div>
            <p className="text-parchment/50 max-w-sm mb-6">
              Bicol's first authentic Roman-style pizza al taglio. Local soul, Italian craft, and Naga pride in every single cut.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-pink transition-all">
                <Facebook size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-sm">Quick Links</h4>
            <ul className="space-y-4 text-parchment/60 font-medium">
              <li><a href="#menu" className="hover:text-pink">Our Menu</a></li>
              <li><a href="#about" className="hover:text-pink">Our Story</a></li>
              <li><a href="#contact" className="hover:text-pink">Locations</a></li>
              <li><a href="#" className="hover:text-pink">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-sm">Opening Hours</h4>
            <ul className="space-y-4 text-parchment/60 font-medium">
              <li>Mon – Sun</li>
              <li className="text-parchment font-bold text-lg">10:00 AM – 9:00 PM</li>
              <li className="pt-4 italic text-sm text-parchment/40">Baked fresh all day.</li>
            </ul>
          </div>
        </div>

        <div className="text-center pt-10 border-t border-white/5 text-parchment/40 text-sm">
          <p>© 2025 Crust Pizzarium. All rights reserved. Made with 🍕 in Naga City.</p>
        </div>
      </div>
    </footer>
  );
};

const FloatingCTA = () => {
  return (
    <motion.a 
      href="tel:+639123456789"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 z-40 bg-pink text-white p-5 rounded-full shadow-2xl md:hidden"
    >
      <ShoppingBag size={24} />
    </motion.a>
  );
}

// --- Main App ---

export default function App() {
  return (
    <div className="selection:bg-pink selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <About />
        <Menu />
        <HowItWorks />
        <Testimonials />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}
