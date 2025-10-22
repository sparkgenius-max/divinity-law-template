
import React from 'react';

const Partners: React.FC = () => {
    const logos = ['Logoipsum', 'Logoipsum', 'Logoipsum', 'Logoipsum', 'Logoipsum'];
    return (
        <section className="py-16">
            <p className="text-center mb-8 text-gray-500">Trusted by:</p>
            <div className="flex justify-center items-center flex-wrap gap-x-12 gap-y-6">
                {logos.map((logo, index) => (
                    <div key={index} className="flex items-center gap-2 text-gray-400 font-bold text-xl">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                            <path d="M12 2V22" stroke="currentColor" strokeWidth="2"/>
                            <path d="M22 12L2 12" stroke="currentColor" strokeWidth="2"/>
                        </svg>
                        <span>{logo}</span>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Partners;
