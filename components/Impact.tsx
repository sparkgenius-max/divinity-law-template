
import React from 'react';

const StatPill: React.FC<{ value: string; label: string }> = ({ value, label }) => (
    <div className="inline-flex items-center bg-white rounded-full p-1 shadow-lg border border-gray-100 whitespace-nowrap">
        <span className="px-3 py-1 bg-brand-blue text-white rounded-full font-bold text-sm">{value}</span>
        <span className="ml-2 mr-3 text-sm font-medium text-brand-dark">{label}</span>
    </div>
);

const Impact: React.FC = () => {
    const leftStats = [
        { value: "$7M+", label: "Settlements Won" },
        { value: "98%", label: "Cases Won" },
        { value: "100%", label: "Client Satisfaction" },
    ];

    const rightStats = [
        { value: "78%", label: "Successful Verdicts" },
        { value: "1%", label: "Top Lawyers" },
        { value: "10+", label: "Paralegals" },
    ];

    return (
        <section className="py-20 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-blue-light text-brand-blue rounded-full text-sm font-medium mb-4">
                <span className="w-2 h-2 bg-brand-blue rounded-full"></span>
                Impact
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold max-w-4xl mx-auto leading-tight">
                Real results that drive lasting impact for our clients
            </h2>
            <p className="mt-6 max-w-2xl mx-auto text-gray-600">
                We deliver tailored legal strategies, innovative solutions, and dedicated support to achieve favorable outcomes
            </p>

            {/* Desktop View */}
            <div className="mt-20 max-w-5xl mx-auto hidden md:grid grid-cols-[1fr_auto_1fr] items-center gap-x-8">
                {/* Left Stats */}
                <div className="space-y-16">
                    {leftStats.map((stat) => (
                        <div key={stat.label} className="flex items-center justify-end gap-6">
                            <StatPill value={stat.value} label={stat.label} />
                            <div className="w-16 h-px bg-gray-200"></div>
                        </div>
                    ))}
                </div>

                {/* Image */}
                <div className="flex-shrink-0">
                    <img src="https://framerusercontent.com/images/dI0cuWh7b6N8F0Vv0P0dYChCg.png" alt="Team member" className="rounded-4xl shadow-2xl w-80 h-[500px] object-cover" />
                </div>

                {/* Right Stats */}
                <div className="space-y-16">
                    {rightStats.map((stat) => (
                        <div key={stat.label} className="flex items-center gap-6">
                            <div className="w-16 h-px bg-gray-200"></div>
                            <StatPill value={stat.value} label={stat.label} />
                        </div>
                    ))}
                </div>
            </div>
            
            {/* Mobile View */}
            <div className="mt-12 md:hidden">
              <div className="relative max-w-xs mx-auto mb-8">
                <img src="https://framerusercontent.com/images/dI0cuWh7b6N8F0Vv0P0dYChCg.png" alt="Team member" className="rounded-4xl shadow-2xl w-full" />
              </div>
              <div className="flex flex-wrap justify-center gap-4">
                {[...leftStats, ...rightStats].map(stat => (
                  <StatPill key={stat.label} value={stat.value} label={stat.label} />
                ))}
              </div>
            </div>
        </section>
    );
};

export default Impact;
