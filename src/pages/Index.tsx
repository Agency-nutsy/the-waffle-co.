import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Utensils, IceCream, Star, ArrowRight, Clock, MapPin, Phone, Zap, Instagram } from "lucide-react";
import { motion } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";

// Assets (Keep these imports as they are, but mapping them to TWC items)
import heroSlide1 from "@/assets/hero-slide-1.jpg";
import heroSlide2 from "@/assets/hero-slide-2.jpg";
import heroSlide3 from "@/assets/hero-slide-3.jpg";
import heroSlide4 from "@/assets/hero-slide-4.jpg";
import dish1 from "@/assets/dish-1.jpg";
import dish2 from "@/assets/dish-2.jpg";
import dish3 from "@/assets/dish-3.jpg";
import dish4 from "@/assets/dish-4.jpg";

// Integrated The Waffle Co. Data
const c = {
  name: "THE WAFFLE CO.",
  phone: "919315554378", 
  phoneDisplay: "+91 93155 54378",
  addressFull: "G-24, Single Story, Vijay Nagar Marg, Hudson Lane, Delhi, 110009",
  mapsLink: "https://maps.app.goo.gl/V8fnSiemTMGDNR379",
  mapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3499.8188766354174!2d77.2032217!3d28.695064199999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfdf3caa90f05%3A0xe0b6f604fb39e2bc!2sThe%20Waffle%20Co.!5e0!3m2!1sen!2sin!4v1773167609348!5m2!1sen!2sin",
  instagram: "https://www.instagram.com/thewaffleco_/",
  hours: "11:30 AM - 12:00 AM, Monday - Sunday",
  hero: {
    badge: "Happiness in every bite",
    h1: "The Waffle Co.",
    tagline: "Crispy, Creamy, & Pink.",
    description: "Hudson Lane's favorite dessert destination. From classic Belgian waffles to our signature shakes, we bring the sweet vibe to North Campus."
  },
  specialties: [
    { name: "Nutella Waffle", price: "₹189", desc: "The OG classic. Freshly baked waffle smothered in premium Nutella and topped with hazelnuts.", tag: "Best Seller" },
    { name: "Red Velvet Waffle", price: "₹199", desc: "A stunning pink-hued waffle with a hint of cocoa, served with cream cheese frosting and white chips.", tag: "Signature" },
    { name: "KitKat Shake", price: "₹179", desc: "Thick, creamy, and loaded with crushed KitKat bars and chocolate drizzle.", tag: "Crowd Favorite" },
    { name: "Special Mini Pancakes", price: "₹149", desc: "A box of 8 fluffy mini pancakes with a choice of three different chocolate toppings.", tag: "Trending" }
  ],
  features: {
    heading: "The TWC Vibe",
    items: [
      { title: "Baked Fresh", desc: "Our waffle batter is made fresh multiple times a day to ensure that perfect crunch." },
      { title: "Student Hangout", desc: "Cozy pink interiors with the best lighting for your Instagram stories." },
      { title: "Toppings Galore", desc: "From Belgian chocolate to exotic fruits, customize your treat exactly how you like it." }
    ]
  },
  ambiance: {
    heading: "More Than Just Waffles",
    story: "Located in the heart of Hudson Lane, TWC is the go-to spot for students and dessert lovers. With our iconic pink neon signs, exposed white brick walls, and vibrant orange decor, we've created a space that’s as sweet as our menu."
  },
  cta: {
    heading: "Craving Something Sweet?",
    subtext: "Visit us at Hudson Lane or order your favorites online for the perfect late-night treat."
  },
  stats: [
    { label: "Waffle Varieties", value: "30+" },
    { label: "Daily Shakes", value: "20+" },
    { label: "Open Until", value: "Midnight" },
    { label: "Google Rating", value: "4.3★" }
  ],
  reviews: [
    { name: "Ananya", text: "The Red Velvet waffle here is legendary. The vibe is so cute and pink!", rating: 5, avatar: "A" },
    { name: "Ishan", text: "Best place for a quick dessert after dinner. Nutella waffle is always consistent.", rating: 5, avatar: "I" },
    { name: "Mehak", text: "Very aesthetic place. Love the mini pancakes and the staff is super friendly.", rating: 4, avatar: "M" }
  ]
};

