import React from 'react';

const Testimonial: React.FC = () => {
    return (
        <section className="py-20 text-center">
            <p className="font-serif text-3xl sm:text-4xl max-w-3xl mx-auto leading-snug">
                "Divinity revolutionized our legal approach, securing a landmark victory for us."
            </p>
            <div className="flex items-center justify-center gap-4 mt-8">
                <img src="https://picsum.photos/seed/person1/50/50" alt="Muham Hussain" className="w-12 h-12 rounded-full"/>
                <div>
                    <p className="font-bold">Muzamal Hussain</p>
                    <div className="inline-flex items-center gap-2 px-2 py-0.5 bg-green-100 text-green-700 rounded-md text-xs font-medium mt-1">
                        <span className="w-1.5 h-1.5 bg-green-700 rounded-full"></span>
                        Case Won • Record Settlement
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonial;