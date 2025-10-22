import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Partners from './components/Partners';
import WhyUs from './components/WhyUs';
import Services from './components/Services';
import Testimonial from './components/Testimonial';
import KeyBenefits from './components/KeyBenefits';
import Pricing from './components/Pricing';
import HowItWorks from './components/HowItWorks';
import Impact from './components/Impact';
import Team from './components/Team';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
    return (
        <div className="bg-brand-off-white text-brand-dark font-sans">
            <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
                <Header />
                <main>
                    <Hero />
                    <Partners />
                    <WhyUs />
                    <Services />
                    <Testimonial />
                    <KeyBenefits />
                    <Pricing />
                    <HowItWorks />
                    <Impact />
                    <Team />
                    <FAQ />
                    <Contact />
                </main>
            </div>
            <Footer />
        </div>
    );
};

export default App;