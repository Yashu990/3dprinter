import React, { useState } from 'react';
import { motion } from 'framer-motion';

const FullGallery = () => {
    const [activeFilter, setActiveFilter] = useState('all');

    const projects = [
        // Row 1 - Featured Large Projects
        { id: 1, title: "Industrial 3D Printer Setup", category: "industrial", image: "/src/assets/vibrant-printers.webp", featured: true },
        { id: 2, title: "Precision Manufacturing", category: "industrial", image: "/src/assets/hero-main.webp", featured: true },

        // Row 2 - Prototypes
        { id: 3, title: "Drone Frame Assembly", category: "prototype", image: "/src/assets/gallery-drone.webp" },
        { id: 4, title: "Custom Decorative Angel", category: "prototype", image: "/src/assets/gallery-angel.webp" },
        { id: 5, title: "Artistic Deer Model", category: "prototype", image: "/src/assets/gallery-deer.webp" },
        { id: 6, title: "Ghost Figure Prototype", category: "prototype", image: "/src/assets/gallery-ghost.webp" },

        // Row 3 - Production Parts
        { id: 7, title: "Production Line Parts", category: "industrial", image: "/src/assets/gallery-row.webp" },
        { id: 8, title: "Aerospace Components", category: "industrial", image: "/src/assets/2026-01-02.webp" },
        { id: 9, title: "Medical Device Parts", category: "materials", image: "/src/assets/2026-01-02 (2).webp" },

        // Row 4 - Recent Projects 2025-2026
        { id: 10, title: "Complex Assembly", category: "industrial", image: "/src/assets/2025-11-17.webp" },
        { id: 11, title: "Precision Tooling", category: "industrial", image: "/src/assets/2025-06-11.webp" },
        { id: 12, title: "Custom Parts", category: "prototype", image: "/src/assets/2025-02-04.webp" },

        // Row 5 - More Projects
        { id: 13, title: "Engineering Sample", category: "materials", image: "/src/assets/2025-02-04 (1).webp" },
        { id: 14, title: "Production Batch", category: "industrial", image: "/src/assets/2025-02-05.webp" },
        { id: 15, title: "Prototype Series", category: "prototype", image: "/src/assets/2024-12-30.webp" },

        // Row 6 - Additional Projects
        { id: 16, title: "Custom Design", category: "prototype", image: "/src/assets/2024-12-30 (1).webp" },
        { id: 17, title: "Industrial Part", category: "industrial", image: "/src/assets/2025-01-08.webp" },
        { id: 18, title: "Material Testing", category: "materials", image: "/src/assets/2025-01-08 (1).webp" },

        // Row 7 - More Samples
        { id: 19, title: "Component Assembly", category: "industrial", image: "/src/assets/2025-01-10.webp" },
        { id: 20, title: "Decorative Piece", category: "prototype", image: "/src/assets/2025-06-06.webp" },
        { id: 21, title: "Technical Part", category: "industrial", image: "/src/assets/2025-11-16.webp" },

        // Row 8 - Recent Work
        { id: 22, title: "Custom Component", category: "prototype", image: "/src/assets/2025-11-17 (1).webp" },
        { id: 23, title: "Production Sample", category: "industrial", image: "/src/assets/2025-12-04.webp" },
        { id: 24, title: "Engineering Part", category: "materials", image: "/src/assets/2025-12-08.webp" },

        // Row 9 - Additional Samples
        { id: 25, title: "Precision Component", category: "industrial", image: "/src/assets/2025-12-08 (1).webp" },
        { id: 26, title: "Custom Prototype", category: "prototype", image: "/src/assets/2025-12-19.webp" },
        { id: 27, title: "Technical Sample", category: "materials", image: "/src/assets/2025-12-20.webp" },

        // Row 10 - Latest Projects
        { id: 28, title: "Advanced Part", category: "industrial", image: "/src/assets/2026-01-02 (1).webp" },
        { id: 29, title: "Complex Design", category: "prototype", image: "/src/assets/2026-01-02 (3).webp" },
        { id: 30, title: "Industrial Component", category: "industrial", image: "/src/assets/2026-01-17.webp" },

        // Row 11 - More Recent Work
        { id: 31, title: "Custom Assembly", category: "prototype", image: "/src/assets/2024-08-04.webp" },
        { id: 32, title: "Production Part", category: "industrial", image: "/src/assets/2024-08-04 (1).webp" },
        { id: 33, title: "Material Sample", category: "materials", image: "/src/assets/2024-08-04 (2).webp" },

        // Row 12 - Additional Work
        { id: 34, title: "Technical Component", category: "industrial", image: "/src/assets/2024-08-06.webp" },
        { id: 35, title: "Prototype Model", category: "prototype", image: "/src/assets/2024-08-06 (1).webp" },
        { id: 36, title: "Engineering Sample", category: "materials", image: "/src/assets/unnamed.webp" },
    ];

    const filters = [
        { id: 'all', label: 'All Projects' },
        { id: 'industrial', label: 'Industrial' },
        { id: 'prototype', label: 'Prototypes' },
        { id: 'materials', label: 'Materials' }
    ];

    const filteredProjects = activeFilter === 'all'
        ? projects
        : projects.filter(p => p.category === activeFilter);

    return (
        <section className="py-12 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                {/* Header with Filters */}
                <div className="mb-12">
                    <h2 className="text-3xl lg:text-4xl font-black text-brand-slate mb-4">
                        Complete Portfolio
                    </h2>
                    <p className="text-base text-brand-gray mb-8 max-w-2xl">
                        Browse through our extensive collection of {projects.length}+ completed projects
                    </p>

                    {/* Filter Buttons */}
                    <div className="flex flex-wrap gap-3">
                        {filters.map(filter => (
                            <button
                                key={filter.id}
                                onClick={() => setActiveFilter(filter.id)}
                                className={`px-6 py-2.5 rounded-lg font-bold text-sm transition-all ${activeFilter === filter.id
                                        ? 'bg-brand-slate text-white'
                                        : 'bg-gray-100 text-brand-gray hover:bg-gray-200'
                                    }`}
                            >
                                {filter.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Projects Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredProjects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: index * 0.03 }}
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
                                <button className="text-brand-orange font-bold text-sm hover:gap-2 flex items-center gap-1 transition-all group">
                                    View Details
                                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Results Count */}
                <div className="text-center mt-12">
                    <p className="text-brand-gray">
                        Showing <span className="font-bold text-brand-slate">{filteredProjects.length}</span> of <span className="font-bold text-brand-slate">{projects.length}</span> projects
                    </p>
                </div>
            </div>
        </section>
    );
};

export default FullGallery;
