
import React from 'react';
import { ChatBubbleIcon, ChartBarIcon, GlobeIcon, DatabaseIcon, HeadsetIcon, CogIcon } from './Icons';

const benefits = [
    { icon: <ChatBubbleIcon />, title: 'Unlimited consultations', description: 'Schedule as many strategy sessions as needed for your case' },
    { icon: <ChartBarIcon />, title: 'Tailored legal solutions', description: 'Get customized strategies designed to with your unique goals' },
    { icon: <GlobeIcon />, title: 'Expert legal insights', description: 'Leverage industry-leading expertise to drive informed decisions' },
    { icon: <DatabaseIcon />, title: 'Evidence-based strategies', description: 'Make confident moves with insights backed by research & analytics.' },
    { icon: <HeadsetIcon />, title: 'Ongoing legal support', description: 'Stay ahead with continuous guidance and recommendation' },
    { icon: <CogIcon />, title: 'Seamless case execution', description: 'From planning to implementation, we ensure a smooth & process' },
];

const KeyBenefits: React.FC = () => {
    return (
        <section className="py-20 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-blue-light text-brand-blue rounded-full text-sm font-medium mb-4">
                <span className="w-2 h-2 bg-brand-blue rounded-full"></span>
                Features
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold max-w-3xl mx-auto leading-tight">
                Key benefits that set our firm apart
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-16 text-center">
                {benefits.map((benefit, index) => (
                    <div key={index} className="flex flex-col items-center">
                        <div className="w-14 h-14 bg-brand-blue text-white rounded-full flex items-center justify-center">
                            {benefit.icon}
                        </div>
                        <h3 className="font-bold text-xl mt-6 mb-2">{benefit.title}</h3>
                        <p className="text-gray-600 max-w-xs">{benefit.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default KeyBenefits;
