import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, X, ShieldCheck, HardHat, Ruler, FileText, 
  MapPin, Phone, Mail, MessageSquare, ChevronRight, 
  Award, Clock, CheckCircle2, Droplets, Zap, Building2,
  Users, Layers, ArrowUpRight, Check, Compass, PenTool,
  Home, Trees, Sparkles
} from 'lucide-react';
import React from 'react';
import { useForm, ValidationError } from '@formspree/react';
// --- Animated Background Component ---
// Refined to be more subtle and "light-filled"
const EarthyBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#f9f7f2] pointer-events-none">
      {/* Soft atmospheric glows */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-orange-100/30 blur-[120px] rounded-full animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-emerald-50/20 blur-[150px] rounded-full animate-pulse delay-1000" />
      
      {/* Organic texture overlay */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]" />
      
      {/* Floating Light Motes (Particles) */}
      {[...Array(12)].map((_, i) => (
        <div 
          key={i}
          className="absolute bg-orange-300/20 rounded-full blur-[2px]"
          style={{
            width: Math.random() * 4 + 2 + 'px',
            height: Math.random() * 4 + 2 + 'px',
            left: Math.random() * 100 + '%',
            top: Math.random() * 100 + '%',
            animation: `float ${Math.random() * 15 + 15}s linear infinite`,
            animationDelay: `-${Math.random() * 15}s`
          }}
        />
      ))}
    </div>
  );
};

// --- Custom Hook for Reveal Animation ---
const useReveal = () => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setIsVisible(true);
      });
    }, { threshold: 0.1 });
    if (domRef.current) observer.observe(domRef.current);
    return () => observer.disconnect();
  }, []);

  return [domRef, isVisible];
};

