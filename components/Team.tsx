import React, { useState, useCallback, useEffect, useMemo } from 'react';
import { TeamArrowLeftIcon, TeamArrowRightIcon } from './Icons';

const teamMembers = [
    { name: "Sarah Mitchell", role: "Managing Partner", img: "https://framerusercontent.com/images/PlN76M8KK3J8Iwj1r4XNicuoSeE.jpg" },
    { name: "James Carter", role: "Senior Attorney", img: "https://framerusercontent.com/images/epMeSwPDTkJjWDiv4bvNJfg.png" },
    { name: "Emily Ross", role: "Litigation Specialist", img: "https://framerusercontent.com/images/uss27WaFuXcw0eX1JpnuzZs.png" },
    { name: "Daniel Lee", role: "Corporate Counsel", img: "https://framerusercontent.com/images/PlN76M8KK3J8Iwj1r4XNicuoSeE.jpg" },
    { name: "Olivia Chen", role: "Paralegal", img: "https://framerusercontent.com/images/epMeSwPDTkJjWDiv4bvNJfg.png" },
    { name: "David Chen", role: "Associate Attorney", img: "https://framerusercontent.com/images/uss27WaFuXcw0eX1JpnuzZs.png" },
];

const TRANSITION_DURATION = 500; // ms

const TeamMemberCard: React.FC<{ member: typeof teamMembers[0] }> = ({ member }) => (
    <div className="relative w-full rounded-3xl overflow-hidden aspect-[4/5] group">
        <img src={member.img} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent"></div>
        <div className="absolute bottom-0 left-0 p-6 text-white">
            <p className="font-bold text-lg drop-shadow-md">{member.name}</p>
            <p className="text-sm opacity-90 drop-shadow-md">{member.role}</p>
        </div>
    </div>
);

const Team: React.FC = () => {
    const items = teamMembers;
    const visibleItemsOnDesktop = 4;
    const numClones = visibleItemsOnDesktop;
    
    const [currentIndex, setCurrentIndex] = useState(numClones);
    const [transitionEnabled, setTransitionEnabled] = useState(true);

    const loopedItems = useMemo(() => {
        if (items.length <= numClones) return items;
        const startClones = items.slice(-numClones);
        const endClones = items.slice(0, numClones);
        return [...startClones, ...items, ...endClones];
    }, [items]);

    const prev = useCallback(() => {
        setCurrentIndex(c => c - 1);
    }, []);

    const next = useCallback(() => {
        setCurrentIndex(c => c + 1);
    }, []);

    useEffect(() => {
        if (currentIndex < numClones || currentIndex >= items.length + numClones) {
            const timer = setTimeout(() => {
                setTransitionEnabled(false);
                setCurrentIndex(prevIndex => {
                    if (prevIndex < numClones) return prevIndex + items.length;
                    if (prevIndex >= items.length + numClones) return prevIndex - items.length;
                    return prevIndex;
                });
            }, TRANSITION_DURATION);
            return () => clearTimeout(timer);
        }
    }, [currentIndex, items.length]);
    
    useEffect(() => {
        if (!transitionEnabled) {
            requestAnimationFrame(() => {
                setTransitionEnabled(true);
            });
        }
    }, [transitionEnabled]);

    const canSlide = items.length > visibleItemsOnDesktop;

    return (
        <section className="pt-20 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-blue-light text-brand-blue rounded-full text-sm font-medium mb-4">
                <span className="w-2 h-2 bg-brand-blue rounded-full"></span>
                Our team
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold max-w-3xl mx-auto leading-tight">
                Meet the experts behind your legal success
            </h2>

            <div className="mt-16 relative">
                 <div className="overflow-hidden">
                    <div 
                        className="flex"
                        style={{ 
                            transform: `translateX(-${currentIndex * (100 / visibleItemsOnDesktop)}%)`,
                            transition: transitionEnabled ? `transform ${TRANSITION_DURATION}ms ease-in-out` : 'none',
                        }}
                    >
                        {(canSlide ? loopedItems : items).map((member, index) => (
                            <div key={index} className="flex-shrink-0 w-full sm:w-1/2 md:w-1/3 lg:w-1/4 px-3">
                                <TeamMemberCard member={member} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
             <div className="flex justify-center gap-4 mt-8 pb-8">
                <button onClick={prev} disabled={!canSlide} className="disabled:opacity-30 transition-all hover:opacity-80 active:scale-95 text-brand-blue">
                    <TeamArrowLeftIcon />
                </button>
                <button onClick={next} disabled={!canSlide} className="disabled:opacity-30 transition-all hover:opacity-80 active:scale-95 text-brand-blue">
                    <TeamArrowRightIcon />
                </button>
            </div>
        </section>
    );
};

export default Team;