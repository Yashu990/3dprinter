import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Gallery = () => {
    // Show only recent/featured projects on home page
    const recentProjects = [
        { id: 1, title: "Industrial 3D Printer Setup", category: "Industrial", image: "/src/assets/vibrant-printers.webp" },
        { id: 2, title: "Precision Manufacturing", category: "Industrial", image: "/src/assets/hero-main.webp" },
        { id: 3, title: "Drone Frame Assembly", category: "Prototype", image: "/src/assets/gallery-drone.webp" },
        { id: 4, title: "Custom Decorative Angel", category: "Prototype", image: "/src/assets/gallery-angel.webp" },
        { id: 5, title: "Artistic Deer Model", category: "Prototype", image: "/src/assets/gallery-deer.webp" },
        { id: 6, title: "Ghost Figure Prototype", category: "Prototype", image: "/src/assets/gallery-ghost.webp" },
        { id: 7, title: "Production Line Parts", category: "Industrial", image: "/src/assets/gallery-row.webp" },
        { id: 8, title: "Aerospace Components", category: "Industrial", image: "/src/assets/2026-01-02.webp" },
        { id: 9, title: "Medical Device Parts", category: "Materials", image: "/src/assets/2026-01-02 (2).webp" },
    ];

    return (
        <section id="gallery" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="inline-block bg-brand-orange/10 text-brand-orange px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                        Portfolio
                    </div>
                    <h2 className="text-4xl lg:text-5xl font-black text-brand-slate mb-4">
                        Recent Projects
                    </h2>
                    <p className="text-lg text-brand-gray mb-6 max-w-2xl mx-auto">
                        A glimpse of our latest work across various industries
                    </p>
                </div>

                {/* Projects Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    {recentProjects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: index * 0.05 }}
                            viewport={{ once: true }}
                            className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
                        >
                            <div className="relative h-64 overflow-hidden bg-gray-100">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    onError={(e) => {
                                        e.target.src = '/src/assets/hero-main.webp';
                                    }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                                {/* Category Badge */}
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                                    <span className="text-xs font-bold text-brand-orange uppercase">
                                        {project.category}
                                    </span>
                                </div>
                            </div>

                            <div className="p-6">
                                <h3 className="text-xl font-black text-brand-slate mb-2 group-hover:text-brand-orange transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-brand-gray text-sm mb-4">
                                    High-precision 3D printed component
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* View All Button */}
                <div className="text-center">
                    <Link to="/gallery">
                        <button className="bg-brand-orange text-white px-10 py-4 rounded-lg font-bold hover:bg-brand-slate transition-all shadow-lg hover:shadow-xl inline-flex items-center gap-2 group">
                            View All Projects
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Gallery;
