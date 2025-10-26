import React, { useState, useEffect, useRef } from 'react';
import { NAV_LINKS, ACHIEVEMENTS, NEWS_ARTICLES, GALLERY_IMAGES, INSTAGRAM_FEED_DATA, COACHING_SERVICES, CONTACT_INFO, SOCIAL_LINKS } from './constants';
import type { GalleryImage } from './types';
import { Instagram, Youtube, Linkedin, Mail, Phone, MapPin, Play, Medal, Calendar, Heart, MessageCircle, CheckCircle, ArrowLeft } from 'lucide-react';
import { DayPicker } from 'react-day-picker';
import { format, addHours, startOfDay, isPast, isSunday, addMinutes } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';


// --- Helper & Utility Components ---

const GoldButton: React.FC<{ children: React.ReactNode; onClick?: () => void; href?: string; className?: string; type?: "button" | "submit" | "reset"; disabled?: boolean }> = ({ children, onClick, href, className, type = "button", disabled = false }) => {
  const baseClasses = "font-display uppercase tracking-wider text-base text-black bg-[var(--gold)] py-4 px-8 border-2 border-[var(--gold)] transition-all duration-300 ease-in-out hover:bg-black hover:text-[var(--gold)] focus:outline-none focus:ring-2 focus:ring-[var(--gold)] focus:ring-offset-2 focus:ring-offset-black w-full block text-center shadow-[0_0_15px_rgba(212,175,55,0.4)] hover:shadow-[0_0_25px_rgba(212,175,55,0.6)]";
  const disabledClasses = "disabled:bg-gray-700 disabled:text-gray-500 disabled:border-gray-700 disabled:cursor-not-allowed disabled:shadow-none";

  if (href) {
    return (
      <a href={href} className={`${baseClasses} ${className} ${disabled ? 'pointer-events-none' : ''}`} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <button onClick={onClick} className={`${baseClasses} ${className} ${disabledClasses}`} type={type} disabled={disabled}>
      {children}
    </button>
  );
};

const OutlineButton: React.FC<{ children: React.ReactNode; onClick?: () => void; href?: string; className?: string }> = ({ children, onClick, href, className }) => {
    const baseClasses = "font-display uppercase tracking-wider text-base text-white bg-transparent py-4 px-8 border-2 border-[var(--gold)] transition-all duration-300 ease-in-out hover:bg-[var(--gold)] hover:text-black focus:outline-none focus:ring-2 focus:ring-[var(--gold)] focus:ring-offset-2 focus:ring-offset-black w-full block text-center";
     if (href) {
        return (
          <a href={href} className={`${baseClasses} ${className}`}>
            {children}
          </a>
        );
      }
      return (
        <button onClick={onClick} className={`${baseClasses} ${className}`}>
          {children}
        </button>
      );
};


const Section: React.FC<{ id: string; children: React.ReactNode; className?: string }> = ({ id, children, className = '' }) => {
  return (
    <section id={id} className={`py-20 px-4 container mx-auto overflow-x-hidden ${className}`}>
      {children}
    </section>
  );
};

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wider text-center text-white mb-12 relative">
    {children}
    <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-20 h-1 bg-[var(--gold)]"></span>
  </h2>
);

const useInView = <T extends HTMLElement,>(options?: IntersectionObserverInit) => {
    const ref = useRef<T>(null);
    const [isInView, setIsInView] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsInView(true);
            }
        }, { threshold: 0.1, ...options });

        const currentRef = ref.current;
        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };
    }, [ref, options]);

    return [ref, isInView];
};


const AnimatedCounter: React.FC<{ target: number, duration?: number }> = ({ target, duration = 2000 }) => {
    const [count, setCount] = useState(0);
    const [ref, isInView] = useInView<HTMLSpanElement>();

    useEffect(() => {
        if (!isInView) return;

        let start = 0;
        const end = target;
        if (start === end) return;

        const incrementTime = (duration / end);
        const timer = setInterval(() => {
            start += 1;
            setCount(start);
            if (start === end) clearInterval(timer);
        }, incrementTime);

        return () => clearInterval(timer);
    }, [target, duration, isInView]);

    return <span ref={ref}>{count}</span>;
};


// --- Page Section Components ---

