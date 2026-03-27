import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, X, ShieldCheck, HardHat, Ruler, FileText, 
  MapPin, Phone, Mail, MessageSquare, ChevronRight, 
  Award, Clock, CheckCircle2, Droplets, Zap, Building2,
  Users, Layers, ArrowUpRight, Check, Compass, PenTool,
  Home, Trees, Sparkles, Crosshair, Cpu, Eye, Brush,
  Lightbulb, Scaling, Focus, ArrowLeft, Maximize2,
  Coffee, UtensilsCrossed, Database, Hammer, Activity,
  Wind, Sun, Box, Construction, LightbulbOff, Droplet,
  Microscope, Terminal, ActivitySquare, Binary,
  ClipboardCheck, HardDrive, Target, Notebook as Journal
} from 'lucide-react';

/**
 * ANIMATED BACKGROUND
 */
const EarthyBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#fdfcf9] pointer-events-none">
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-orange-200/10 blur-[120px] rounded-full animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-emerald-100/10 blur-[150px] rounded-full animate-pulse delay-1000" />
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]" />
      
      {[...Array(15)].map((_, i) => (
        <div 
          key={i}
          className="absolute bg-orange-400/10 rounded-full blur-[2px]"
          style={{
            width: Math.random() * 4 + 2 + 'px',
            height: Math.random() * 4 + 2 + 'px',
            left: Math.random() * 100 + '%',
            top: Math.random() * 100 + '%',
            animation: `float ${Math.random() * 20 + 20}s linear infinite`,
            animationDelay: `-${Math.random() * 20}s`
          }}
        />
      ))}
    </div>
  );
};

/**
 * REVEAL HOOK
 */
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
    return () => observer?.current && observer.unobserve(domRef.current);
  }, []);

  return [domRef, isVisible];
};

const SectionHeader = ({ subtitle, title, centered = false, dark = false }) => {
  const [ref, isVisible] = useReveal();
  return (
    <div 
      ref={ref}
      className={`mb-16 transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} ${centered ? 'text-center' : ''}`}
    >
      <div className={`flex items-center gap-3 mb-4 ${centered ? 'justify-center' : ''}`}>
        <div className={`h-px w-8 ${dark ? 'bg-orange-500/30' : 'bg-orange-800/30'}`} />
        <h2 className={`text-[10px] font-bold uppercase tracking-[0.5em] ${dark ? 'text-orange-400' : 'text-orange-900/70'}`}>
          {subtitle}
        </h2>
        <div className={`h-px w-8 ${dark ? 'bg-orange-500/30' : 'bg-orange-800/30'}`} />
      </div>
      <h3 className={`text-4xl md:text-6xl font-serif leading-tight ${dark ? 'text-white' : 'text-stone-900'}`}>
        {title}
      </h3>
    </div>
  );
};

const Navbar = ({ onNavigate, currentView }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['Heritage', 'Expertise', 'The Path', 'Visions'];

  const handleLinkClick = (id) => {
    if (currentView !== 'home') {
      onNavigate('home');
      setTimeout(() => {
        document.getElementById(id.toLowerCase().replace(' ', ''))?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.getElementById(id.toLowerCase().replace(' ', ''))?.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-700 ${isScrolled || currentView !== 'home' ? 'bg-stone-900/95 backdrop-blur-xl py-4 shadow-2xl' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex justify-between items-center">
        <div className="flex items-center gap-4 group cursor-pointer" onClick={() => onNavigate('home')}>
          <div className="relative w-10 h-10 border border-orange-400/50 flex items-center justify-center transition-all duration-500 group-hover:bg-orange-400">
            <span className={`font-serif font-bold text-xl transition-colors ${isScrolled || isMobileMenuOpen || currentView !== 'home' ? 'text-white' : 'text-stone-900'} group-hover:text-stone-900`}>S</span>
          </div>
          <div className="flex flex-col">
            <span className={`font-serif text-lg md:text-xl tracking-[0.15em] leading-none transition-colors ${isScrolled || currentView !== 'home' ? 'text-white' : 'text-stone-900'}`}>STHIRA AALAYA</span>
            <span className="text-[8px] tracking-[0.4em] text-orange-500 uppercase mt-1">Heritage & Engineering</span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <button 
                key={item} 
                onClick={() => handleLinkClick(item)}
                className={`text-[10px] uppercase tracking-[0.3em] font-medium transition-all hover:text-orange-500 ${isScrolled || currentView !== 'home' ? 'text-stone-300' : 'text-stone-700'}`}
            >
              {item}
            </button>
          ))}
          <button 
            onClick={() => handleLinkClick('contact')}
            className="bg-orange-900 hover:bg-orange-950 text-white px-8 py-3 text-[10px] font-bold tracking-[0.3em] uppercase transition-all rounded-full shadow-lg hover:shadow-orange-900/20"
          >
            Inquire
          </button>
        </div>

        <button className={`md:hidden ${isScrolled || currentView !== 'home' ? 'text-white' : 'text-stone-900'}`} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 w-full h-screen bg-stone-900 p-12 flex flex-col items-center justify-center gap-8 animate-in fade-in duration-500 text-white z-[60]">
          <button className="absolute top-8 right-8" onClick={() => setIsMobileMenuOpen(false)}><X size={32}/></button>
          {navItems.map(item => (
            <button key={item} className="text-3xl font-serif hover:text-orange-400 transition-colors" onClick={() => handleLinkClick(item)}>{item}</button>
          ))}
          <button onClick={() => handleLinkClick('contact')} className="mt-4 bg-orange-800 px-10 py-4 rounded-full text-xs font-bold uppercase tracking-widest">Inquire</button>
        </div>
      )}
    </nav>
  );
};

