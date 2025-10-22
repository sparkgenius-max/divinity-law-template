
import React from 'react';
import { ArrowRightIcon } from './Icons';

const steps = [
    {
        title: "Initial Consultation",
        description: "Effortlessly schedule a consultation to discuss your legal needs and challenges. We streamline the process to get started quickly.",
        img: "https://framerusercontent.com/images/xc6RQaW8YMwoiQjv7ZOKCZp8b8.jpg"
    },
    {
        title: "Case Strategy",
        description: "We analyze your case and create a customized legal strategy designed to drive measurable success for your needs.",
        img: "https://framerusercontent.com/images/ItACgVJBPr0EhH34leMd7ZB0Q.jpg"
    },
    {
        title: "Ongoing Representation",
        description: "From filing to resolution, we provide ongoing representation and guidance to ensure long-term success for you with Divinity.",
        img: "https://framerusercontent.com/images/aGCx5FMi3PVDM61orsuLiWio0k.jpg"
    },
];

const HowItWorks: React.FC = () => {
    return (
        <section className="py-20">
            <div className="text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-blue-light text-brand-blue rounded-full text-sm font-medium mb-4">
                    <span className="w-2 h-2 bg-brand-blue rounded-full"></span>
                    How it works
                </div>
                <h2 className="font-serif text-4xl sm:text-5xl font-bold max-w-3xl mx-auto leading-tight">
                    A proven process to achieve your legal objectives
                </h2>
                <button className="mt-8 flex items-center gap-2 mx-auto px-6 py-3 bg-brand-blue text-white rounded-full font-medium hover:bg-brand-blue-darker transition-colors">
                    <span>Get in touch</span>
                    <ArrowRightIcon />
                </button>
            </div>

            <div className="mt-20 max-w-4xl mx-auto">
                <div className="relative">
                    {/* The timeline line for desktop */}
                    <div className="absolute left-1/2 -translate-x-1/2 top-5 bottom-5 w-0.5 bg-gray-200 hidden md:block" aria-hidden="true"></div>

                    {steps.map((step, index) => {
                        const isReversed = index % 2 !== 0;
                        return (
                            <div key={index} className="relative mb-16 md:mb-24">
                                {/* Number Circle for Desktop */}
                                <div className="hidden md:flex absolute top-0 left-1/2 -translate-x-1/2 w-10 h-10 bg-brand-blue text-white rounded-full items-center justify-center font-bold text-lg z-10">
                                    0{index + 1}
                                </div>
                                
                                <div className="md:grid md:grid-cols-2 md:gap-x-16 items-center">
                                    {/* Image */}
                                    <div className={isReversed ? 'md:col-start-2' : 'md:col-start-1'}>
                                        <img src={step.img} alt={step.title} className="rounded-3xl w-full" />
                                    </div>

                                    {/* Text */}
                                    <div className={`mt-4 md:mt-0 text-center ${isReversed ? 'md:col-start-1 md:row-start-1 md:text-right' : 'md:col-start-2 md:text-left'}`}>
                                        {/* Number Circle for Mobile */}
                                        <div className="md:hidden w-10 h-10 bg-brand-blue text-white rounded-full inline-flex items-center justify-center font-bold text-lg mb-4">
                                            0{index + 1}
                                        </div>
                                        <h3 className="font-bold text-3xl">{step.title}</h3>
                                        <p className="mt-4 text-gray-600">{step.description}</p>
                                        <a href="#" className="mt-6 inline-flex items-center gap-2 font-medium text-brand-blue hover:underline">
                                            <span>Discover More</span>
                                            <ArrowRightIcon className="text-brand-blue" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
