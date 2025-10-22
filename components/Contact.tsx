
import React from 'react';
import { ArrowRightIcon, CalendarIcon, ChevronDownIcon } from './Icons';

const Contact: React.FC = () => {
    return (
        <section className="bg-brand-blue text-white rounded-4xl p-8 sm:p-12 md:p-16 my-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="flex flex-col gap-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-sm font-medium mb-4 self-start">
                        <span className="w-2 h-2 bg-white rounded-full"></span>
                        Contact us
                    </div>
                    <h2 className="font-serif text-4xl sm:text-5xl font-bold leading-tight">
                        Get in touch with our expert legal team
                    </h2>
                    <form className="mt-4 space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <input type="text" placeholder="Full Name" className="bg-white/10 p-4 rounded-lg placeholder-white/60 outline-none focus:ring-2 focus:ring-white" />
                            <input type="email" placeholder="Email Address" className="bg-white/10 p-4 rounded-lg placeholder-white/60 outline-none focus:ring-2 focus:ring-white" />
                        </div>
                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="relative">
                                <input type="text" placeholder="dd/mm/yyyy" className="w-full bg-white/10 p-4 rounded-lg placeholder-white/60 outline-none focus:ring-2 focus:ring-white" />
                                <CalendarIcon className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60" />
                            </div>
                            <div className="relative">
                                <select className="w-full bg-white/10 p-4 rounded-lg appearance-none text-white/60 focus:text-white outline-none focus:ring-2 focus:ring-white">
                                    <option>Service...</option>
                                    <option>Corporate Law</option>
                                    <option>Litigation</option>
                                </select>
                                <ChevronDownIcon className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 pointer-events-none" />
                            </div>
                        </div>
                         <div className="relative">
                            <select className="w-full bg-white/10 p-4 rounded-lg appearance-none text-white/60 focus:text-white outline-none focus:ring-2 focus:ring-white">
                                <option>Budget...</option>
                                <option>$1,000 - $5,000</option>
                                <option>$5,000 - $10,000</option>
                            </select>
                            <ChevronDownIcon className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 pointer-events-none" />
                        </div>
                        <textarea placeholder="How Can We Help?" rows={4} className="w-full bg-white/10 p-4 rounded-lg placeholder-white/60 outline-none focus:ring-2 focus:ring-white"></textarea>
                        <button type="submit" className="flex items-center gap-2 w-full sm:w-auto px-6 py-3 bg-white text-brand-dark rounded-full font-medium hover:bg-gray-200 transition-colors">
                            <span>Submit your Form</span>
                            <ArrowRightIcon className="text-brand-dark" />
                        </button>
                    </form>
                </div>
                 <div className="h-full w-full hidden md:block">
                    <img src="https://framerusercontent.com/images/Rfi8Dzlz5SKxegez4irAvX21mk.jpg" alt="Support Agent" className="rounded-3xl w-full h-full object-cover" />
                </div>
            </div>
        </section>
    );
};

export default Contact;