const Header: React.FC<{ activeSection: string }> = ({ activeSection }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-md">
            <div className="container mx-auto px-4 flex justify-end items-center h-20">
                <button onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu" className={`menu-button ${isOpen ? 'open' : ''}`}>
                    <span className="bar bar1"></span>
                    <span className="bar bar2"></span>
                    <span className="bar bar3"></span>
                </button>
            </div>
            {/* Mobile Menu */}
            <AnimatePresence>
            {isOpen && (
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="fixed top-0 left-0 h-screen w-full bg-black/90 backdrop-blur-lg z-40"
                >
                    <nav className="flex flex-col items-center justify-center h-full space-y-8">
                        {NAV_LINKS.map((link, i) => (
                           <motion.a
                                key={link.name} 
                                href={link.href} 
                                onClick={() => setIsOpen(false)}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className={`font-display text-4xl uppercase tracking-widest transition-colors duration-300 ${activeSection === link.href.substring(1) ? 'text-[var(--gold)]' : 'text-white hover:text-[var(--gold)]'}`}
                            >
                                {link.name}
                            </motion.a>
                        ))}
                    </nav>
                </motion.div>
            )}
            </AnimatePresence>
        </header>
    );
};

const HomeSection = () => {
    const [offsetY, setOffsetY] = useState(0);
    const handleScroll = () => setOffsetY(window.pageYOffset);

    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const [ref, inView] = useInView<HTMLDivElement>();

    return(
        <section id="home" className="h-screen min-h-[700px] flex flex-col justify-center text-center text-white relative overflow-hidden">
            <div 
                className="absolute inset-0 bg-cover bg-center bg-no-repeat" 
                style={{
                    backgroundImage: "url('/images/hero_image.jpg')",
                    transform: `translateY(${offsetY * 0.4}px)`
                }}
            ></div>
            <div className="absolute inset-0 bg-black bg-opacity-60"></div>
            <div ref={ref} className={`relative z-10 p-4 transition-opacity duration-1000 ease-in flex-grow flex flex-col justify-center ${inView ? 'opacity-100' : 'opacity-0'}`}>
                <h1 className="font-display text-6xl sm:text-7xl uppercase tracking-wider">Pratibha Thapliyal</h1>
                <p className="font-heading text-xl sm:text-2xl text-[var(--gold)] mt-4 mb-8 tracking-widest">
                    Professional Bodybuilder | Fitness Coach
                </p>
                <div className="flex flex-col gap-4 justify-center max-w-sm mx-auto">
                   <OutlineButton href="#about">View Journey</OutlineButton>
                   <GoldButton href="#coaching">Book Coaching</GoldButton>
                </div>
            </div>
             <div className="relative z-10 bottom-0 left-0 right-0 bg-black/60 p-6">
                <div className="container mx-auto flex flex-col gap-4 text-center">
                    <div className="font-heading text-lg">
                        <span className="text-[var(--gold)] text-3xl font-bold"><AnimatedCounter target={3} /></span>
                        <p>Medals Won (2023)</p>
                    </div>
                    <div className="font-heading text-lg">
                        <span className="text-[var(--gold)] text-3xl font-bold"><AnimatedCounter target={6} />+</span>
                        <p>Years Training</p>
                    </div>
                    <div className="font-heading text-lg">
                        <span className="text-[var(--gold)] text-3xl font-bold"><AnimatedCounter target={10} />+</span>
                        <p>Competitions</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

const AboutSection = () => {
    const [ref, inView] = useInView<HTMLDivElement>();
    return (
        <Section id="about" className="bg-[var(--charcoal)]">
            <SectionTitle>My Journey</SectionTitle>
             <div ref={ref} className={`flex flex-col gap-8 items-center transition-all duration-1000 ease-in ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                 <div className="w-full max-w-sm">
                     <img src="/images/my-journey image.jpg" alt="Pratibha Thapliyal portrait" className="w-full h-auto object-cover rounded-lg shadow-2xl shadow-black" />
                 </div>
                 <div className="space-y-6 text-center">
                    <p className="font-body text-lg text-gray-300 leading-relaxed">
                        From Pauri Garhwal, Uttarakhand, Pratibha Thapliyal's story is one of incredible transformation. A former volleyball captain and cricket player, she faced a severe thyroid disorder that changed her life. Determined to reclaim her health, she embarked on a fitness journey with her husband Bhupesh as her guide. She not only overcame her illness, losing 30kg, but discovered a passion for bodybuilding.
                    </p>
                    <p className="font-body text-lg text-gray-300 leading-relaxed">
                       Today, she is a national champion, a mother of two, and the first Indian woman to win a medal at the World Bodybuilding & Physique Sports Championship. Her journey proves that strength isn't just physical—it's forged in resilience.
                    </p>
                    <blockquote className="font-quote text-2xl italic text-[var(--gold)] border-l-4 border-[var(--gold)] pl-6 py-2 text-left mx-auto max-w-md">
                        “Power doesn’t come from winning—it comes from the struggle.”
                    </blockquote>
                 </div>
             </div>
        </Section>
    );
}

const AchievementItem: React.FC<{ item: typeof ACHIEVEMENTS[0]; index: number }> = ({ item, index }) => {
    const [ref, inView] = useInView<HTMLDivElement>();
    const isLeft = index % 2 === 0;
    return (
        <div ref={ref} className="relative pl-12 mb-12">
            <div className={`absolute top-1 left-0 w-8 h-8 bg-black border-4 border-[var(--gold)] rounded-full flex items-center justify-center z-10`}>
                <Medal className="w-4 h-4 text-[var(--gold)]" />
            </div>
            <div className={`transition-all duration-700 ease-out ${inView ? 'opacity-100 translate-x-0' : `opacity-0 ${isLeft ? '-translate-x-10' : 'translate-x-10'}`}`}>
                <div className="bg-[var(--charcoal)] p-6 rounded-lg shadow-lg shadow-black/50 border-l-4 border-[var(--gold)]">
                    <p className="text-[var(--gold)] font-bold text-xl">{item.year}</p>
                    <h3 className="text-white font-heading text-2xl mt-2">{item.event}</h3>
                    <p className="text-gray-400 mt-1">{item.result}</p>
                </div>
            </div>
        </div>
    );
};

const AchievementsSection = () => {
    return(
        <Section id="achievements">
            <SectionTitle>Career Milestones</SectionTitle>
            <div className="relative">
                <div className="absolute left-[14px] top-0 bottom-0 w-1 bg-[var(--gold)] opacity-30"></div>
                <div className="relative">
                    {ACHIEVEMENTS.map((item, index) => (
                        <AchievementItem key={index} item={item} index={index} />
                    ))}
                </div>
            </div>
        </Section>
    )
}

const CoachingServiceCard: React.FC<{ service: typeof COACHING_SERVICES[0]; index: number }> = ({ service, index }) => {
    const [ref, inView] = useInView<HTMLDivElement>();
    return (
        <div ref={ref} className={`bg-black p-8 rounded-lg text-center border-t-4 border-transparent hover:border-[var(--gold)] transition-all duration-500 ease-in-out transform hover:-translate-y-2 group ${inView ? 'opacity-100' : 'opacity-0'}`} style={{transitionDelay: `${index * 150}ms`}}>
            <div className="mb-6">{service.icon}</div>
            <h3 className="font-heading text-2xl text-white mb-4">{service.title}</h3>
            <p className="font-body text-gray-400 mb-8 leading-relaxed">{service.description}</p>
            <GoldButton href="#contact" className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Enquire Now
            </GoldButton>
        </div>
    );
};

const CoachingSection = () => {
    type BookingStep = 'date' | 'time' | 'confirm';
    const [step, setStep] = useState<BookingStep>('date');
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);

    const availableTimes: string[] = [];
    for (let i = 11; i <= 20; i++) { // 11 AM to 8 PM
        availableTimes.push(`${i}:00`);
    }

    const handleDateSelect = (date: Date | undefined) => {
        if (!date) return;
        setSelectedDate(date);
        setSelectedTime(null);
        setStep('time');
    };

    const handleTimeSelect = (time: string) => {
        setSelectedTime(time);
        setStep('confirm');
    };
    
    const resetBooking = () => {
        setStep('date');
        setSelectedDate(undefined);
        setSelectedTime(null);
    };


    const getGoogleCalendarLink = () => {
        if (!selectedDate || !selectedTime) return '#';
        
        const [hour] = selectedTime.split(':');
        const startDate = addHours(startOfDay(selectedDate), parseInt(hour, 10));
        const endDate = addMinutes(startDate, 30);
        
        const formattedStartTime = format(startDate, "yyyyMMdd'T'HHmmss");
        const formattedEndTime = format(endDate, "yyyyMMdd'T'HHmmss");

        const title = encodeURIComponent("30-Min Consultation with Pratibha Thapliyal");
        const details = encodeURIComponent("Discussing personal fitness goals and coaching plans. This event will include a Google Meet link for the call.");
        const email = encodeURIComponent(CONTACT_INFO.email);
        
        return `https://www.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${formattedStartTime}/${formattedEndTime}&details=${details}&location=Google%20Meet&add=${email}&ctz=UTC`;
    };

    const motionProps = {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -30 },
        transition: { duration: 0.4, ease: "easeInOut" }
    };

    return(
        <Section id="coaching" className="bg-[var(--charcoal)]">
            <SectionTitle>Train with a Champion</SectionTitle>
            <div className="flex flex-col gap-8">
                {COACHING_SERVICES.map((service, index) => (
                    <CoachingServiceCard key={index} service={service} index={index} />
                ))}
            </div>
            <div className="text-center mt-16 border-t-2 border-[var(--gold)]/20 pt-12">
                <h3 className="font-heading text-3xl text-white mb-4">Book Your Free Consultation</h3>
                <p className="text-gray-400 max-w-2xl mx-auto mb-8">
                    Take the first step. Select an available date and time to discuss your goals with me.
                </p>
                <div className="max-w-lg mx-auto bg-black/50 backdrop-blur-sm p-6 sm:p-8 rounded-lg min-h-[400px]">
                    <AnimatePresence mode="wait">
                        {step === 'date' && (
                            <motion.div key="date" {...motionProps}>
                                <h4 className="font-heading text-xl text-[var(--gold)] mb-4">1. Select a Date</h4>
                                <DayPicker
                                    mode="single"
                                    selected={selectedDate}
                                    onSelect={handleDateSelect}
                                    disabled={[isPast, isSunday]}
                                    fromMonth={new Date()}
                                />
                            </motion.div>
                        )}
                        {step === 'time' && selectedDate && (
                             <motion.div key="time" {...motionProps}>
                                <h4 className="font-heading text-xl text-[var(--gold)] mb-4">2. Select a Time for {format(selectedDate, 'PPP')}</h4>
                                <div className="grid grid-cols-3 gap-3 my-6">
                                    {availableTimes.map(time => (
                                        <motion.button 
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            key={time}
                                            onClick={() => handleTimeSelect(time)}
                                            className={`px-4 py-3 text-sm rounded-full border-2 transition-all duration-200 font-bold bg-transparent border-gray-600 text-white hover:border-[var(--gold)]`}
                                        >
                                            {time}
                                        </motion.button>
                                    ))}
                                </div>
                                 <button onClick={() => setStep('date')} className="flex items-center gap-2 text-sm text-gray-400 hover:text-[var(--gold)] transition-colors mx-auto">
                                    <ArrowLeft size={16}/> Change Date
                                </button>
                            </motion.div>
                        )}
                        {step === 'confirm' && selectedDate && selectedTime && (
                            <motion.div key="confirm" {...motionProps} className="flex flex-col items-center justify-center h-full">
                                <h4 className="font-heading text-xl text-[var(--gold)] mb-4">3. Confirm Your Appointment</h4>
                                <div className="bg-black p-6 rounded-md mb-6 text-center w-full">
                                    <p className="text-lg text-gray-300">
                                       You've selected:
                                    </p>
                                    <p className="text-2xl text-white font-bold block mt-2">
                                        {format(selectedDate, 'EEEE, MMM d')}
                                    </p>
                                     <p className="text-2xl text-white font-bold block">
                                        at <span className="text-[var(--gold)]">{selectedTime}</span>
                                    </p>
                                </div>
                                <div className="w-full space-y-3">
                                    <GoldButton href={getGoogleCalendarLink()} className="inline-flex items-center gap-2 w-full justify-center">
                                        <Calendar size={20} />
                                        Confirm & Book
                                    </GoldButton>
                                    <button onClick={resetBooking} className="text-sm text-gray-400 hover:text-[var(--gold)] transition-colors">
                                        Start Over
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </Section>
    );
};

const GalleryItem: React.FC<{ image: GalleryImage; index: number; onClick: () => void }> = ({ image, index, onClick }) => {
    const [ref, inView] = useInView<HTMLDivElement>();
    return (
        <div ref={ref} className={`mb-4 break-inside-avoid cursor-pointer group relative overflow-hidden rounded-lg transition-opacity duration-500 ${inView ? 'opacity-100' : 'opacity-0'}`} style={{transitionDelay: `${index * 50}ms`}} onClick={onClick}>
            <img src={image.src} alt={image.alt} className="w-full h-auto object-cover transform transition-transform duration-500 group-hover:scale-110" />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-500 flex items-center justify-center p-2">
                <p className="text-white font-heading text-sm text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">{image.alt}</p>
            </div>
        </div>
    );
};

const GallerySection = () => {
    const [filter, setFilter] = useState<'All' | 'Training' | 'Competitions' | 'Lifestyle'>('All');
    const [selectedImg, setSelectedImg] = useState<GalleryImage | null>(null);

    const filteredImages = filter === 'All' ? GALLERY_IMAGES : GALLERY_IMAGES.filter(img => img.category === filter);

    return(
        <Section id="gallery">
            <SectionTitle>Gallery</SectionTitle>
            <div className="flex justify-center flex-wrap gap-2 mb-8">
                {(['All', 'Training', 'Competitions', 'Lifestyle'] as const).map(cat => (
                    <button 
                        key={cat} 
                        onClick={() => setFilter(cat)}
                        className={`font-display uppercase tracking-wider px-4 py-2 text-xs rounded-full transition-colors duration-300 ${filter === cat ? 'bg-[var(--gold)] text-black' : 'bg-[var(--charcoal)] text-white hover:bg-[#2a2a2a]'}`}
                    >
                        {cat}
                    </button>
                ))}
            </div>
            <div className="columns-2 gap-4">
                {filteredImages.map((image, index) => (
                   <GalleryItem key={image.id} image={image} index={index} onClick={() => setSelectedImg(image)} />
                ))}
            </div>
            {selectedImg && (
                <div className="fixed inset-0 bg-black bg-opacity-95 z-50 flex items-center justify-center p-4" onClick={() => setSelectedImg(null)}>
                    <img src={selectedImg.src} alt={selectedImg.alt} className="max-w-full max-h-full object-contain rounded-lg" />
                    <button className="absolute top-6 right-6 text-white hover:text-[var(--gold)] transition-colors" onClick={() => setSelectedImg(null)}>
                       <div className="w-8 h-8 flex items-center justify-center bg-black/50 rounded-full"><span className="font-bold text-xl">X</span></div>
                    </button>
                </div>
            )}
        </Section>
    );
};

const InstagramPost: React.FC<{ post: typeof INSTAGRAM_FEED_DATA[0]; index: number }> = ({ post, index }) => {
    const [ref, inView] = useInView<HTMLDivElement>();
    return (
        <a
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            ref={ref}
            className={`relative group overflow-hidden aspect-square rounded-lg transition-all duration-500 ease-in-out block ${inView ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
            style={{transitionDelay: `${index * 100}ms`}}
        >
            <img src={post.src} alt={post.alt} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3">
                <p className="text-white text-xs font-body mb-2 line-clamp-2">{post.caption}</p>
                <div className="flex gap-4 text-xs font-bold">
                    <div className="flex items-center gap-1"><Heart size={14} /> {post.likes}</div>
                    <div className="flex items-center gap-1"><MessageCircle size={14} /> {post.comments}</div>
                </div>
            </div>
            {post.type === 'reel' && <Play className="w-8 h-8 text-white absolute top-2 right-2 drop-shadow-lg" />}
        </a>
    );
};


const InstagramLiveFeedSection: React.FC = () => {
  return (
    <Section id="live-feed" className="bg-[var(--charcoal)]">
      <SectionTitle>Live from Instagram</SectionTitle>
      <p className="text-center text-gray-400 -mt-8 mb-8">
        Catch the latest updates and reels from Pratibha’s journey.
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-4">
        {INSTAGRAM_FEED_DATA.map((post, index) => (
          <InstagramPost key={post.id} post={post} index={index} />
        ))}
      </div>
      <div className="text-center mt-12">
        <GoldButton href={SOCIAL_LINKS.instagram} className="inline-flex items-center gap-2 max-w-sm mx-auto">
            <Instagram size={20} />
            Follow @pratibha_ibbfpro_official
        </GoldButton>
      </div>
    </Section>
  );
};

const MediaArticle: React.FC<{ article: typeof NEWS_ARTICLES[0]; index: number }> = ({ article, index }) => {
    const [ref, inView] = useInView<HTMLDivElement>();
    return (
        <a href={article.url} target="_blank" rel="noopener noreferrer" ref={ref} className={`block bg-[var(--charcoal)] p-6 rounded-lg transition-all duration-500 ease-in-out transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-[var(--gold)]/20 ${inView ? 'opacity-100' : 'opacity-0'}`} style={{transitionDelay: `${index * 100}ms`}}>
            <p className="font-bold text-lg text-[var(--gold)] mb-2">{article.publication}</p>
            <h3 className="font-heading text-xl text-white leading-snug">{article.headline}</h3>
        </a>
    );
};

const MediaSection = () => {
    return (
        <Section id="media">
            <SectionTitle>In The Press</SectionTitle>
            <div className="flex flex-col gap-8">
                {NEWS_ARTICLES.map((article, index) => (
                    <MediaArticle key={index} article={article} index={index} />
                ))}
            </div>
        </Section>
    );
};


const ContactSection = () => {
    const [ref, inView] = useInView<HTMLDivElement>();
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('submitting');
        // Simulate API call
        setTimeout(() => {
            setStatus('success');
            console.log('Form submitted:', formData);
        }, 1500);
    };

    const inputClasses = "w-full bg-transparent border-2 border-gray-700 rounded-md focus:border-[var(--gold)] focus:ring-0 text-white p-3 outline-none transition-colors duration-300 text-lg placeholder-gray-500";

    return (
        <Section id="contact" className="bg-cover bg-center relative" style={{backgroundImage: "url('/images/gallery_6.jpg')"}}>
             <div className="absolute inset-0 bg-black bg-opacity-70"></div>
             <div ref={ref} className={`relative z-10 transition-opacity duration-1000 ${inView ? 'opacity-100' : 'opacity-0'}`}>
                <SectionTitle>Let's Connect</SectionTitle>
                <div className="max-w-lg mx-auto bg-black/70 backdrop-blur-sm p-8 rounded-lg">
                    <AnimatePresence mode="wait">
                        {status === 'success' ? (
                            <motion.div
                                key="success"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="text-center py-10"
                            >
                                <CheckCircle className="w-16 h-16 text-[var(--gold)] mx-auto mb-4" />
                                <h3 className="font-display text-3xl text-white">Thank You!</h3>
                                <p className="text-gray-300 mt-2">Your message has been sent successfully. I'll be in touch soon.</p>
                            </motion.div>
                        ) : (
                            <motion.div key="form" exit={{ opacity: 0, y: -20 }}>
                                <div className="mb-8">
                                     <h3 className="font-display text-3xl text-white mb-6 text-center">Get In Touch</h3>
                                     <div className="space-y-4 text-base">
                                        <a href={`mailto:${CONTACT_INFO.email}`} className="flex items-center justify-center gap-4 text-gray-200 hover:text-[var(--gold)] transition-colors"><Mail /> {CONTACT_INFO.email}</a>
                                        <a href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`} className="flex items-center justify-center gap-4 text-gray-200 hover:text-[var(--gold)] transition-colors"><Phone /> {CONTACT_INFO.phone}</a>
                                     </div>
                                </div>
                                <form onSubmit={handleSubmit}>
                                    <div className="grid grid-cols-1 gap-6">
                                        <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleInputChange} className={inputClasses} required />
                                        <input type="email" name="email" placeholder="Your Email" value={formData.email} onChange={handleInputChange} className={inputClasses} required />
                                        <textarea name="message" placeholder="Your Message" rows={4} value={formData.message} onChange={handleInputChange} className={`${inputClasses} resize-none`} required></textarea>
                                        <GoldButton type="submit" disabled={status === 'submitting'}>
                                            {status === 'submitting' ? 'Sending...' : 'Send Message'}
                                        </GoldButton>
                                    </div>
                                </form>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </Section>
    );
};

const Footer: React.FC = () => {
    return (
        <footer className="bg-[var(--charcoal)] text-center py-10 px-4">
            <div className="container mx-auto">
                <div className="flex justify-center gap-6 mb-6">
                    <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[var(--gold)] transition-colors"><Instagram size={28} /></a>
                    <a href={SOCIAL_LINKS.youtube} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[var(--gold)] transition-colors"><Youtube size={28} /></a>
                    <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[var(--gold)] transition-colors"><Linkedin size={28} /></a>
                </div>
                <p className="text-gray-500 text-sm">© {new Date().getFullYear()} Pratibha Thapliyal | Designed with Strength and Passion.</p>
            </div>
        </footer>
    );
};


export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.3 // Lower threshold for mobile to trigger earlier
    };

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setActiveSection(entry.target.id);
            }
        });
    }, observerOptions);

    const sections = document.querySelectorAll('section');
    sections.forEach(section => observer.observe(section));

    return () => {
        sections.forEach(section => observer.unobserve(section));
    };
  }, []);

  return (
    <div className="bg-black">
        <Header activeSection={activeSection} />
        <main>
            <HomeSection />
            <AboutSection />
            <AchievementsSection />
            <CoachingSection />
            <GallerySection />
            <InstagramLiveFeedSection />
            <MediaSection />
            <ContactSection />
        </main>
        <Footer />
    </div>
  );
}