const Index = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const heroSlides = [heroSlide1, heroSlide2, heroSlide3, heroSlide4];
  const specialties = c.specialties.map((s, i) => ({ ...s, img: [dish1, dish2, dish3, dish4][i] }));
  const featureIcons = [Zap, Instagram, IceCream];
  const features = c.features.items.map((f, i) => ({ ...f, icon: featureIcons[i] }));

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [heroSlides.length]);

  return (
    <div className="bg-[#FFF5F8] min-h-screen text-gray-800 font-sans">
      
      {/* ── HERO SECTION ── */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gray-900">
        {heroSlides.map((slide, i) => (
          <motion.img
            key={i}
            src={slide}
            alt={c.name}
            className="absolute inset-0 w-full h-full object-cover"
            initial={false}
            animate={{ opacity: i === currentSlide ? 1 : 0 }}
            transition={{ duration: 1 }}
          />
        ))}
        
        <div className="absolute inset-0 bg-black/30 z-10" />

        <div className="relative z-20 container">
          <div className="max-w-2xl">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <span className="inline-flex items-center gap-2 text-[#FF2D85] text-sm font-bold tracking-widest uppercase mb-6 bg-white/90 px-4 py-1 rounded-full">
                {c.hero.badge}
              </span>
            </motion.div>

            <motion.h1 
              className="text-5xl md:text-8xl font-black text-white mb-4 drop-shadow-2xl uppercase italic"
              initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
            >
              {c.hero.h1}
            </motion.h1>

            <motion.p 
              className="text-xl md:text-3xl text-pink-200 mb-6 font-bold"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
            >
              {c.hero.tagline}
            </motion.p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href={`tel:+${c.phone}`} className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF2D85] px-8 py-4 font-bold text-white hover:bg-[#D41B6B] transition-all">
                <Phone size={18} /> Order Now
              </a>
              <Link to="/menu" className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white text-white backdrop-blur-md px-8 py-4 font-bold hover:bg-white hover:text-[#FF2D85] transition-all">
                Explore Menu <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section className="relative -mt-12 z-30 pb-8 container">
        <ScrollReveal>
          <div className="bg-white rounded-3xl shadow-2xl border-b-8 border-[#FF2D85] p-8 grid grid-cols-2 md:grid-cols-4 gap-6">
            {c.stats.map((stat) => (
              <div key={stat.label} className="text-center border-r last:border-0 border-gray-100">
                <p className="text-3xl md:text-4xl font-black text-[#FF7F50]">{stat.value}</p>
                <p className="text-xs uppercase font-bold text-gray-400 mt-1 tracking-tighter">{stat.label}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* ── SPECIALTIES ── */}
      <section className="py-20">
        <div className="container">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-2">MOST WANTED</h2>
              <div className="h-2 w-24 bg-[#FF7F50] mx-auto rounded-full" />
            </div>
          </ScrollReveal>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {specialties.map((s, i) => (
              <ScrollReveal key={s.name} delay={i * 0.1}>
                <div className="bg-white rounded-3xl overflow-hidden border border-pink-100 shadow-xl group hover:-translate-y-2 transition-all duration-300">
                  <div className="relative h-64 overflow-hidden">
                    <img src={s.img} alt={s.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute top-4 left-4 bg-[#FF2D85] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">{s.tag}</div>
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-black text-xl text-gray-800 leading-tight">{s.name}</h3>
                      <span className="font-black text-[#FF7F50]">{s.price}</span>
                    </div>
                    <p className="text-sm text-gray-500 font-medium">{s.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── AMBIANCE (Using your photo descriptions) ── */}
      <section className="py-20 bg-white">
        <div className="container grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <ScrollReveal direction="left">
            <div className="grid grid-cols-2 gap-4">
              <div className="h-80 bg-pink-100 rounded-3xl overflow-hidden shadow-lg border-4 border-white rotate-[-2deg]">
                <img src={heroSlide1} alt="TWC Interior" className="w-full h-full object-cover" />
              </div>
              <div className="h-80 bg-orange-100 rounded-3xl overflow-hidden shadow-lg border-4 border-white mt-12 rotate-[2deg]">
                <img src={heroSlide2} alt="TWC Vibe" className="w-full h-full object-cover" />
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="right">
            <div>
              <span className="text-[#FF2D85] font-black tracking-widest uppercase text-sm">Our Spot</span>
              <h2 className="text-4xl md:text-6xl font-black text-gray-900 mt-2 mb-6 uppercase leading-none">
                {c.ambiance.heading}
              </h2>
              <p className="text-lg text-gray-600 font-medium leading-relaxed mb-8">
                {c.ambiance.story}
              </p>
              <div className="flex gap-6">
                 <div className="flex flex-col items-center">
                    <div className="w-12 h-12 bg-pink-50 rounded-2xl flex items-center justify-center text-[#FF2D85] mb-2 shadow-inner"><MapPin /></div>
                    <span className="text-[10px] font-bold uppercase">Hudson Lane</span>
                 </div>
                 <div className="flex flex-col items-center">
                    <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center text-[#FF7F50] mb-2 shadow-inner"><Clock /></div>
                    <span className="text-[10px] font-bold uppercase">Late Night</span>
                 </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── LOCATION & MAP ── */}
      <section className="py-20 bg-[#FFF5F8]">
        <div className="container">
          <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row">
            <div className="p-12 md:w-1/2">
              <h2 className="text-4xl font-black mb-8 italic">FIND US</h2>
              <div className="space-y-8">
                <div className="flex gap-4">
                  <MapPin className="text-[#FF2D85] shrink-0" />
                  <div>
                    <h4 className="font-bold text-gray-900 uppercase">Address</h4>
                    <p className="text-gray-500 font-medium">{c.addressFull}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Clock className="text-[#FF2D85] shrink-0" />
                  <div>
                    <h4 className="font-bold text-gray-900 uppercase">Hours</h4>
                    <p className="text-gray-500 font-medium">{c.hours}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Instagram className="text-[#FF2D85] shrink-0" />
                  <div>
                    <h4 className="font-bold text-gray-900 uppercase">Instagram</h4>
                    <a href={c.instagram} target="_blank" rel="noreferrer" className="text-pink-500 font-bold hover:underline">@thewaffleco_</a>
                  </div>
                </div>
              </div>
            </div>
            <div className="md:w-1/2 h-[450px] relative">
              <iframe
                src={c.mapsEmbed}
                width="100%" height="100%" style={{ border: 0 }}
                allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                title="TWC Location"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 text-center">
        <ScrollReveal>
          <div className="container">
            <h2 className="text-5xl md:text-7xl font-black text-gray-900 mb-6 leading-none italic uppercase">
              {c.cta.heading}
            </h2>
            <p className="text-xl text-gray-500 font-bold mb-10">{c.cta.subtext}</p>
            <div className="flex flex-wrap justify-center gap-6">
              <a href={`tel:+${c.phone}`} className="bg-black text-white px-10 py-5 rounded-full font-black hover:bg-[#FF2D85] transition-colors shadow-xl">
                CALL TO ORDER
              </a>
              <a href={c.mapsLink} target="_blank" rel="noreferrer" className="bg-white border-4 border-black px-10 py-5 rounded-full font-black hover:bg-black hover:text-white transition-all">
                GET DIRECTIONS
              </a>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
};

export default Index;