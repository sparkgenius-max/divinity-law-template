
import React, { useState } from 'react';
import { ChevronDownCircleIcon } from './Icons';

const faqs = [
    { question: "How does your legal process work?", answer: "Our process begins with a deep dive into your case to understand your unique challenges and goals. We then develop a tailored legal strategy, represent you during proceedings, and provide continuous support to ensure the best possible outcome." },
    { question: "What areas of law do you specialize in?", answer: "We have a diverse team of experts with experience across various legal areas, including corporate law, litigation, real estate, and intellectual property. This allows us to provide specialized insights relevant to your specific case." },
    { question: "How long does it take to see a resolution?", answer: "The timeline for a resolution varies depending on the complexity of the case. However, we focus on efficient and effective action while building a strong foundation for a successful long-term outcome." },
    { question: "Do you offer one-time consultations?", answer: "Yes, we offer both ongoing representation and one-time consultations. We can tailor our services to fit your immediate needs, whether it's for a specific legal question or comprehensive case handling." },
    { question: "Are your services affordable?", answer: "Absolutely. We offer flexible pricing models and tailored service packages to ensure our solutions are accessible for clients of all sizes, from individuals to large enterprises." },
    { question: "How do I get started?", answer: "Getting started is easy! Simply fill out our contact form or schedule a free consultation through our booking link. We'll get in touch to discuss your needs and how we can help you achieve your legal objectives." },
];

const FaqItem: React.FC<{ faq: typeof faqs[0], isOpen: boolean, onClick: () => void }> = ({ faq, isOpen, onClick }) => {
    return (
        <div className="border-b border-gray-200 py-6">
            <button onClick={onClick} className="w-full flex justify-between items-center text-left">
                <h3 className="text-lg font-medium">{faq.question}</h3>
                <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                    <ChevronDownCircleIcon />
                </span>
            </button>
            <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-60 mt-4' : 'max-h-0'}`}>
                <p className="text-gray-600">{faq.answer}</p>
            </div>
        </div>
    )
};

const FAQ: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const handleClick = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="py-20">
             <div className="text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-blue-light text-brand-blue rounded-full text-sm font-medium mb-4">
                    <span className="w-2 h-2 bg-brand-blue rounded-full"></span>
                    FAQ
                </div>
                <h2 className="font-serif text-4xl sm:text-5xl font-bold max-w-3xl mx-auto leading-tight">
                    Answers to your most common questions
                </h2>
            </div>
            <div className="max-w-3xl mx-auto mt-12">
                {faqs.map((faq, index) => (
                    <FaqItem key={index} faq={faq} isOpen={openIndex === index} onClick={() => handleClick(index)} />
                ))}
            </div>
        </section>
    );
};

export default FAQ;
