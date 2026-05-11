import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useInView } from 'motion/react';
import { Menu, X, ArrowRight, MapPin, Phone, Mail, Instagram, Facebook, Twitter, ChevronRight, Play, Star, Shield, Clock } from 'lucide-react';

// --- ДАННЫЕ И КОНСТАНТЫ (DATA) ---
const NAV_LINKS = [
  { id: 'home', label: 'Главная' },
  { id: 'residences', label: 'Резиденции' },
  { id: 'amenities', label: 'Привилегии' },
  { id: 'vision', label: 'Философия' },
  { id: 'contact', label: 'Консьерж' }
];

const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1600607687931-cebf58b230cd?auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1628102491629-778571d893a3?auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=80"
];

const RESIDENCES = [
  {
    id: 1,
    title: 'Пентхаус Сириус',
    price: '$12,500,000',
    area: '850 м²',
    beds: 5,
    baths: 6,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80',
    desc: 'Абсолютная вершина роскоши. Двухуровневый пентхаус с панорамным бассейном и видом на 360 градусов.'
  },
  {
    id: 2,
    title: 'Вилла Аврора',
    price: '$8,200,000',
    area: '620 м²',
    beds: 4,
    baths: 4.5,
    image: 'https://images.unsplash.com/photo-1600607687931-cebf58b230cd?auto=format&fit=crop&q=80',
    desc: 'Воплощение элегантности. Приватный сад, винный погреб и собственный кинотеатр.'
  },
  {
    id: 3,
    title: 'Сюит Эклипс',
    price: '$4,100,000',
    area: '340 м²',
    beds: 3,
    baths: 3,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80',
    desc: 'Идеальный баланс пространства и света. Панорамное остекление и отделка редкими породами дерева.'
  },
  {
    id: 4,
    title: 'Резиденция Нова',
    price: '$6,800,000',
    area: '510 м²',
    beds: 4,
    baths: 5,
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80',
    desc: 'Авангардная архитектура и умный дом последнего поколения с видом на залив.'
  }
];

const AMENITIES = [
  {
    title: "Инфинити Бассейн",
    desc: "Бассейн на крыше с температурным контролем и потрясающим видом на горизонт. Личный оазис среди неба.",
    image: "https://images.unsplash.com/photo-1576013551627-11dc5f22cce6?auto=format&fit=crop&q=80"
  },
  {
    title: "SPA & Wellness",
    desc: "Эксклюзивный термальный комплекс. Хаммам, соляная пещера и массажные кабинеты для полного восстановления.",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80"
  },
  {
    title: "Закрытый Клуб",
    desc: "Лаунж-пространство для резидентов. Каминный зал, сигарная комната и личный сомелье всегда к вашим услугам.",
    image: "https://images.unsplash.com/photo-1582650058093-f14122e2a392?auto=format&fit=crop&q=80"
  }
];

// --- АНИМАЦИИ (ANIMATIONS) ---
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

// --- КОМПОНЕНТЫ UI (UI COMPONENTS) ---

const MagneticButton = ({ children, onClick, className = '' }) => {
  const ref = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current!.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.2, y: middleY * 0.2 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.button
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={`relative overflow-hidden border border-gold-500/30 bg-black/50 backdrop-blur-md px-8 py-4 text-sm tracking-[0.2em] uppercase cursor-pointer hover:border-gold-500 hover:bg-gold-500/10 transition-colors duration-500 ${className}`}
    >
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};

