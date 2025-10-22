import React from 'react';
import { ArrowRightIcon } from './Icons';

const Hero: React.FC = () => {
    return (
        <section className="bg-brand-blue text-white rounded-4xl p-8 sm:p-12 md:p-16 my-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="flex flex-col gap-6">
                    <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
                        Expert legal counsel that drives real results
                    </h1>
                    <p className="text-lg opacity-80">
                        Elevate your case with expert insights, tailored strategies, and unwavering legal support.
                    </p>
                    <div className="flex flex-wrap gap-4 mt-4">
                        <button className="flex items-center gap-2 px-6 py-3 bg-white text-brand-dark rounded-full font-medium hover:bg-gray-200 transition-colors">
                            <span>Get in touch</span>
                            <ArrowRightIcon className="text-brand-dark" />
                        </button>
                        <button className="flex items-center gap-2 px-6 py-3 border border-white/50 rounded-full font-medium hover:bg-white/10 transition-colors">
                            <span>What we do</span>
                            <ArrowRightIcon />
                        </button>
                    </div>
                </div>
                <div className="h-full w-full">
                    <img src="https://images.unsplash.com/photo-1624797432677-6f803a98acb3?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=danny-ocean-ehUYU820lcA-unsplash.jpg&w=1920" alt="Lawyer in a suit" className="rounded-3xl w-full h-full object-cover" />
                </div>
            </div>
        </section>
    );
};

export default Hero;