
import React from 'react';
import { CheckIcon, CheckCircleIcon } from './Icons';

const WhyUs: React.FC = () => {
    const otherFirmsFeatures = [
        { title: 'Boilerplate Contracts', description: 'One-size-fits-all solutions that lack personalized insights and flexibility.' },
        { title: 'Minimal Counsel', description: 'Clients are left to navigate complex challenges with minimal expert support.' },
        { title: 'Hidden Fees', description: 'Unexpected costs and additional charges that inflate your total investment.' },
    ];

    const stratexFeatures = [
        { title: 'Customized Legal Strategy', description: 'Custom strategies designed to fit your unique legal needs and goals.' },
        { title: 'Dedicated Counsel', description: 'Expert guidance and hands-on assistance at every stage of your journey.' },
        { title: 'Transparent Pricing', description: 'No surprises—clear pricing structure so you pay only for what you need.' },
    ];
    
    return (
        <section className="py-20 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-blue-light text-brand-blue rounded-full text-sm font-medium mb-4">
                <span className="w-2 h-2 bg-brand-blue rounded-full"></span>
                Why choose us
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold max-w-3xl mx-auto leading-tight">
                Expert legal counsel tailored to your success
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16 text-left">
                <div className="p-8">
                    <h3 className="text-2xl font-bold mb-8">Other Firms</h3>
                    <ul className="space-y-6">
                        {otherFirmsFeatures.map((feature, index) => (
                            <li key={index} className="flex items-start gap-4">
                                <CheckIcon />
                                <div>
                                    <h4 className="font-bold">{feature.title}</h4>
                                    <p className="text-gray-600 mt-1">{feature.description}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="p-8 bg-brand-blue-light border border-brand-blue/20 rounded-4xl">
                     <h3 className="text-2xl font-bold mb-8">With Divinity</h3>
                    <ul className="space-y-6">
                        {stratexFeatures.map((feature, index) => (
                             <li key={index} className="flex items-start gap-4">
                                <CheckCircleIcon />
                                <div>
                                    <h4 className="font-bold">{feature.title}</h4>
                                    <p className="text-gray-600 mt-1">{feature.description}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default WhyUs;