const SectionHeader = ({ subtitle, title, centered = false }) => {
  const [ref, isVisible] = useReveal();
  return (
    <div 
      ref={ref}
      className={`mb-16 transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} ${centered ? 'text-center' : ''}`}
    >
      <div className={`flex items-center gap-3 mb-4 ${centered ? 'justify-center' : ''}`}>
        <div className="h-px w-8 bg-orange-800/30" />
        <h2 className="text-[10px] font-bold uppercase tracking-[0.5em] text-orange-900/70">
          {subtitle}
        </h2>
        <div className="h-px w-8 bg-orange-800/30" />
      </div>
      <h3 className="text-4xl md:text-6xl font-serif text-stone-900 leading-tight">
        {title}
      </h3>
    </div>
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-700 ${isScrolled ? 'bg-stone-900/95 backdrop-blur-xl py-4 shadow-2xl' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
        <div className="flex items-center gap-4 group cursor-pointer">
          <div className="relative w-10 h-10 border border-orange-400/50 flex items-center justify-center transition-all duration-500 group-hover:bg-orange-400">
            <span className={`font-serif font-bold text-xl transition-colors ${isScrolled || isMobileMenuOpen ? 'text-white' : 'text-stone-900'} group-hover:text-stone-900`}>S</span>
          </div>
          <div className="flex flex-col">
            <span className={`font-serif text-xl tracking-[0.15em] leading-none transition-colors ${isScrolled ? 'text-white' : 'text-stone-900'}`}>STHIRA AALAYA</span>
            <span className="text-[8px] tracking-[0.4em] text-orange-500 uppercase mt-1">Heritage & Engineering</span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-12">
          {['Heritage', 'Expertise', 'The Path', 'Visions'].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(' ', '')}`} className={`text-[10px] uppercase tracking-[0.3em] font-medium transition-all hover:text-orange-500 ${isScrolled ? 'text-stone-300' : 'text-stone-700'}`}>
              {item}
            </a>
          ))}
          <button className="bg-orange-900 hover:bg-orange-950 text-white px-8 py-3 text-[10px] font-bold tracking-[0.3em] uppercase transition-all rounded-full shadow-lg hover:shadow-orange-900/20">
            Inquire
          </button>
        </div>

        <button className={`md:hidden ${isScrolled ? 'text-white' : 'text-stone-900'}`} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-0 left-0 w-full h-screen bg-stone-900 p-12 flex flex-col items-center justify-center gap-8 animate-in fade-in duration-500 text-white z-[60]">
          <button className="absolute top-8 right-8" onClick={() => setIsMobileMenuOpen(false)}><X size={32}/></button>
          {['Heritage', 'Expertise', 'The Path', 'Visions'].map(item => (
            <a key={item} href={`#${item.toLowerCase().replace(' ', '')}`} className="text-3xl font-serif hover:text-orange-400 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>{item}</a>
          ))}
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex items-center overflow-hidden">
      
       {/* --- Animated Architectural Blueprint (Sepidar Villa Style) --- */}
      <div className="absolute right-[-10%] top-[5%] w-[65%] h-[90%] opacity-[0.2] pointer-events-none hidden lg:block select-none">
        <svg
          viewBox="0 0 1000 1000"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Main Block Geometry - Lower & Ground */}
          <path
            className="blueprint-line"
            d="M200 800 L550 800 L550 650 L200 650 Z M550 800 L800 800 L800 600 L550 600"
            stroke="#7c2d12"
            strokeWidth="1.5"
          />
          {/* Protruding White Box (Central Focus) */}
          <path
            className="blueprint-line delay-1"
            d="M280 650 V400 H630 V650 M280 400 L320 360 H670 V610 L630 650"
            stroke="#7c2d12"
            strokeWidth="2"
          />
          {/* Dark Vertical Volume (Background Block) */}
          <path
            className="blueprint-line delay-2"
            d="M630 600 H820 V280 H670 V400 M820 280 L850 250 V570 L820 600"
            stroke="#7c2d12"
            strokeWidth="1.8"
          />
          {/* Tall Right Tower Volume */}
          <path
            className="blueprint-line delay-3"
            d="M850 550 H920 V250 H850 Z M920 250 L950 220 V520 L920 550"
            stroke="#7c2d12"
            strokeWidth="1.5"
          />
          {/* Pergola / Trellis Detail */}
          <path
            className="blueprint-line delay-4"
            d="M280 350 H550 L580 320 H310 Z M330 350 V300 M380 350 V300 M430 350 V300"
            stroke="#9a3412"
            strokeWidth="1"
          />
          {/* Windows & Glazing Frames */}
          <path
            className="blueprint-line delay-5"
            d="M320 450 H590 V600 H320 Z M350 450 V600 M500 450 V600 M750 320 V560 M880 280 V500"
            stroke="#7c2d12"
            strokeWidth="0.8"
          />
          {/* Landscape elements (Trees & Rocks) */}
          <path
            className="blueprint-line delay-6"
            d="M100 800 C120 750 150 780 170 800 M700 820 C730 780 780 790 810 820 M150 700 V400 C130 350 180 320 200 350"
            stroke="#431407"
            strokeWidth="1"
            strokeDasharray="4 2"
          />
          {/* Measure/Drafting Lines */}
          <path
            className="blueprint-line delay-7"
            d="M150 850 H950 M150 830 V870 M550 830 V870 M950 830 V870"
            stroke="#c2410c"
            strokeWidth="0.5"
            strokeDasharray="10 5"
          />
        </svg>
      </div>







        
      <div className="relative z-20 max-w-7xl mx-auto px-8 w-full mt-20">
        <div className="max-w-3xl">
          <div className="overflow-hidden mb-6">
            <div className="flex items-center gap-4 animate-slide-up">
              <span className="w-12 h-[1px] bg-orange-600/50" />
              <span className="text-orange-900 text-[11px] font-bold tracking-[0.5em] uppercase">
                The Science of Soulful Living
              </span>
            </div>
          </div>
          <h1 className="text-6xl md:text-8xl font-serif text-stone-900 mb-8 leading-[1.1] animate-fade-in-up">
            Stable Foundations.<br />
            <span className="italic font-light text-orange-900">Heritage Spirits.</span>
          </h1>
          <p className="text-lg md:text-xl text-stone-800/80 mb-12 leading-relaxed font-light max-w-xl animate-fade-in-up delay-200">
            A premium construction boutique specializing in luxury villas and traditional homes, 
            where rigorous civil engineering meets timeless architectural artistry.
          </p>
          <div className="flex flex-wrap gap-6 animate-fade-in-up delay-500">
            <button className="px-10 py-5 bg-stone-900 hover:bg-orange-900 text-white font-bold uppercase tracking-[0.2em] text-[10px] transition-all flex items-center gap-3 rounded-full shadow-xl">
              Explore Visions <ArrowUpRight size={16} />
            </button>
            <div className="flex items-center gap-3 px-6 py-5 border border-stone-300 rounded-full backdrop-blur-md bg-white/20">
              <ShieldCheck className="text-orange-700" size={18} />
              <span className="text-[10px] font-bold uppercase tracking-widest text-stone-800">No Hidden Costs</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Philosophy = () => {
  return (
    <section id="heritage" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="relative">
            {/* Arched Frame Design */}
            <div className="aspect-[4/5] rounded-t-full overflow-hidden border-[1px] border-orange-200/50 p-4 bg-white shadow-2xl">
              <img 
                src="https://i.pinimg.com/1200x/1d/0a/ba/1d0aba5d4eaed309cbc3bff94d5f1580.jpg" 
                alt="Traditional Indian Architectural Detail" 
                className="w-full h-full object-cover rounded-t-full grayscale hover:grayscale-0 transition-all duration-1000"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 bg-orange-900 p-12 text-white hidden md:block shadow-2xl">
              <h4 className="font-serif text-3xl mb-2 italic">01</h4>
              <p className="text-[10px] uppercase tracking-widest font-bold text-orange-400">Inaugural Phase</p>
            </div>
          </div>

          <div>
            <SectionHeader subtitle="Philosophy" title="Stability is our Signature" />
            <p className="text-xl text-stone-800 font-serif italic mb-8 leading-relaxed">
              "We believe a home should feel like it has been there for centuries, even on the day we hand over the keys."
            </p>
            <p className="text-stone-600 mb-10 leading-loose font-light text-lg">
              At **Sthira Aalaya**, we marry the structural precision of civil engineering with the aesthetic soul of traditional luxury. 
              Founded by engineers who prioritize technical documentation and material purity above all.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-10">
              <div className="group">
                <div className="flex items-center gap-3 mb-4">
                  <Trees className="text-orange-800" size={24} />
                  <h4 className="font-serif text-xl text-stone-900">Vernacular Luxury</h4>
                </div>
                <p className="text-sm text-stone-600 leading-relaxed font-light">Using earth-friendly materials and traditional layouts like 'Tharavad' or 'Haveli' styles with modern engineering.</p>
              </div>
              <div className="group">
                <div className="flex items-center gap-3 mb-4">
                  <Sparkles className="text-orange-800" size={24} />
                  <h4 className="font-serif text-xl text-stone-900">Branded Purity</h4>
                </div>
                <p className="text-sm text-stone-600 leading-relaxed font-light">We document every kg of steel and every liter of paint. Transparency is the bedrock of our trust.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Expertise = () => {
  const cards = [
    { title: "Luxury Villas", desc: "Modern architectural marvels with vast open spaces and smart home integration.", img: "https://i.pinimg.com/1200x/87/66/ce/8766ce7bd6007c384114de48f9b128f3.jpg" },
    { title: "Traditional Heritage", desc: "Reviving ancestral architecture using stone, wood, and lime-plaster finishes.", img: "https://i.pinimg.com/1200x/99/8b/98/998b98d84a73c4c1a139b18b529d1587.jpg" },
    { title: "Structural Audits", desc: "Elite engineering assessments for existing structures and land development.", img: "" },
  ];

  return (
    <section id="expertise" className="py-32 bg-stone-950 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-orange-500" />
              <h2 className="text-[10px] font-bold uppercase tracking-[0.5em] text-orange-400">Our Craft</h2>
            </div>
            <h3 className="text-4xl md:text-5xl font-serif">Two Worlds. <br /><span className="text-stone-500 italic">One Standard.</span></h3>
          </div>
          <p className="text-stone-400 max-w-sm text-sm font-light leading-relaxed">
            Whether we are building a contemporary glass villa or a traditional courtyard home, our engineering precision remains uncompromising.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <div key={i} className="group relative overflow-hidden bg-stone-900 p-2 rounded-sm">
              <div className="overflow-hidden aspect-[4/3] mb-8">
                <img src={card.img} alt={card.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale group-hover:grayscale-0 opacity-80 group-hover:opacity-100" />
              </div>
              <div className="p-6 pt-0">
                <h4 className="text-2xl font-serif mb-4 group-hover:text-orange-400 transition-colors">{card.title}</h4>
                <p className="text-stone-500 text-sm mb-6 leading-relaxed font-light">{card.desc}</p>
                <div className="h-px w-0 group-hover:w-full bg-orange-500 transition-all duration-700" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Path = () => {
  const steps = [
    { title: "The Dialogue", desc: "Deep discovery of your lifestyle and legacy requirements." },
    { title: "Site Forensics", desc: "Scientific soil testing and structural feasibility studies." },
    { title: "The Blueprint", desc: "Architectural soul meets engineering precision on paper." },
    { title: "The Covenant", desc: "A transparent agreement with every material specified." },
    { title: "The Creation", desc: "Engineer-led construction with milestone quality checks." },
    { title: "The Legacy", desc: "Handover of a home built to last for generations." },
  ];

  return (
    <section id="thepath" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-8">
        <SectionHeader subtitle="The Journey" title="Your Vision, Our Engineering" centered />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 mt-20">
          {steps.map((step, i) => (
            <div key={i} className="relative p-10 bg-white border border-stone-100 group hover:shadow-2xl transition-all duration-500 rounded-sm">
              <span className="absolute -top-6 left-10 text-6xl font-serif italic text-orange-50 opacity-0 group-hover:opacity-100 transition-opacity">0{i+1}</span>
              <div className="relative z-10">
                <div className="w-10 h-10 border border-orange-200 flex items-center justify-center mb-8 group-hover:bg-orange-900 group-hover:text-white transition-all rounded-full">
                  <span className="text-xs font-bold">0{i+1}</span>
                </div>
                <h4 className="text-xl font-serif mb-4 text-stone-900">{step.title}</h4>
                <p className="text-sm text-stone-600 font-light leading-loose">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Visions = () => {
  const concepts = [
    { title: "The Sandstone Estate", tag: "Luxury Modern", img: "https://i.pinimg.com/736x/8b/74/27/8b7427b6239928d4821e9e717880f03d.jpg" },
    { title: "Aalaya Courtyards", tag: "Traditional Heritage", img: "https://i.pinimg.com/736x/ff/da/90/ffda909df2790d43c58d10b8a4b24e67.jpg" },
  ];

  return (
    <section id="visions" className="py-32 bg-[#f4f2ec]">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="md:w-1/3">
            <SectionHeader subtitle="Inaugural" title="Concepts in Genesis" />
            <p className="text-stone-700 font-light leading-relaxed mb-8 text-lg">
              We are currently finalizing our first landmark projects. 
              These concepts represent the structural soul and luxury aesthetics we bring to life.
            </p>
            <div className="inline-flex items-center gap-4 text-orange-900 font-bold text-[10px] tracking-widest uppercase border-b border-orange-900/30 pb-2 cursor-pointer group hover:text-orange-700 transition-colors">
              View Architectural Portfolio <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
          
          <div className="md:w-2/3 grid sm:grid-cols-2 gap-8">
            {concepts.map((concept, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="overflow-hidden aspect-[3/4] mb-6 shadow-2xl rounded-sm">
                  <img src={concept.img} alt={concept.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" />
                </div>
                <span className="text-[9px] uppercase tracking-[0.3em] text-orange-700 mb-2 block font-bold">{concept.tag}</span>
                <h4 className="text-2xl font-serif text-stone-900 group-hover:text-orange-900 transition-colors">{concept.title}</h4>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-32 bg-stone-900 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-orange-500/5 -skew-x-12 translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-24">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-8 bg-orange-500" />
              <h2 className="text-[10px] font-bold uppercase tracking-[0.5em] text-orange-400">Collaborate</h2>
            </div>
            <h3 className="text-5xl md:text-7xl font-serif mb-8 leading-tight">Begin Your <br /><span className="italic text-orange-500">Aalaya.</span></h3>
            
            <div className="space-y-10 mt-16">
              <div className="group flex gap-6 items-center">
                <div className="w-16 h-16 rounded-full border border-stone-800 flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-stone-900 transition-all duration-500 shadow-lg shadow-black/20">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-1">Direct Line</p>
                  <p className="text-2xl font-serif hover:text-orange-400 transition-colors cursor-pointer">+91 9844159990</p>
                </div>
              </div>
              
              <div className="group flex gap-6 items-center">
                <div className="w-16 h-16 rounded-full border border-stone-800 flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-stone-900 transition-all duration-500 shadow-lg shadow-black/20">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-1">Inquiry Briefs</p>
                  <p className="text-2xl font-serif hover:text-orange-400 transition-colors cursor-pointer">sthiraaalaya@gmail.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-stone-800/40 backdrop-blur-xl p-12 border border-stone-700/50 rounded-2xl shadow-2xl">
            {/* Added Formspree action and method */}
            <form 
              action="https://formspree.io/f/mykbzvpo" 
              method="POST" 
              className="space-y-8"
            >
              <div className="grid sm:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.3em] text-stone-400 font-bold">Full Name</label>
                  {/* Added name="name" */}
                  <input name="name" type="text" required className="w-full bg-stone-950/30 border-b border-stone-700 py-4 focus:border-orange-500 outline-none transition-all text-white" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.3em] text-stone-400 font-bold">Phone</label>
                  {/* Added name="phone" */}
                  <input name="phone" type="tel" required className="w-full bg-stone-950/30 border-b border-stone-700 py-4 focus:border-orange-500 outline-none transition-all text-white" placeholder="+91 00000 00000" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.3em] text-stone-400 font-bold">Type of Aalaya</label>
                <div className="flex gap-4 pt-2">
                  <label className="flex items-center gap-2 cursor-pointer text-xs font-light text-stone-300 hover:text-white transition-colors">
                    {/* name="type" is already here, added value */}
                    <input type="radio" name="type" value="Luxury Modern" className="accent-orange-500" /> Luxury Modern
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer text-xs font-light text-stone-300 hover:text-white transition-colors">
                    <input type="radio" name="type" value="Traditional Heritage" className="accent-orange-500" /> Traditional Heritage
                  </label>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.3em] text-stone-400 font-bold">Message</label>
                {/* Added name="message" */}
                <textarea name="message" rows="3" required className="w-full bg-stone-950/30 border-b border-stone-700 py-4 focus:border-orange-500 outline-none transition-all resize-none text-white" placeholder="Share your land details and architectural vision..."></textarea>
              </div>
              <button type="submit" className="w-full bg-orange-900 hover:bg-orange-700 text-white font-bold py-6 uppercase tracking-[0.4em] text-[10px] rounded-full transition-all flex items-center justify-center gap-4 shadow-xl">
                Request a Consultation <ArrowUpRight size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-stone-950 text-stone-500 py-20 border-t border-stone-900">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 border border-orange-500 flex items-center justify-center">
                <span className="text-white font-serif font-bold text-2xl">S</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl tracking-[0.2em] text-white">STHIRA AALAYA</span>
                <span className="text-[8px] tracking-[0.4em] text-orange-500 uppercase">Engineered Heritage</span>
              </div>
            </div>
            <p className="max-w-xs text-sm font-light leading-relaxed">
              Bespoke residential builds for families who value engineering integrity as much as architectural soul.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-16 md:gap-24">
            <div>
              <h5 className="text-white text-[10px] font-bold uppercase tracking-[0.3em] mb-8">Navigation</h5>
              <ul className="space-y-4 text-xs tracking-widest font-light">
                <li><a href="#heritage" className="hover:text-orange-500 transition-colors">Heritage</a></li>
                <li><a href="#expertise" className="hover:text-orange-500 transition-colors">Expertise</a></li>
                <li><a href="#thepath" className="hover:text-orange-500 transition-colors">The Path</a></li>
                <li><a href="#visions" className="hover:text-orange-500 transition-colors">Visions</a></li>
              </ul>
            </div>
            <div>
              <h5 className="text-white text-[10px] font-bold uppercase tracking-[0.3em] mb-8">Connect</h5>
              <ul className="space-y-4 text-xs tracking-widest font-light">
                <li><a href="#" className="hover:text-orange-500 transition-colors">WhatsApp</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">LinkedIn</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-stone-900 gap-8">
          <p className="text-[9px] uppercase tracking-[0.3em]">© 2024 Sthira Aalaya Builders & Engineers. Starting future legacies.</p>
          <div className="flex gap-12 text-[9px] uppercase tracking-[0.3em]">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="font-sans text-stone-900 bg-[#f9f7f2] selection:bg-orange-900 selection:text-white scroll-smooth">
      <EarthyBackground />
      <Navbar />
      <Hero />
      <Philosophy />
      <Expertise />
      <Path />
      <Visions />
      
      {/* Transparency Feature */}
      <section className="py-24 bg-orange-900 text-white overflow-hidden relative">
        
        <div className="absolute top-15 right-5 w-full h-full opacity-5 pointer-events-none text-[20vw] md:text-[8vw] lg:text-[6vw] font-serif font-black italic whitespace-nowrap select-none">
          TRANSPARENT
        </div>
        <div className="max-w-7xl mx-auto px-8 relative z-10 text-center">
          <h3 className="text-4xl md:text-5xl font-serif mb-8 max-w-4xl mx-auto leading-tight">
            "We build homes where every gram of steel is documented, and every arch is a promise of stability."
          </h3>
          <div className="h-px w-24 bg-white/30 mx-auto mb-8" />
          <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-orange-300">Sthira Aalaya Engineering Protocol</p>
        </div>
      </section>
      
      <Contact />
      <Footer />
      
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Plus+Jakarta+Sans:wght@200;300;400;500;700&display=swap');
        
        :root {
          --font-serif: 'Playfair Display', serif;
          --font-sans: 'Plus Jakarta Sans', sans-serif;
        }

        .font-serif { font-family: var(--font-serif); }
        .font-sans { font-family: var(--font-sans); }

        @keyframes float {
          0% { transform: translateY(0) translateX(0) rotate(0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(-80vh) translateX(30px) rotate(360deg); opacity: 0; }
        }

        @keyframes slow-zoom {
          from { transform: scale(1); }
          to { transform: scale(1.15); }
        }

        @keyframes slide-up {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        @keyframes fade-in-up {
          from { transform: translateY(40px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        .animate-slow-zoom { animation: slow-zoom 30s ease-in-out infinite alternate; }
        .animate-slide-up { animation: slide-up 1s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .animate-fade-in-up { opacity: 0; animation: fade-in-up 1.4s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-500 { animation-delay: 0.5s; }

        html { scroll-behavior: smooth; }
        
        /* Smooth scrolling for the whole page */
        body {
          scrollbar-width: thin;
          scrollbar-color: #78350f #f9f7f2;
        }
      `}</style>
    </div>
  );
}