const SectionTitle = ({ title, subtitle }: { title: string, subtitle: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <div ref={ref} className="mb-20">
      <motion.div 
        initial={{ opacity: 0, width: 0 }}
        animate={isInView ? { opacity: 1, width: '40px' } : {}}
        transition={{ duration: 1, ease: 'easeInOut' }}
        className="h-[1px] bg-gold-400 mb-6"
      />
      <motion.h4
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="uppercase tracking-[0.3em] text-xs text-gold-400 mb-4"
      >
        {subtitle}
      </motion.h4>
      <motion.div
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={staggerContainer}
      >
        {title.split(' ').map((word, idx) => (
          <div key={idx} className="overflow-hidden inline-block mr-4">
            <motion.h2 
              variants={fadeInUp}
              className="text-4xl md:text-6xl font-serif font-light text-white"
            >
              {word}
            </motion.h2>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

const NavBar = ({ currentRoute, setRoute }: { currentRoute: string, setRoute: (r: string) => void }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (id: string) => {
    setRoute(id);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-16 py-6 transition-all duration-700 ${
          scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent'
        }`}
      >
        <div className="flex-1">
          <button onClick={() => setMenuOpen(true)} className="group flex items-center gap-4 text-xs tracking-[0.2em] hover:text-gold-400 transition-colors uppercase">
            <Menu size={20} className="text-gold-400" />
            <span className="hidden sm:inline-block">Меню</span>
          </button>
        </div>

        <div className="flex-1 text-center cursor-pointer" onClick={() => handleNav('home')}>
          <h1 className="font-serif text-2xl tracking-[0.3em] font-bold text-gradient-gold">AURA</h1>
        </div>

        <div className="flex-1 flex justify-end">
          <button 
            onClick={() => handleNav('contact')}
            className="hidden sm:block text-xs uppercase tracking-[0.2em] border border-white/10 px-6 py-3 hover:bg-white hover:text-black transition-colors duration-500"
          >
            Инвестировать
          </button>
        </div>
      </motion.nav>

      {/* Огромное полноэкранное меню */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
            className="fixed inset-0 z-[100] bg-zinc-950 flex flex-col"
          >
            <div className="flex justify-between items-center p-8 md:p-16">
              <h1 className="font-serif text-2xl tracking-[0.3em] font-bold text-gold-400">AURA</h1>
              <button onClick={() => setMenuOpen(false)} className="text-white hover:text-gold-400 transition-colors group">
                <X size={32} className="group-hover:rotate-90 transition-transform duration-500" />
              </button>
            </div>

            <div className="flex-1 flex flex-col justify-center items-center gap-8 relative">
              <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80)', backgroundSize: 'cover', backgroundPosition: 'center', filter: 'grayscale(100%) blur(4px)' }}></div>
              {NAV_LINKS.map((link, idx) => (
                <motion.div
                  key={link.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + idx * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10"
                >
                  <button
                    onClick={() => handleNav(link.id)}
                    className="group"
                  >
                    <span className="text-5xl md:text-7xl font-serif font-light text-white/50 group-hover:text-gold-400 transition-colors duration-500 block text-center">
                      {link.label}
                    </span>
                    {currentRoute === link.id && (
                      <motion.div layoutId="underline" className="h-[2px] bg-gold-400 w-1/3 mx-auto mt-4" />
                    )}
                  </button>
                </motion.div>
              ))}
            </div>
            
            <div className="p-8 md:p-16 flex justify-between items-end border-t border-white/10 z-10 bg-zinc-950/80 backdrop-blur-md">
              <div className="flex gap-6">
                <Instagram className="w-5 h-5 text-white/50 hover:text-gold-400 cursor-pointer" />
                <Facebook className="w-5 h-5 text-white/50 hover:text-gold-400 cursor-pointer" />
              </div>
              <div className="text-xs tracking-[0.2em] text-white/50 uppercase">
                © {new Date().getFullYear()} AURA RESIDENCES
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Footer = ({ setRoute }: { setRoute: (r: string) => void }) => {
  return (
    <footer className="bg-zinc-950 pt-32 pb-16 px-8 md:px-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
        <div className="md:col-span-2">
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-8">Возвышенная жизнь<br /><span className="text-gold-400 italic">ждет вас</span></h2>
          <p className="text-white/50 font-light leading-relaxed max-w-sm mb-12">
            Откройте для себя коллекцию непревзойденных резиденций, где каждая деталь доведена до абсолютного совершенства.
          </p>
          <MagneticButton onClick={() => { setRoute('contact'); window.scrollTo(0,0); }}>
            Связаться с брокером
          </MagneticButton>
        </div>
        
        <div>
          <h4 className="uppercase tracking-[0.2em] text-xs text-white mb-8 border-b border-white/10 pb-4">Навигация</h4>
          <ul className="space-y-4">
            {NAV_LINKS.map(link => (
              <li key={link.id}>
                <button 
                  onClick={() => { setRoute(link.id); window.scrollTo(0,0); }}
                  className="text-white/60 hover:text-gold-400 transition-colors font-light text-sm uppercase tracking-wider"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
        
        <div>
          <h4 className="uppercase tracking-[0.2em] text-xs text-white mb-8 border-b border-white/10 pb-4">Офис продаж</h4>
          <ul className="space-y-4 text-white/60 font-light text-sm">
            <li className="flex items-center gap-3"><MapPin size={16} className="text-gold-400"/> 123 Luxury Ave, Monaco</li>
            <li className="flex items-center gap-3"><Phone size={16} className="text-gold-400"/> +372 800 123 4567</li>
            <li className="flex items-center gap-3"><Mail size={16} className="text-gold-400"/> exclusive@aura.com</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-xs tracking-widest text-white/40 uppercase">
        <p>© {new Date().getFullYear()} AURA RESIDENCES. ВСЕ ПРАВА ЗАЩИЩЕНЫ.</p>
        <div className="flex gap-8 mt-4 md:mt-0">
          <span className="cursor-pointer hover:text-white transition-colors">Политика конфиденциальности</span>
          <span className="cursor-pointer hover:text-white transition-colors">Условия использования</span>
        </div>
      </div>
    </footer>
  );
};

// --- СТРАНИЦЫ (PAGES) ---

const HomePage = ({ setRoute }: { setRoute: (r: string) => void }) => {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="w-full"
    >
      {/* HERO SECTION */}
      <div className="relative h-screen w-full overflow-hidden bg-black flex items-center justify-center">
        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute inset-0"
        >
          <img src={HERO_IMAGES[0]} alt="Hero" className="w-full h-full object-cover opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        </motion.div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            <h4 className="text-gold-400 uppercase tracking-[0.4em] text-xs md:text-sm mb-6 drop-shadow-lg">
              Коллекция Ультра-Класса
            </h4>
            <h1 className="text-5xl md:text-8xl font-serif text-white font-light leading-tight mb-8">
              Искусство Жить  <br />
              <span className="italic text-gold-400">На Вершине</span>
            </h1>
            <div className="flex justify-center gap-6 mt-12">
              <MagneticButton onClick={() => { setRoute('residences'); window.scrollTo(0,0); }}>
                Смотреть коллекцию
              </MagneticButton>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }} 
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-widest text-white/50">Прокрутите вниз</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent" />
        </motion.div>
      </div>

      {/* INTRODUCTION */}
      <section className="py-32 md:py-48 px-8 md:px-16 max-w-7xl mx-auto relative">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <SectionTitle title="Симфония Архитектуры" subtitle="Концепт" />
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.8 }}
              className="text-lg text-white/70 font-light leading-relaxed mb-10"
            >
              AURA создана для тех, кто не ищет компромиссов. Каждая деталь спроектирована с маниакальной точностью лучшими мировыми архитекторами и дизайнерами. Мы переосмыслили понятие роскошного жилья, превратив его в персонализированное произведение искусства.
            </motion.p>
            <MagneticButton onClick={() => setRoute('vision')}>
              Узнать больше
            </MagneticButton>
          </div>
          <div className="relative h-[600px] w-full">
            <motion.div
              initial={{ clipPath: "inset(100% 0 0 0)" }}
              whileInView={{ clipPath: "inset(0% 0 0 0)" }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 1.5, ease: [0.77, 0, 0.175, 1] }}
              className="absolute inset-0"
            >
              <img src={HERO_IMAGES[1]} alt="Architecture detail" className="w-full h-full object-cover" />
              <div className="absolute inset-0 border border-gold-500/30 transform translate-x-4 translate-y-4 -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* FEATURED RESIDENCES SCROLL */}
      <section className="py-32 bg-zinc-950 border-y border-white/5 overflow-hidden">
        <div className="max-w-screen-2xl mx-auto px-8 md:px-16 mb-20 flex justify-between items-end">
          <SectionTitle title="Жемчужины Коллекции" subtitle="Эксклюзив" />
          <button onClick={() => setRoute('residences')} className="hidden md:flex items-center gap-4 text-white/50 hover:text-gold-400 transition-colors uppercase tracking-widest text-xs pb-4">
            Все резиденции <ArrowRight size={16} />
          </button>
        </div>
        
        {/* Horizontal scroll container (simulated with standard flex for simplicity, but animated entry) */}
        <div className="flex gap-8 px-8 md:px-16 overflow-x-auto pb-16 no-scrollbar snap-x">
          {RESIDENCES.slice(0, 3).map((res, idx) => (
            <motion.div
              key={res.id}
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              className="min-w-[85vw] md:min-w-[600px] flex-shrink-0 snap-center group cursor-pointer"
              onClick={() => setRoute('residences')}
            >
              <div className="relative h-[500px] overflow-hidden mb-8">
                <img src={res.image} alt={res.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />
                <div className="absolute bottom-6 left-6 bg-black/60 backdrop-blur-md px-6 py-3 border border-white/10 uppercase tracking-widest text-xs text-white">
                  {res.price}
                </div>
              </div>
              <h3 className="text-3xl font-serif text-white mb-4 group-hover:text-gold-400 transition-colors duration-500">{res.title}</h3>
              <div className="flex gap-6 text-white/50 text-sm tracking-wide uppercase">
                <span>{res.area}</span>
                <span>•</span>
                <span>{res.beds} Спален</span>
                <span>•</span>
                <span>{res.baths} Ванных</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* AMENITIES HIGHLIGHT */}
      <section className="py-32 md:py-48 px-8 md:px-16 max-w-7xl mx-auto text-center">
        <SectionTitle title="Безупречный Сервис" subtitle="Стиль Жизни" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          {[
            { icon: Shield, title: 'Приватность', desc: 'Многоуровневая система безопасности и конфиденциальности.' },
            { icon: Star, title: 'Консьерж 24/7', desc: 'Удовлетворение любых запросов резидентов в любое время.' },
            { icon: Clock, title: 'Время', desc: 'Инфраструктура продумана так, чтобы вы не тратили ни секунды впустую.' }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.8 }}
              className="p-12 border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-colors group cursor-pointer"
            >
              <item.icon className="w-10 h-10 mx-auto text-gold-400 mb-8 transform group-hover:scale-110 transition-transform duration-500" />
              <h4 className="text-xl font-serif text-white mb-4">{item.title}</h4>
              <p className="text-white/50 text-sm font-light leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
        <div className="mt-20">
          <MagneticButton onClick={() => setRoute('amenities')}>
            Посмотреть все привилегии
          </MagneticButton>
        </div>
      </section>
    </motion.div>
  );
};

const ResidencesPage = ({ setRoute }: { setRoute: (r: string) => void }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 1 }}
      className="min-h-screen pt-40 px-8 md:px-16 max-w-7xl mx-auto"
    >
      <div className="text-center mb-24">
        <h4 className="uppercase tracking-[0.4em] text-xs text-gold-400 mb-6">Портфолио</h4>
        <h1 className="text-5xl md:text-7xl font-serif text-white font-light">Доступные <span className="italic text-gold-400">Резиденции</span></h1>
      </div>

      <div className="flex flex-col gap-32 pb-32">
        {RESIDENCES.map((res, idx) => (
          <motion.div 
            key={res.id} 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1 }}
            className={`flex flex-col ${idx % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-16 items-center`}
          >
            <div className="w-full md:w-3/5">
              <div className="relative h-[50vh] md:h-[70vh] w-full overflow-hidden group">
                <img src={res.image} alt={res.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500" />
              </div>
            </div>
            
            <div className="w-full md:w-2/5 flex flex-col">
              <div className="flex gap-4 items-center mb-6">
                <span className="w-8 h-[1px] bg-gold-400" />
                <span className="text-gold-400 tracking-widest text-xs uppercase">No. 0{res.id}</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-serif text-white mb-6 leading-tight">{res.title}</h2>
              <p className="text-white/60 font-light leading-relaxed mb-8 text-lg">{res.desc}</p>
              
              <div className="grid grid-cols-2 gap-6 mb-12 py-8 border-y border-white/10 text-white uppercase tracking-widest text-xs">
                <div>
                  <span className="text-white/40 block mb-2">Площадь</span>
                  {res.area}
                </div>
                <div>
                  <span className="text-white/40 block mb-2">Стоимость</span>
                  {res.price}
                </div>
                <div>
                  <span className="text-white/40 block mb-2">Спальни</span>
                  {res.beds} 
                </div>
                <div>
                  <span className="text-white/40 block mb-2">Ванные</span>
                  {res.baths} 
                </div>
              </div>

              <MagneticButton onClick={() => setRoute('contact')}>
                Запросить план
              </MagneticButton>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

const AmenitiesPage = ({ setRoute }: { setRoute: (r: string) => void }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="min-h-screen pt-40"
    >
      <div className="max-w-7xl mx-auto px-8 md:px-16 text-center mb-32">
        <h4 className="uppercase tracking-[0.4em] text-xs text-gold-400 mb-6">Инфраструктура</h4>
        <h1 className="text-5xl md:text-7xl font-serif text-white font-light">За пределами <span className="italic text-gold-400">ожиданий</span></h1>
        <p className="max-w-2xl mx-auto mt-8 text-white/50 text-lg font-light">Доступ к эксклюзивным зонам отдыха, приватным клубам и сервисам, доступным только узкому кругу резидентов AURA.</p>
      </div>

      {AMENITIES.map((amenity, idx) => (
        <div key={idx} className="relative h-screen min-h-[600px] w-full flex items-center justify-center overflow-hidden mb-2">
          {/* Animated Background */}
          <motion.div 
            initial={{ scale: 1.1 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 2 }}
            className="absolute inset-0"
          >
            <img src={amenity.image} alt={amenity.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/60" />
          </motion.div>
          
          <div className="relative z-10 max-w-4xl mx-auto px-8 text-center">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="text-4xl md:text-7xl font-serif text-white mb-8"
            >
              {amenity.title}
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-xl text-white/80 font-light mx-auto max-w-2xl"
            >
              {amenity.desc}
            </motion.p>
          </div>
        </div>
      ))}
    </motion.div>
  );
};

const ContactPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="min-h-screen pt-40 px-8 md:px-16 max-w-7xl mx-auto pb-32"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
        <div>
          <h4 className="uppercase tracking-[0.4em] text-xs text-gold-400 mb-6">Связь</h4>
          <h1 className="text-5xl md:text-7xl font-serif text-white font-light mb-10">Ваш личный <br/><span className="italic text-gold-400">Консьерж</span></h1>
          <p className="text-white/60 text-lg font-light mb-16 leading-relaxed">
            Пожалуйста, оставьте свои контактные данные, и персональный менеджер свяжется с вами для организации приватного просмотра или дистанционной презентации проекта.
          </p>
          
          <div className="space-y-8 text-white">
            <div className="flex items-center gap-6 pb-6 border-b border-white/10">
              <Phone className="text-gold-400 w-6 h-6" />
              <div>
                <span className="block text-xs uppercase tracking-widest text-white/40 mb-1">Прямая линия</span>
                <span className="text-xl">+372 800 123 4567</span>
              </div>
            </div>
            <div className="flex items-center gap-6 pb-6 border-b border-white/10">
              <Mail className="text-gold-400 w-6 h-6" />
              <div>
                <span className="block text-xs uppercase tracking-widest text-white/40 mb-1">Почта брокера</span>
                <span className="text-xl">exclusive@aura.com</span>
              </div>
            </div>
            <div className="flex items-center gap-6 pb-6 border-b border-white/10">
              <MapPin className="text-gold-400 w-6 h-6" />
              <div>
                <span className="block text-xs uppercase tracking-widest text-white/40 mb-1">Представительство</span>
                <span className="text-xl">123 Luxury Ave, Monaco, 98000</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-zinc-950 p-12 border border-white/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/10 rounded-full blur-[100px]"></div>
          <form className="space-y-8 relative z-10" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-white/50">Имя и Фамилия</label>
              <input type="text" className="w-full bg-transparent border-b border-white/20 pb-4 text-white focus:outline-none focus:border-gold-400 transition-colors font-light text-lg rounded-none" placeholder="Александр Романов" />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-white/50">Телефон</label>
              <input type="tel" className="w-full bg-transparent border-b border-white/20 pb-4 text-white focus:outline-none focus:border-gold-400 transition-colors font-light text-lg rounded-none" placeholder="+7 (999) 000-00-00" />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-white/50">Комментарий</label>
              <textarea rows={4} className="w-full bg-transparent border-b border-white/20 pb-4 text-white focus:outline-none focus:border-gold-400 transition-colors font-light text-lg resize-none rounded-none" placeholder="Укажите интересующую площадь или другие пожелания..."></textarea>
            </div>
            <button className="w-full bg-white text-black font-semibold uppercase tracking-widest py-5 hover:bg-gold-400 hover:text-white transition-colors duration-500 rounded-none text-sm border-none cursor-pointer">
              Отправить запрос
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  );
};

const VisionPage = ({ setRoute }: { setRoute: (r: string) => void }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="min-h-screen pt-40 pb-32"
    >
      <div className="max-w-4xl mx-auto px-8 md:px-16 text-center mb-32">
        <h4 className="uppercase tracking-[0.4em] text-xs text-gold-400 mb-6">Философия</h4>
        <h1 className="text-5xl md:text-7xl font-serif text-white font-light">Создание <span className="italic text-gold-400">Наследия</span></h1>
      </div>

      <div className="w-full h-[60vh] relative mb-32">
        <motion.div 
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          whileInView={{ clipPath: "inset(0 0% 0 0)" }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.77, 0, 0.175, 1] }}
          className="w-full h-full"
        >
          <img src="https://images.unsplash.com/photo-1628102491629-778571d893a3?auto=format&fit=crop&q=80" alt="Vision" className="w-full h-full object-cover" />
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="absolute -bottom-20 left-8 md:left-24 max-w-xl bg-zinc-950 p-12 border border-white/5 border-l-gold-400 border-l-4"
        >
          <p className="text-xl md:text-2xl font-serif text-white leading-relaxed">
            "AURA — это не просто здание. Это монумент статусу и триумфу человеческого гения. Место, где каждая линия имеет значение."
          </p>
          <div className="mt-8 uppercase tracking-widest text-gold-400 text-xs">Главный Архитектор</div>
        </motion.div>
      </div>
      
      <div className="max-w-7xl mx-auto px-8 md:px-16 mt-48 grid grid-cols-1 md:grid-cols-2 gap-24">
        <div>
           <SectionTitle title="Материалы Высшей Пробы" subtitle="Качество" />
           <p className="text-white/60 font-light leading-relaxed text-lg pb-8">
              Мы путешествовали по всему миру, чтобы отобрать редчайшие сорта мрамора в Италии, ценную древесину в Южной Америке и лучшие сплавы металлов в Германии. Каждый элемент отделки подвергается строжайшему контролю качества.
           </p>
           <p className="text-white/60 font-light leading-relaxed text-lg">
              Только так мы можем гарантировать, что созданные нами интерьеры пройдут проверку временем и останутся актуальными десятилетиями. Сдержанная роскошь в каждом миллиметре.
           </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <img src="https://images.unsplash.com/photo-1550505096-7bbdeac1156a?auto=format&fit=crop&q=80" alt="Material" className="w-full h-64 object-cover" />
          <img src="https://images.unsplash.com/photo-1600607687644-aac4c1566f55?auto=format&fit=crop&q=80" alt="Design" className="w-full h-64 object-cover rotate-180" />
          <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80" alt="Texture" className="w-full h-64 object-cover col-span-2" />
        </div>
      </div>
    </motion.div>
  );
};

// --- ГЛАВНЫЙ КОМПОНЕНТ APP ---

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  // Убираем скролл при загрузке, но оставляем навигацию плавной
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <HomePage setRoute={setCurrentPage} key="home" />;
      case 'residences': return <ResidencesPage setRoute={setCurrentPage} key="residences" />;
      case 'amenities': return <AmenitiesPage setRoute={setCurrentPage} key="amenities" />;
      case 'vision': return <VisionPage setRoute={setCurrentPage} key="vision" />;
      case 'contact': return <ContactPage key="contact" />;
      default: return <HomePage setRoute={setCurrentPage} key="home" />;
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-gold-500 selection:text-black">
      {/* Cinematic Grain Effect */}
      <div className="grain-overlay pointer-events-none" />

      {/* Navigation Menu */}
      <NavBar currentRoute={currentPage} setRoute={setCurrentPage} />

      {/* Pages Container with Page Transition Animation */}
      <main className="relative z-10 bg-black min-h-screen">
        <AnimatePresence mode="wait">
          {renderPage()}
        </AnimatePresence>
      </main>

      {/* Footer is global except on contact maybe, but let's keep it global */}
      {currentPage !== 'contact' && <Footer setRoute={setCurrentPage} />}
    </div>
  );
}
