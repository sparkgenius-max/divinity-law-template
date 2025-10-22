
import React from 'react';
import { LogoIcon } from './Icons';

const Footer: React.FC = () => {
    return (
        <footer className="bg-brand-blue text-white">
            <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-2">
                            <LogoIcon className="text-white" />
                            <span className="font-bold text-xl">Divinity</span>
                        </div>
                        <p className="mt-4 opacity-70 max-w-sm">
                            Protect your interests with expert legal solutions
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4">Menu</h4>
                        <ul className="space-y-2 opacity-70">
                            <li><a href="#" className="hover:opacity-100">Services</a></li>
                            <li><a href="#" className="hover:opacity-100">Features</a></li>
                            <li><a href="#" className="hover:opacity-100">Pricing</a></li>
                            <li><a href="#" className="hover:opacity-100">How it work</a></li>
                            <li><a href="#" className="hover:opacity-100">Team</a></li>
                             <li><a href="#" className="hover:opacity-100">Error 404</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4">Follow us:</h4>
                        <ul className="space-y-2 opacity-70 mb-6">
                            <li><a href="#" className="hover:opacity-100">Instagram</a></li>
                            <li><a href="#" className="hover:opacity-100">Linkedin</a></li>
                            <li><a href="#" className="hover:opacity-100">Twitter</a></li>
                        </ul>
                         <h4 className="font-bold mb-4">Contact</h4>
                         <ul className="space-y-2 opacity-70">
                            <li><a href="mailto:contact@divinitylaw.com" className="hover:opacity-100">contact@divinitylaw.com</a></li>
                            <li><a href="tel:+123456789" className="hover:opacity-100">+123 456 789</a></li>
                            <li>California, USA</li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-4 border-t border-white/10 text-center text-sm opacity-50">
                <p>© 2024 Divinity Law Firm. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
