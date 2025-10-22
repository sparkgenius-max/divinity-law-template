
import React from 'react';
import { LogoIcon, ArrowRightIcon } from './Icons';

const Header: React.FC = () => {
    return (
        <header className="py-6">
            <nav className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <LogoIcon />
                    <span className="font-bold text-xl">Divinity</span>
                </div>
                <div className="hidden md:flex items-center gap-8">
                    <a href="#" className="hover:text-brand-blue transition-colors">Services</a>
                    <a href="#" className="hover:text-brand-blue transition-colors">Features</a>
                    <a href="#" className="hover:text-brand-blue transition-colors">Pricing</a>
                    <a href="#" className="hover:text-brand-blue transition-colors">How it work</a>
                </div>
                <a href="#" className="flex items-center gap-2 px-5 py-2.5 bg-brand-blue text-white rounded-full hover:bg-brand-blue-darker transition-colors">
                    <span>Get in touch</span>
                    <ArrowRightIcon />
                </a>
            </nav>
        </header>
    );
};

export default Header;
