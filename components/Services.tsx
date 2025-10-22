import React, { useState, useCallback, useEffect, useMemo } from 'react';
import { ArrowLeftCircleIcon, ArrowRightCircleIcon } from './Icons';

const servicesData = [
    {
        title: "Corporate Law",
        description: "Navigate complex corporate transactions and governance with expert legal guidance.",
        img: "https://framerusercontent.com/images/0YczDvjwpwN80wyyW0HHaSg0VA.jpg"
    },
    {
        title: "Litigation & Dispute Resolution",
        description: "Gain a clear roadmap for resolving legal disputes, from negotiation to courtroom representation.",
        img: "https://framerusercontent.com/images/F8bRxnZXtathTlYe6oa9P55kjsY.jpg"
    },
    {
        title: "Real Estate Law",
        description: "Streamline property transactions and resolve disputes to protect your investments.",
        img: "https://framerusercontent.com/images/WWbcr9xA8ezJ0nrGh99vBWXbBs.jpg"
    },
    {
        title: "Intellectual Property",
        description: "Protect your valuable ideas, patents, and trademarks with robust legal strategies.",
        img: "https://framerusercontent.com/images/iL1g2JceXoecOESZCnxxGh4SA.jpg"
    }
];

const TRANSITION_DURATION = 500; // ms

const ServiceCard: React.FC<{ service: typeof servicesData[0], isActive: boolean }> = ({ service, isActive }) => {
    return (
        <div className={`relative w-full h-80 rounded-3xl overflow-hidden transition-all duration-500 ${isActive ? 'shadow-2xl' : 'shadow-lg'}`}>
            <img src={service.img} alt={service.title} className="w-full h-full object-cover"/>
            <div className={`absolute inset-0 bg-black transition-opacity duration-500 ${isActive ? 'bg-opacity-40' : 'bg-opacity-60'}`}></div>
            <div className="absolute bottom-0 left-0 p-6 text-white">
                <h3 className="text-2xl font-bold">{service.title}</h3>
                <p className={`transition-all duration-500 overflow-hidden ${isActive ? 'max-h-20 mt-2 opacity-100' : 'max-h-0 opacity-0'}`}>{service.description}</p>
            </div>
        </div>
    );
};

const Services: React.FC = () => {
    const items = servicesData;
    const numClones = 2;

    const [currentIndex, setCurrentIndex] = useState(numClones);
    const [transitionEnabled, setTransitionEnabled] = useState(true);

    const loopedItems = useMemo(() => {
        if (items.length === 0) return [];
        const startClones = items.slice(-numClones);
        const endClones = items.slice(0, numClones);
        return [...startClones, ...items, ...endClones];
    }, [items]);

    const prevSlide = useCallback(() => {
        setCurrentIndex(prev => prev - 1);
    }, []);

    const nextSlide = useCallback(() => {
        setCurrentIndex(prev => prev + 1);
    }, []);

    useEffect(() => {
        if (currentIndex < numClones || currentIndex >= items.length + numClones) {
            const timer = setTimeout(() => {
                setTransitionEnabled(false);
                setCurrentIndex(prevIndex => {
                    if (prevIndex < numClones) {
                        return prevIndex + items.length;
                    }
                    if (prevIndex >= items.length + numClones) {
                        return prevIndex - items.length;
                    }
                    return prevIndex;
                });
            }, TRANSITION_DURATION);
            return () => clearTimeout(timer);
        }
    }, [currentIndex, items.length]);

    useEffect(() => {
        if (!transitionEnabled) {
            // Use requestAnimationFrame to re-enable transitions.
            // This syncs with the browser's repaint cycle, ensuring the jump
            // is rendered before transitions are back on, preventing the "blink".
            requestAnimationFrame(() => {
                setTransitionEnabled(true);
            });
        }
    }, [transitionEnabled]);
    
    return (
        <section className="py-20 text-center overflow-hidden">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-blue-light text-brand-blue rounded-full text-sm font-medium mb-4">
                <span className="w-2 h-2 bg-brand-blue rounded-full"></span>
                Services
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold max-w-3xl mx-auto leading-tight">
                Reliable expertise for your most critical legal needs
            </h2>
            <div className="mt-16 relative h-96 flex items-center justify-center" style={{ perspective: '1200px' }}>
                <div className="absolute w-full h-full flex items-center justify-center">
                    {loopedItems.map((service, index) => {
                        const offset = index - currentIndex;
                        const isVisible = Math.abs(offset) <= 1;

                        const scale = offset === 0 ? 1 : 0.85;
                        const opacity = isVisible ? 1 : 0;
                        const zIndex = loopedItems.length - Math.abs(offset);
                        const translateXValue = offset * 60;
                        const rotateYValue = offset === 0 ? 0 : (offset > 0 ? -35 : 35);
                        
                        return (
                             <div 
                                key={index} 
                                className="absolute w-10/12 md:w-1/2 lg:w-[45%]"
                                style={{ 
                                    transform: `translateX(${translateXValue}%) rotateY(${rotateYValue}deg) scale(${scale})`, 
                                    opacity: opacity,
                                    zIndex: zIndex,
                                    visibility: Math.abs(offset) > 1 ? 'hidden' : 'visible',
                                    transition: transitionEnabled 
                                        ? `transform ${TRANSITION_DURATION}ms ease-out, opacity ${TRANSITION_DURATION}ms ease-out`
                                        : 'none',
                                    willChange: 'transform, opacity', // Hint for browser optimization
                                }}
                                aria-hidden={!isVisible}
                            >
                                <ServiceCard service={service} isActive={offset === 0} />
                            </div>
                        )
                    })}
                </div>

                <button onClick={prevSlide} className="absolute left-0 sm:left-10 z-30 text-brand-blue hover:opacity-80 transition-opacity">
                    <ArrowLeftCircleIcon />
                </button>
                <button onClick={nextSlide} className="absolute right-0 sm:right-10 z-30 text-brand-blue hover:opacity-80 transition-opacity">
                    <ArrowRightCircleIcon />
                </button>
            </div>
        </section>
    );
};

export default Services;