const VisionExplorer = () => {
    const [selectedCategory, setSelectedCategory] = useState(null);

    const categories = [
        {
            id: 'bedroom',
            title: 'Sacred Sanctuaries',
            subtitle: 'Bedrooms & Private Suites',
            cover: 'https://i.pinimg.com/1200x/ce/84/5c/ce845c239fb139bc0bdcdc0df5a8970f.jpg',
            styleNote: 'Rest as a sacred ritual. Our palettes utilize muted lime-wash, warm teak wood, and organic linens. Lighting is indirect, mimicking the soft glow of a dusk horizon.',
            gallery: [
                'https://i.pinimg.com/736x/4f/e9/68/4fe96807e9642569a4f9329c52dee32d.jpg',
                'https://i.pinimg.com/736x/7d/49/59/7d495958cb58513b7c7c0e84db37ad1d.jpg',
                'https://i.pinimg.com/736x/97/d0/ea/97d0eab64afe5a7e5310a1c175434e43.jpg',
                'https://i.pinimg.com/1200x/5a/8c/63/5a8c6314dcc62b9cce16d28196bada78.jpg',
                'https://i.pinimg.com/1200x/ce/84/5c/ce845c239fb139bc0bdcdc0df5a8970f.jpg',
                'https://i.pinimg.com/736x/ac/fd/86/acfd8699969576c3abf8fccc9e0bcf50.jpg'
            ]
        },
        {
            id: 'living',
            title: 'Gathering Grounds',
            subtitle: 'Formal Living & Verandahs',
            cover: 'https://i.pinimg.com/1200x/e3/a9/0f/e3a90f39dd03a411a5c37b2cd93c5075.jpg',
            styleNote: 'Designed for conversation. Expansive heights, cantilevered stone features, and heritage patterns mixed with modern minimalism. Earth-bound tones: clay, stone, ash.',
            gallery: [
                'https://i.pinimg.com/736x/90/4d/a1/904da121880e54f7f683967cf1c9f9e0.jpg',
                'https://i.pinimg.com/1200x/cb/af/41/cbaf41af6d8df06692a21b7e70f0a95b.jpg',
                'https://i.pinimg.com/1200x/14/91/db/1491db1610a543e115b5036eae9df34f.jpg',
                'https://i.pinimg.com/1200x/16/7c/5c/167c5c596d9db7f1752d18785e29a1b3.jpg',
                'https://i.pinimg.com/1200x/5b/69/cd/5b69cd09d8a23cc9b372b75a80aaf109.jpg',
                'https://i.pinimg.com/736x/4c/c7/fb/4cc7fbae79f38df55d280b462a4f55a4.jpg',
                'https://i.pinimg.com/736x/51/9b/44/519b444a0b90c6a04c4eb06beeb7d2e4.jpg'
            ]
        },
        {
            id: 'kitchen',
            title: 'Culinary Hearts',
            subtitle: 'Gourmet Kitchens & Dining',
            cover: 'https://i.pinimg.com/736x/f5/52/e1/f552e1a51fea6f81065d265747e4cd8a.jpg',
            styleNote: 'The engine of the home. High-precision modular engineering meets the tactile warmth of hand-finished granite and dark oak.',
            gallery: [
                'https://i.pinimg.com/1200x/21/25/00/212500d763818d8435bc86acc3e3b255.jpg',
                'https://i.pinimg.com/736x/83/86/76/838676eebdf3e047c079c2925f4fcf38.jpg',
                'https://i.pinimg.com/736x/a2/9f/aa/a29faacb39fbc5fa4ecf02ef540ad1c3.jpg',
                'https://i.pinimg.com/1200x/54/b3/97/54b397f90233d267142f00ea8b52df61.jpg',
                'https://i.pinimg.com/736x/02/af/2f/02af2f0b0e562fb6771d528f83eb0315.jpg'
            ]
        },
        {
            id: 'garden',
            title: 'Earthy Voids',
            subtitle: 'Gardens & Patios',
            cover: 'https://i.pinimg.com/1200x/97/66/9f/97669f3dab9b4677d9de477b679a62ef.jpg',
            styleNote: 'Engineered ecosystems. Indigenous plants and stone masonry create natural air filtration zones and spiritual retreats.',
            gallery: [
                'https://i.pinimg.com/1200x/f2/ef/07/f2ef07574cde1928d25f3d995eafc6b9.jpg',
                'https://i.pinimg.com/1200x/80/79/2d/80792dba88fc38970142072e108b6c76.jpg',
                'https://i.pinimg.com/1200x/db/67/33/db6733d8d46b801cd48a36a16cff1e6f.jpg',
                'https://i.pinimg.com/1200x/c7/e2/6d/c7e26d8cfbd04cd7254d7394ecb196ec.jpg'
            ]
        }
    ];

    if (selectedCategory) {
        const cat = categories.find(c => c.id === selectedCategory);
        return (
            <div className="pt-32 pb-20 min-h-screen animate-in fade-in slide-in-from-bottom-4 duration-700">
                <div className="max-w-7xl mx-auto px-8">
                    <button 
                        onClick={() => setSelectedCategory(null)}
                        className="flex items-center gap-3 text-orange-900 font-bold text-[10px] tracking-widest uppercase mb-12 group"
                    >
                        <ArrowLeft size={16} className="group-hover:-translate-x-2 transition-transform" /> Back to Explorer
                    </button>
                    
                    <div className="flex flex-col md:flex-row gap-16 items-end mb-20">
                        <div className="md:w-2/3">
                            <SectionHeader subtitle="Style Vision" title={cat.title} />
                            <p className="text-stone-600 font-light leading-loose text-lg max-w-xl">
                                {cat.styleNote}
                            </p>
                        </div>
                        <div className="md:w-1/3 flex justify-end">
                            <div className="text-right">
                                <p className="text-[10px] uppercase tracking-widest text-orange-500 font-bold mb-2">Imagination Marker</p>
                                <p className="text-stone-400 font-mono text-xs">VIS_SEC_{cat.id.toUpperCase()}_04</p>
                            </div>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {cat.gallery.map((img, i) => (
                            <div key={i} className="relative group overflow-hidden rounded-2xl shadow-xl aspect-[4/3]">
                                {/* Color on mobile, B&W to Color on Desktop */}
                                <img src={img} alt="Vision Detail" className="w-full h-full object-cover grayscale-0 lg:grayscale lg:group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" />
                                <div className="absolute inset-0 bg-stone-900/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="pt-32 pb-20 min-h-screen">
            <div className="max-w-7xl mx-auto px-8">
                <SectionHeader subtitle="The Vision Explorer" title="How We Imagine" centered />
                <p className="text-center text-stone-600 max-w-2xl mx-auto -mt-10 mb-20 font-light">
                    Every section of a Sthira Aalaya is a meticulous balance of technical precision and artistic vision. Explore the parts that make our wholes.
                </p>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {categories.map((cat) => (
                        <div 
                            key={cat.id}
                            onClick={() => setSelectedCategory(cat.id)}
                            className="group relative h-[500px] rounded-3xl overflow-hidden cursor-pointer shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-stone-200"
                        >
                            {/* Color on mobile, B&W to Color on Desktop */}
                            <img src={cat.cover} className="w-full h-full object-cover grayscale-0 lg:grayscale lg:group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110" alt={cat.title} />
                            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent opacity-80" />
                            
                            <div className="absolute bottom-10 left-8 right-8">
                                <div className="flex items-center gap-3 text-orange-400 mb-2">
                                    <Scaling size={14} />
                                    <span className="text-[8px] font-bold uppercase tracking-[0.3em]">{cat.subtitle}</span>
                                </div>
                                <h4 className="text-2xl font-serif text-white mb-6">{cat.title}</h4>
                                <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-white group-hover:bg-white group-hover:text-stone-900 transition-all duration-500">
                                    <Maximize2 size={16} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const BrandLedger = () => {
    const brands = [
        {
            category: "Structural Core",
            icon: <Construction size={18} />,
            desc: "The invisible strength of your Aalaya.",
            items: [
                { name: "UltraTech Cement", type: "Cement" },
                { name: "TATA Tiscon", type: "Steel" },
                { name: "JSW Steel", type: "Reinforcement" },
                { name: "ACC Concrete", type: "Ready Mix" }
            ]
        },
        {
            category: "Surface Artistry",
            icon: <Brush size={18} />,
            desc: "The tactile skin of heritage luxury.",
            items: [
                { name: "Asian Paints Royale", type: "Interior" },
                { name: "Jotun Majestic", type: "Exterior" },
                { name: "Saint-Gobain", type: "Glazing" },
                { name: "Godrej Locks", type: "Hardware" }
            ]
        },
        {
            category: "Ambient Systems",
            icon: <Sun size={18} />,
            desc: "Engineering the mood and comfort.",
            items: [
                { name: "Philips Hue", type: "Lighting" },
                { name: "Lutron", type: "Automation" },
                { name: "Schneider Electric", type: "Electrical" },
                { name: "Havells", type: "Switchgear" }
            ]
        },
        {
            category: "Fluid Mechanics",
            icon: <Droplet size={18} />,
            desc: "Sanitary precision for daily rituals.",
            items: [
                { name: "Kohler", type: "Fixtures" },
                { name: "Jaquar Artize", type: "Faucets" },
                { name: "Kajaria Eternity", type: "Tiles" },
                { name: "Somany", type: "Ceramics" }
            ]
        }
    ];

    return (
        <section className="py-32 bg-stone-900 border-t border-white/5">
            <div className="max-w-7xl mx-auto px-8">
                <SectionHeader subtitle="Branded Purity" title="The Specification Ledger" dark />
                
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-white/10 rounded-3xl overflow-hidden border border-white/10">
                    {brands.map((zone, i) => (
                        <div key={i} className="bg-stone-900 p-10 hover:bg-stone-800 transition-colors group">
                            <div className="text-orange-500 mb-6 group-hover:scale-110 transition-transform duration-500">
                                {zone.icon}
                            </div>
                            <h4 className="text-white font-serif text-xl mb-3">{zone.category}</h4>
                            <p className="text-stone-500 text-xs leading-relaxed mb-10 h-10">{zone.desc}</p>
                            
                            <div className="space-y-6">
                                {zone.items.map((item, j) => (
                                    <div key={j} className="flex flex-col border-b border-white/5 pb-4 last:border-0">
                                        <span className="text-stone-300 font-medium text-sm tracking-wide">{item.name}</span>
                                        <span className="text-[9px] uppercase tracking-widest text-stone-600 mt-1">{item.type}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const EngineeringProtocol = () => {
    const [ref, isVisible] = useReveal();
    
    const audits = [
        { 
            label: 'Soil Density (SBC)', 
            value: '280 kN/m²', 
            desc: 'Validated safe-bearing capacity for three-floor verticality.', 
            icon: <Compass size={18}/> 
        },
        { 
            label: 'Concrete Grade', 
            value: 'M25 Ready-Mix', 
            desc: 'Certified high-compressive mix with slump-test validation on-site.', 
            icon: <HardHat size={18}/> 
        },
        { 
            label: 'Clear Cover', 
            value: '40mm Certified', 
            desc: 'Ensuring zero corrosion paths for the structural rebar skeleton.', 
            icon: <Ruler size={18}/> 
        },
        { 
            label: 'Steel Path', 
            value: 'TATA FE550D', 
            desc: '1:1 Documentation of ductile high-strength reinforcement bars.', 
            icon: <Database size={18}/> 
        }
    ];

    return (
        <section className="py-32 relative bg-stone-950 overflow-hidden">
            <div className="absolute inset-0 opacity-10 pointer-events-none" 
                 style={{ backgroundImage: 'linear-gradient(#444 1px, transparent 1px), linear-gradient(90deg, #444 1px, transparent 1px)', backgroundSize: '50px 50px' }} />
            
            <div className="max-w-7xl mx-auto px-8 relative z-10">
                <div className="grid lg:grid-cols-2 gap-24 items-center">
                    <div ref={ref}>
                        <SectionHeader subtitle="Site Quality Control" title="Precision Beyond Sight." dark />
                        <p className="text-stone-400 font-light leading-loose text-lg mb-12">
                            A Sthira Aalaya isn't just designed; it's audited. While others focus on the skin, we obsess over the skeleton. Our engineering protocol ensures that every cubic foot of your home meets elite structural standards.
                        </p>
                        
                        <div className="grid sm:grid-cols-2 gap-6">
                            {audits.map((item, i) => (
                                <div key={i} className={`p-8 bg-white/5 border border-white/10 rounded-2xl transition-all duration-700 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ transitionDelay: `${i * 150}ms` }}>
                                    <div className="text-orange-500 mb-6">{item.icon}</div>
                                    <h4 className="text-[10px] uppercase tracking-[0.3em] text-stone-500 mb-2 font-bold">{item.label}</h4>
                                    <p className="text-2xl font-serif text-white mb-4">{item.value}</p>
                                    <p className="text-xs text-stone-500 font-light leading-relaxed">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative group">
                        <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 bg-stone-900 relative shadow-2xl">
                             {/* Color on mobile, B&W to Color on Desktop */}
                             <img 
                                src="https://i.pinimg.com/1200x/8a/01/c5/8a01c57277b584a2fe557be7da08850a.jpg" 
                                className="w-full h-full object-cover opacity-40 grayscale-0 lg:grayscale lg:group-hover:grayscale-0 transition-transform duration-[3s] group-hover:scale-105" 
                                alt="Construction Detail" 
                             />
                             <div className="absolute inset-0 p-12 flex flex-col justify-between">
                                <div className="flex justify-between items-start">
                                    <div className="p-4 border border-orange-500/50 bg-stone-950/80 backdrop-blur-md rounded-lg">
                                        <p className="text-[8px] font-mono text-orange-500 uppercase tracking-widest mb-1">Audit_Marker_QC</p>
                                        <p className="text-xs text-white font-serif">Structure: Columns C1-C12</p>
                                        <div className="mt-2 flex gap-1">
                                            {[...Array(5)].map((_, j) => <div key={j} className="w-4 h-1 bg-orange-500" />)}
                                        </div>
                                    </div>
                                    <Target className="text-orange-500/40 animate-pulse" size={40} />
                                </div>
                                
                                <div className="space-y-4">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white"><ClipboardCheck size={20}/></div>
                                        <div>
                                            <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400">Structural Audit</p>
                                            <p className="text-sm text-white font-serif italic">Verified for 100-year stability.</p>
                                        </div>
                                    </div>
                                    <div className="p-6 bg-stone-950/60 backdrop-blur-md border border-white/5 rounded-xl">
                                        <div className="flex justify-between mb-4">
                                            <span className="text-[8px] font-mono text-stone-500">MIX_RATIO: 1:1.5:3</span>
                                            <span className="text-[8px] font-mono text-stone-500">COVER: 40MM</span>
                                        </div>
                                        <div className="h-1 w-full bg-stone-800 rounded-full overflow-hidden">
                                            <div className="h-full bg-orange-500 w-[95%] animate-pulse" />
                                        </div>
                                    </div>
                                </div>
                             </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const Hero = ({ onExplore }) => {
  const [lensPos, setLensPos] = useState({ x: 50, y: 50 });
  const containerRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setLensPos({ x, y });
  };

  return (
    <section className="relative h-screen w-full flex items-center overflow-hidden">
      <div className="absolute right-0 top-0 w-1/2 h-full hidden lg:flex items-center justify-center p-20 z-10">
        <div 
          ref={containerRef}
          onMouseMove={handleMouseMove}
          className="relative w-full h-[80%] rounded-3xl overflow-hidden cursor-crosshair shadow-2xl border border-orange-200/20 bg-stone-100"
        >
          <div className="absolute inset-0 z-0">
            <img 
              src="https://i.pinimg.com/1200x/7c/a9/09/7ca909cf4faf5cc62845d76fc0528d76.jpg" 
              className="w-full h-full object-cover grayscale opacity-80"
              alt="Luxury Aalaya Finished" 
            />
            <div className="absolute inset-0 bg-stone-900/10" />
          </div>

          <div 
            className="absolute inset-0 z-10 pointer-events-none"
            style={{
              clipPath: `circle(150px at ${lensPos.x}% ${lensPos.y}%)`,
              transition: 'clip-path 0.1s ease-out'
            }}
          >
             <div className="w-full h-full bg-stone-950 relative overflow-hidden">
                <div className="absolute inset-0 opacity-40 bg-[url('https://www.transparenttextures.com/patterns/graph-paper.png')]" />
                <svg viewBox="0 0 400 300" className="w-full h-full p-20 text-orange-500 opacity-60">
                   <path d="M50 250 L50 100 L200 50 L350 100 L350 250 Z" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
                   <path d="M50 150 H350 M150 150 V250 M250 150 V250" fill="none" stroke="currentColor" strokeWidth="0.5" />
                   <circle cx="200" cy="150" r="40" fill="none" stroke="currentColor" strokeWidth="0.5" />
                </svg>
                <img 
                  src="https://i.pinimg.com/1200x/7c/a9/09/7ca909cf4faf5cc62845d76fc0528d76.jpg" 
                  className="absolute inset-0 w-full h-full object-cover mix-blend-overlay brightness-150 contrast-125"
                  alt="Structural Core" 
                />
             </div>
          </div>

          <div 
            className="absolute z-20 pointer-events-none transition-all duration-100 ease-out"
            style={{ left: `${lensPos.x}%`, top: `${lensPos.y}%`, transform: 'translate(-50%, -50%)' }}
          >
            <div className="relative">
               <div className="absolute -inset-10 border border-orange-500/30 rounded-full animate-ping" />
               <Crosshair size={32} className="text-orange-500" />
            </div>
          </div>
        </div>
      </div>
        
      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-8 w-full mt-20">
        <div className="max-w-2xl">
          <div className="overflow-hidden mb-6">
            <div className="flex items-center gap-4 animate-slide-up">
              <span className="w-12 h-[1px] bg-orange-600/50" />
              <span className="text-orange-900 text-[11px] font-bold tracking-[0.5em] uppercase">The Science of Soulful Living</span>
            </div>
          </div>
          <h1 className="text-6xl md:text-8xl font-serif text-stone-900 mb-8 leading-[1.1] animate-fade-in-up">
            Stable Foundations.<br />
            <span className="italic font-light text-orange-900">Heritage Spirits.</span>
          </h1>
          <p className="text-lg md:text-xl text-stone-800/80 mb-12 leading-relaxed font-light max-w-lg animate-fade-in-up delay-200">
            A boutique construction studio marrying engineering rigor with heritage aesthetics. 
            We document every kilogram of steel to build your future legacy.
          </p>
          <div className="flex flex-wrap gap-6 animate-fade-in-up delay-500">
            <button 
                onClick={onExplore}
                className="px-10 py-5 bg-stone-900 hover:bg-orange-900 text-white font-bold uppercase tracking-[0.2em] text-[10px] transition-all flex items-center gap-3 rounded-full shadow-xl"
            >
              Explore Visions <ArrowUpRight size={16} />
            </button>
            <div className="flex items-center gap-3 px-6 py-5 border border-stone-300 rounded-full backdrop-blur-md bg-white/20">
              <ShieldCheck className="text-orange-700" size={18} />
              <span className="text-[10px] font-bold uppercase tracking-widest text-stone-800">100% Documentation</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Philosophy = () => (
    <section id="heritage" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-t-full overflow-hidden border-[1px] border-orange-200/50 p-4 bg-white shadow-2xl">
              {/* Color on mobile, B&W to Color on Desktop */}
              <img src="https://i.pinimg.com/1200x/1d/0a/ba/1d0aba5d4eaed309cbc3bff94d5f1580.jpg" alt="Detail" className="w-full h-full object-cover rounded-t-full grayscale-0 lg:grayscale lg:hover:grayscale-0 transition-all duration-1000" />
            </div>
            <div className="absolute -bottom-10 -right-10 bg-orange-900 p-12 text-white hidden md:block shadow-2xl">
              <h4 className="font-serif text-3xl mb-2 italic">01</h4>
              <p className="text-[10px] uppercase tracking-widest font-bold text-orange-400">Heritage Built</p>
            </div>
          </div>
          <div>
            <SectionHeader subtitle="Philosophy" title="Stability is our Signature" />
            <p className="text-xl text-stone-800 font-serif italic mb-8 leading-relaxed">"A home should feel like it has been there for centuries, even on the day we hand over the keys."</p>
            <p className="text-stone-600 mb-10 leading-loose font-light text-lg">At **Sthira Aalaya**, we marry the structural precision of civil engineering with the aesthetic soul of traditional luxury.</p>
            <div className="grid sm:grid-cols-2 gap-10">
              <div className="group">
                <div className="flex items-center gap-3 mb-4"><Trees className="text-orange-800" size={24} /><h4 className="font-serif text-xl text-stone-900">Vernacular Luxury</h4></div>
                <p className="text-sm text-stone-600 font-light leading-relaxed">Earth-friendly materials and traditional layouts like 'Tharavad' styles refined with modern engineering.</p>
              </div>
              <div className="group">
                <div className="flex items-center gap-3 mb-4"><Sparkles className="text-orange-800" size={24} /><h4 className="font-serif text-xl text-stone-900">Certified Purity</h4></div>
                <p className="text-sm text-stone-600 font-light leading-relaxed">We document every kg of steel and every liter of paint. Transparency is our bedrock.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
);

const GenesisStudio = () => {
    const [ref, isVisible] = useReveal();
    const visions = [
      { title: "The Sculptural Void", tag: "Spatial Imagination", desc: "We imagine light as a primary building material.", img: "https://i.pinimg.com/1200x/a0/8b/fa/a08bfaca30f931ca60656163ca1ea2fd.jpg", icon: <Focus size={20} /> },
      { title: "Tactile Honesty", tag: "Material Vision", desc: "The raw truth of natural elements in balance.", img: "https://i.pinimg.com/736x/62/77/c4/6277c42d346b5dd675305716d4fe46b2.jpg", icon: <PenTool size={20} /> },
      { title: "Future Heritage", tag: "Ethereal", desc: "Structural integrity documented for generations.", img: "https://i.pinimg.com/1200x/e3/f9/84/e3f9840cf8457f1133200443b79bafa9.jpg", icon: <Scaling size={20} /> }
    ];
    return (
        <section className="py-32 bg-stone-900 overflow-hidden">
            <div className="max-w-7xl mx-auto px-8">
                <div className="flex flex-col md:flex-row gap-20 items-end mb-24">
                  <div className="md:w-1/2">
                    <SectionHeader subtitle="The Studio" title="Imagination Engineered" dark />
                    <p className="text-stone-400 font-light leading-relaxed text-lg max-w-lg">Our style isn't a fixed aesthetic—it's a process of Genesis where engineering meets art.</p>
                  </div>
                </div>
                <div ref={ref} className="grid lg:grid-cols-3 gap-12">
                    {visions.map((v, i) => (
                        <div key={i} className={`group relative transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`} style={{ transitionDelay: `${i * 200}ms` }}>
                            <div className="relative overflow-hidden aspect-[3/4] rounded-2xl mb-8">
                                {/* Color on mobile, B&W to Color on Desktop */}
                                <img src={v.img} className="w-full h-full object-cover grayscale-0 lg:grayscale lg:group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110" alt="" />
                                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent opacity-60" />
                                <div className="absolute bottom-8 left-8 right-8">
                                  <div className="flex items-center gap-3 text-orange-400 mb-2">{v.icon}<span className="text-[9px] font-bold uppercase tracking-[0.3em]">{v.tag}</span></div>
                                  <h4 className="text-2xl font-serif text-white">{v.title}</h4>
                                </div>
                            </div>
                            <p className="text-sm text-stone-400 font-light leading-loose">{v.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Expertise = () => {
    const cards = [
        { title: "Luxury Villas", desc: "Modern architectural marvels with vast open spaces.", img: "https://i.pinimg.com/1200x/87/66/ce/8766ce7bd6007c384114de48f9b128f3.jpg" },
        { title: "Heritage Homes", desc: "Reviving ancestral architecture using stone and wood.", img: "https://i.pinimg.com/1200x/99/8b/98/998b98d84a73c4c1a139b18b529d1587.jpg" },
        { title: "Structural Audits", desc: "Elite engineering assessments for existing structures.", img: "https://i.pinimg.com/1200x/25/75/79/257579cd91eb4c7b3d48193da76ae1d8.jpg" }
    ];
    return (
        <section id="expertise" className="py-32 bg-stone-950 text-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-8">
                <SectionHeader subtitle="Our Craft" title="Two Worlds. One Standard." dark />
                <div className="grid md:grid-cols-3 gap-8">
                    {cards.map((card, i) => (
                        <div key={i} className="group bg-stone-900 p-2 rounded-sm overflow-hidden">
                            <div className="overflow-hidden aspect-[4/3]">
                                {/* Color on mobile, B&W to Color on Desktop */}
                                <img src={card.img} className="w-full h-full object-cover grayscale-0 lg:grayscale lg:group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110" alt="" />
                            </div>
                            <div className="p-6"><h4 className="text-2xl font-serif mb-4 group-hover:text-orange-400 transition-colors">{card.title}</h4><p className="text-stone-500 text-sm">{card.desc}</p></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Path = () => {
    const steps = [
        { title: "Discovery", desc: "Deep dive into your lifestyle and heritage requirements." },
        { title: "Site Forensics", desc: "Scientific soil testing and structural feasibility studies." },
        { title: "The Blueprint", desc: "Architectural soul meets engineering precision on paper." },
        { title: "The Covenant", desc: "A transparent agreement with every material specified." },
        { title: "The Creation", desc: "Engineer-led construction with milestone quality checks." },
        { title: "The Handover", desc: "Complete documentation of the build handed over to you." }
    ];
    return (
        <section id="thepath" className="py-32 relative">
            <div className="max-w-7xl mx-auto px-8">
                <SectionHeader subtitle="The Journey" title="Your Vision, Our Engineering" centered />
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">
                    {steps.map((step, i) => (
                        <div key={i} className="p-10 bg-white border border-stone-100 hover:shadow-2xl transition-all duration-500 rounded-2xl group text-left">
                            <span className="text-xs font-bold text-orange-800 opacity-50 group-hover:opacity-100 transition-opacity">STEP 0{i+1}</span>
                            <h4 className="text-xl font-serif mt-2 mb-4 text-stone-900">{step.title}</h4>
                            <p className="text-sm text-stone-600 font-light leading-loose">{step.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const VisionsPreview = () => (
    <section id="visions" className="py-32 bg-[#ebe8df]">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="md:w-1/3">
            <SectionHeader subtitle="Inaugural" title="Concepts in Genesis" />
            <p className="text-stone-700 font-light leading-relaxed mb-8 text-lg">LANDMARK PROJECTS FINALIZED SOON.</p>
            <div className="inline-flex items-center gap-4 text-orange-900 font-bold text-[10px] tracking-widest uppercase border-b border-orange-900/30 pb-2 cursor-pointer group">
              View Architectural Portfolio <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
          <div className="md:w-2/3 grid sm:grid-cols-2 gap-8">
              <div className="rounded-2xl overflow-hidden aspect-[3/4] shadow-xl">
                {/* Color on mobile, B&W to Color on Desktop */}
                <img src="https://i.pinimg.com/736x/8b/74/27/8b7427b6239928d4821e9e717880f03d.jpg" className="w-full h-full object-cover grayscale-0 lg:grayscale lg:hover:grayscale-0 transition-all duration-1000" alt="" />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-[3/4] shadow-xl">
                {/* Color on mobile, B&W to Color on Desktop */}
                <img src="https://i.pinimg.com/736x/ff/da/90/ffda909df2790d43c58d10b8a4b24e67.jpg" className="w-full h-full object-cover grayscale-0 lg:grayscale lg:hover:grayscale-0 transition-all duration-1000" alt="" />
              </div>
          </div>
        </div>
      </div>
    </section>
);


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
                <li><button onClick={() => window.scrollTo(0,0)} className="hover:text-orange-500 transition-colors text-left">Heritage</button></li>
                <li><button onClick={() => document.getElementById('expertise')?.scrollIntoView({behavior: 'smooth'})} className="hover:text-orange-500 transition-colors text-left">Expertise</button></li>
                <li><button onClick={() => document.getElementById('thepath')?.scrollIntoView({behavior: 'smooth'})} className="hover:text-orange-500 transition-colors text-left">The Path</button></li>
                <li><button onClick={() => document.getElementById('visions')?.scrollIntoView({behavior: 'smooth'})} className="hover:text-orange-500 transition-colors text-left">Visions</button></li>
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
          <p className="text-[9px] uppercase tracking-[0.3em]">© 2026 Sthira Aalaya Builders & Engineers. Starting future legacies.</p>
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
  const [view, setView] = useState('home');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view]);

  return (
    <div className="font-sans text-stone-900 bg-[#fdfcf9] selection:bg-orange-900 selection:text-white scroll-smooth min-h-screen">
      <EarthyBackground />
      <Navbar onNavigate={setView} currentView={view} />
      
      {view === 'home' ? (
          <div className="animate-in fade-in duration-1000">
            <Hero onExplore={() => setView('explorer')} />
            <Philosophy />
            <EngineeringProtocol />
            <GenesisStudio />
            <Expertise />
            <BrandLedger />
            <Path />
            <VisionsPreview />
            
            <section className="py-24 bg-orange-900 text-white overflow-hidden relative">
              <div className="absolute top-15 right-5 w-full h-full opacity-5 pointer-events-none text-[20vw] md:text-[8vw] lg:text-[6vw] font-serif font-black italic whitespace-nowrap select-none">
                TRANSPARENT
              </div>
              <div className="max-w-7xl mx-auto px-8 relative z-10 text-center">
                <h3 className="text-4xl md:text-5xl font-serif mb-8 max-w-4xl mx-auto leading-tight">
                  "Where strong foundations, thoughtful design, and precise engineering come together to create homes that last for generations."
                </h3>
                <div className="h-px w-24 bg-white/30 mx-auto mb-8" />
                <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-orange-300">Sthira Aalaya Engineering Protocol</p>
              </div>
            </section>
            
            <Contact />
            <Footer />
          </div>
      ) : (
          <div className="animate-in fade-in slide-in-from-right-10 duration-700">
            <VisionExplorer />
            <Footer />
          </div>
      )}
      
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

        @keyframes slide-up {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        @keyframes fade-in-up {
          from { transform: translateY(40px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes spin-slow-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }

        @keyframes scan-y {
          0% { transform: translateY(-50px); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateY(50px); opacity: 0; }
        }

        @keyframes float-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        .animate-slide-up { animation: slide-up 1s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .animate-fade-in-up { opacity: 0; animation: fade-in-up 1.4s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .animate-spin-slow { animation: spin-slow 20s linear infinite; }
        .animate-spin-slow-reverse { animation: spin-slow-reverse 30s linear infinite; }
        .animate-scan-y { animation: scan-y 2.5s ease-in-out infinite; }
        .animate-float-slow { animation: float-slow 4s ease-in-out infinite; }

        .delay-200 { animation-delay: 0.2s; }
        .delay-500 { animation-delay: 0.5s; }
        .delay-700 { animation-delay: 0.7s; }

        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

        html { scroll-behavior: smooth; }
        
        body {
          scrollbar-width: thin;
          scrollbar-color: #78350f #f3f0e9;
        }
      `}</style>
    </div>
  );
}