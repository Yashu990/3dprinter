import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Play } from 'lucide-react';
import heroImage from '../assets/hero-main.webp';

const Hero = () => {
    return (
        <section className="relative min-h-screen bg-gradient-to-br from-slate-50 to-white flex items-center pt-20">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-12 items-center">
                {/* Left Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-block bg-brand-orange/10 text-brand-orange px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                        🏆 ISO 9001:2015 Certified
                    </div>

                    <h1 className="text-5xl lg:text-7xl font-black text-brand-slate leading-tight mb-6">
                        Transform Ideas Into
                        <span className="block text-brand-orange mt-2">Reality</span>
                    </h1>

                    <p className="text-xl text-brand-gray leading-relaxed mb-8 max-w-xl">
                        India's premier 3D printing and additive manufacturing facility. From rapid prototyping to full-scale production with unmatched precision.
                    </p>

                    <div className="flex flex-wrap gap-4 mb-12">
                        <Link to="/contact">
                            <button className="bg-brand-orange text-white px-10 py-5 rounded-lg font-bold text-base hover:bg-brand-slate transition-all shadow-lg hover:shadow-xl flex items-center gap-2 group">
                                Start Your Project
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </Link>
                        <Link to="/gallery">
                            <button className="border-2 border-brand-slate text-brand-slate px-10 py-5 rounded-lg font-bold text-base hover:bg-brand-slate hover:text-white transition-all flex items-center gap-2">
                                <Play className="w-5 h-5" />
                                View Portfolio
                            </button>
                        </Link>
                    </div>

                    {/* Key Features */}
                    <div className="grid grid-cols-2 gap-4 mb-8">
                        {['48hr Turnaround', '50+ Materials', 'ISO Certified', '500+ Projects'].map((feature, i) => (
                            <div key={i} className="flex items-center gap-2">
                                <CheckCircle className="w-5 h-5 text-brand-orange" />
                                <span className="text-sm font-semibold text-brand-slate">{feature}</span>
                            </div>
                        ))}
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200">
                        <div>
                            <div className="text-4xl font-black text-brand-slate">500+</div>
                            <div className="text-sm text-brand-gray font-semibold">Projects</div>
                        </div>
                        <div>
                            <div className="text-4xl font-black text-brand-slate">&lt;48h</div>
                            <div className="text-sm text-brand-gray font-semibold">Delivery</div>
                        </div>
                        <div>
                            <div className="text-4xl font-black text-brand-slate">15+</div>
                            <div className="text-sm text-brand-gray font-semibold">Years</div>
                        </div>
                    </div>
                </motion.div>

                {/* Right Visual */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative"
                >
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                        <video
                            autoPlay
                            loop
                            muted
                            playsInline
                            poster={heroImage}
                            className="w-full h-full object-cover aspect-square"
                        >
                            <source src="https://cdn.pixabay.com/video/2023/09/24/182067-867746979_large.mp4" type="video/mp4" />
                            <source src="https://assets.mixkit.co/videos/preview/mixkit-mechanical-arm-of-a-3d-printer-printing-plastic-parts-13174-large.mp4" type="video/mp4" />
                        </video>

                        {/* Floating Badges */}
                        <div className="absolute top-6 right-6 bg-white rounded-lg p-4 shadow-xl">
                            <div className="text-xs text-brand-gray font-semibold mb-1">Precision</div>
                            <div className="text-2xl font-black text-brand-orange">±0.1mm</div>
                        </div>

                        <div className="absolute bottom-6 left-6 bg-white rounded-lg p-4 shadow-xl">
                            <div className="text-xs text-brand-gray font-semibold mb-1">Materials</div>
                            <div className="text-2xl font-black text-brand-slate">50+</div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
