
import React from 'react';
import { CheckListIcon } from './Icons';

const PricingCard: React.FC<{ plan: any }> = ({ plan }) => {
    const isPremium = plan.name === 'Premium';
    return (
        <div className={`p-8 rounded-4xl border ${isPremium ? 'bg-brand-blue-light border-brand-blue/20' : 'bg-white border-brand-gray'}`}>
            <div className="flex justify-between items-start">
                <h3 className="text-2xl font-bold">{plan.name}</h3>
                {isPremium && <span className="px-3 py-1 bg-brand-blue text-white rounded-full text-sm font-medium">Popular</span>}
            </div>
            <p className="mt-4 text-gray-600">{plan.description}</p>
            <div className="my-8">
                <span className="text-5xl font-bold">${plan.price}</span>
                <span className="text-gray-500">/Month</span>
            </div>
            <button className={`w-full py-3 rounded-full font-medium transition-colors ${isPremium ? 'bg-brand-blue text-white hover:bg-brand-blue-darker' : 'bg-white border border-brand-gray hover:bg-gray-100'}`}>
                {isPremium ? 'Get Started' : 'Request Consultation'}
            </button>
            <ul className="mt-8 space-y-4 text-left">
                {plan.features.map((feature: string, index: number) => (
                    <li key={index} className="flex items-center gap-3">
                        <CheckListIcon />
                        <span>{feature}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
};


const Pricing: React.FC = () => {
    const plans = [
        {
            name: 'Standard',
            price: 99,
            description: 'Perfect for individuals and startups needing foundational legal guidance.',
            features: [
                'Personalized legal strategy sessions',
                'Case viability analysis',
                'Core reporting tools',
                'Up to 5 team members',
                'Dedicated email support',
                'Customizable workflow insights',
            ]
        },
        {
            name: 'Premium',
            price: 299,
            description: 'Designed for established businesses needing comprehensive legal support.',
            features: [
                'Unlimited strategy consultations',
                'Advanced case analytics',
                'Up to 10 team members',
                'Comprehensive reporting suite',
                'Up to 10 team members',
                'Priority email & chat support'
            ]
        }
    ];

    return (
        <section className="py-20 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-blue-light text-brand-blue rounded-full text-sm font-medium mb-4">
                <span className="w-2 h-2 bg-brand-blue rounded-full"></span>
                Pricing
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold max-w-3xl mx-auto leading-tight">
                Flexible pricing tailored to your legal needs
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto mt-16">
                {plans.map(plan => <PricingCard key={plan.name} plan={plan} />)}
            </div>
        </section>
    );
};

export default Pricing;
