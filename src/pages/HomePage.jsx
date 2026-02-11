import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Services from '../components/Services';
import WhyChooseUs from '../components/WhyChooseUs';
import Gallery from '../components/Gallery';
import Testimonials from '../components/Testimonials';
import { ArrowRight, Award, Zap, Shield, Users, Package, Clock, Target } from 'lucide-react';

const HomePage = () => {
    const industries = [
        { name: 'Aerospace', icon: '✈️' },
        { name: 'Automotive', icon: '🚗' },
        { name: 'Medical', icon: '🏥' },
        { name: 'Consumer', icon: '📦' },
        { name: 'Industrial', icon: '🏭' },
        { name: 'Education', icon: '🎓' }
    ];

    const capabilities = [
        {
            icon: Package,
            title: 'Large Format Printing',
            description: 'Print objects up to 1000mm x 1000mm x 1000mm'
        },
        {
            icon: Clock,
            title: 'Rapid Prototyping',
            description: 'Get your prototypes in as little as 24 hours'
        },
        {
            icon: Target,
            title: 'Precision Engineering',
            description: 'Tolerance levels as tight as ±0.1mm'
        },
        {
            icon: Shield,
            title: 'Quality Guaranteed',
            description: '100% satisfaction with ISO certified processes'
        }
    ];

    return (
        <div>
            {/* Hero Section */}
            <Hero />

            {/* Trusted By Section */}
            <section className="py-16 bg-white border-y border-gray-200">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <p className="text-sm font-bold text-brand-gray uppercase tracking-wider mb-4">
                            Trusted by Industry Leaders
                        </p>
                        <div className="flex flex-wrap justify-center items-center gap-12 opacity-60">
                            {['TATA', 'MAHINDRA', 'HERO', 'BAJAJ', 'TVS', 'MARUTI'].map((brand, i) => (
                                <div key={i} className="text-2xl font-black text-brand-slate">
                                    {brand}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Preview */}
            <Services />

            {/* Capabilities Section */}
            <section className="py-20 bg-gradient-to-br from-slate-50 to-white">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <div className="inline-block bg-brand-orange/10 text-brand-orange px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                            Our Capabilities
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-black text-brand-slate mb-4">
                            Advanced Manufacturing Solutions
                        </h2>
                        <p className="text-lg text-brand-gray max-w-2xl mx-auto">
                            State-of-the-art equipment and expertise to handle any project
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {capabilities.map((capability, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all"
                            >
                                <div className="w-14 h-14 bg-brand-orange/10 rounded-lg flex items-center justify-center mb-4">
                                    <capability.icon className="w-7 h-7 text-brand-orange" />
                                </div>
                                <h3 className="text-lg font-black text-brand-slate mb-2">
                                    {capability.title}
                                </h3>
                                <p className="text-sm text-brand-gray">
                                    {capability.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <WhyChooseUs />

            {/* Gallery Preview */}
            <Gallery />

            {/* Stats Section */}
            <Stats />

            {/* Industries We Serve */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <div className="inline-block bg-brand-orange/10 text-brand-orange px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                            Industries
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-black text-brand-slate mb-4">
                            Serving Multiple Sectors
                        </h2>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                        {industries.map((industry, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.4, delay: index * 0.05 }}
                                viewport={{ once: true }}
                                className="bg-gradient-to-br from-slate-50 to-white p-6 rounded-xl border border-gray-200 hover:border-brand-orange transition-all text-center group cursor-pointer"
                            >
                                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                                    {industry.icon}
                                </div>
                                <h3 className="text-sm font-bold text-brand-slate">
                                    {industry.name}
                                </h3>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <Testimonials />

            {/* CTA Section */}
            <section className="py-20 bg-brand-slate text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{
                        backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                        backgroundSize: '50px 50px'
                    }}></div>
                </div>

                <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl lg:text-5xl font-black mb-6">
                            Ready to Start Your Project?
                        </h2>
                        <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
                            Get a free quote and consultation from our expert team. We'll help bring your ideas to life.
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center">
                            <Link to="/contact">
                                <button className="bg-brand-orange text-white px-10 py-5 rounded-lg font-bold text-base hover:bg-white hover:text-brand-orange transition-all shadow-lg flex items-center gap-2">
                                    Get Free Quote
                                    <ArrowRight className="w-5 h-5" />
                                </button>
                            </Link>
                            <Link to="/services">
                                <button className="border-2 border-white text-white px-10 py-5 rounded-lg font-bold text-base hover:bg-white hover:text-brand-slate transition-all">
                                    Explore Services
                                </button>
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
