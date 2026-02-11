import React from 'react';
import { motion } from 'framer-motion';
import FullGallery from '../components/FullGallery';
import Testimonials from '../components/Testimonials';

const GalleryPage = () => {
    const featuredWork = [
        { src: '/src/assets/2025-11-17(1).jpg', title: 'Complex Engineering Part', year: '2025' },
        { src: '/src/assets/2025-11-17(2).jpg', title: 'Precision Component', year: '2025' },
        { src: '/src/assets/2025-11-17(3).jpg', title: 'Custom Assembly', year: '2025' },
        { src: '/src/assets/2025-12-04(1).jpg', title: 'Industrial Tooling', year: '2025' },
        { src: '/src/assets/2025-12-04(2).jpg', title: 'Production Part', year: '2025' },
        { src: '/src/assets/2025-12-04.jpg', title: 'Technical Sample', year: '2025' },
        { src: '/src/assets/2025-12-19(1).jpg', title: 'Advanced Prototype', year: '2025' },
        { src: '/src/assets/2025-12-19.jpg', title: 'Engineering Model', year: '2025' },
        { src: '/src/assets/2025-12-20.jpg', title: 'Custom Design', year: '2025' },
        { src: '/src/assets/2025-12-24.jpg', title: 'Decorative Piece', year: '2025' },
        { src: '/src/assets/2026-01-02(1).jpg', title: 'Latest Project', year: '2026' },
        { src: '/src/assets/2026-01-02.jpg', title: 'Recent Work', year: '2026' },
        { src: '/src/assets/2026-01-24.jpg', title: 'New Design', year: '2026' },
        { src: '/src/assets/2024-12-30(1).jpg', title: 'Prototype Series', year: '2024' },
        { src: '/src/assets/2024-12-30.jpg', title: 'Production Batch', year: '2024' },
        { src: '/src/assets/2025-02-04(1).png', title: 'Technical Component', year: '2025' },
        { src: '/src/assets/2025-02-04.png', title: 'Engineering Part', year: '2025' },
        { src: '/src/assets/2025-06-11(1).png', title: 'Custom Part', year: '2025' },
        { src: '/src/assets/2025-06-11.png', title: 'Industrial Sample', year: '2025' },
        { src: '/src/assets/2025-11-17.png', title: 'Advanced Design', year: '2025' },
        { src: '/src/assets/2025-11-20.png', title: 'Complex Assembly', year: '2025' },
        { src: '/src/assets/2025-11-24.png', title: 'Precision Part', year: '2025' },
        { src: '/src/assets/2026-01-02.png', title: 'Modern Component', year: '2026' },
        { src: '/src/assets/2025-01-17.png', title: 'Technical Prototype', year: '2025' }
    ];

    return (
        <div className="pt-20">
            {/* Hero Section */}
            <section className="py-20 bg-gradient-to-br from-brand-slate to-slate-800 text-white">
                <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-block bg-brand-orange/20 text-brand-orange px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                            Portfolio
                        </div>
                        <h1 className="text-5xl lg:text-6xl font-black mb-6">
                            Our Work Speaks for Itself
                        </h1>
                        <p className="text-xl text-slate-300 max-w-3xl mx-auto mb-8">
                            Explore 500+ successfully completed projects across aerospace, automotive, medical, and consumer industries
                        </p>
                        <div className="flex flex-wrap justify-center gap-8 text-center">
                            <div>
                                <div className="text-4xl font-black text-brand-orange mb-2">500+</div>
                                <div className="text-slate-300 text-sm">Projects Completed</div>
                            </div>
                            <div>
                                <div className="text-4xl font-black text-brand-orange mb-2">200+</div>
                                <div className="text-slate-300 text-sm">Happy Clients</div>
                            </div>
                            <div>
                                <div className="text-4xl font-black text-brand-orange mb-2">15+</div>
                                <div className="text-slate-300 text-sm">Years Experience</div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Main Gallery with Filters */}
            <FullGallery />

            {/* Featured Work Grid */}
            <section className="py-20 bg-gradient-to-br from-slate-50 to-white">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <div className="inline-block bg-brand-orange/10 text-brand-orange px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                            Featured Work
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-black text-brand-slate mb-4">
                            Highlighted Projects
                        </h2>
                        <p className="text-lg text-brand-gray max-w-2xl mx-auto">
                            A closer look at some of our most impressive and challenging projects
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {featuredWork.map((work, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.4, delay: index * 0.03 }}
                                viewport={{ once: true }}
                                className="group relative aspect-square rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
                            >
                                <img
                                    src={work.src}
                                    alt={work.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                                    <div>
                                        <div className="text-brand-orange text-xs font-bold mb-1">{work.year}</div>
                                        <div className="text-white font-bold text-sm">{work.title}</div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <Testimonials />

            {/* CTA Section */}
            <section className="py-20 bg-brand-slate text-white">
                <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
                    <h2 className="text-4xl lg:text-5xl font-black mb-6">
                        Ready to Start Your Project?
                    </h2>
                    <p className="text-xl text-slate-300 mb-10">
                        Join 200+ satisfied clients and bring your ideas to life
                    </p>
                    <button className="bg-brand-orange text-white px-10 py-5 rounded-lg font-bold text-lg hover:bg-white hover:text-brand-orange transition-all shadow-lg">
                        Get Free Quote
                    </button>
                </div>
            </section>
        </div>
    );
};

export default GalleryPage;
