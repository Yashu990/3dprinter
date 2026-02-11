import React from 'react';
import { motion } from 'framer-motion';
import Services from '../components/Services';
import WhyChooseUs from '../components/WhyChooseUs';
import { CheckCircle, Zap, Award, Users } from 'lucide-react';

const ServicesPage = () => {
    const processImages = [
        { src: '/src/assets/2026-01-17(1).jpg', title: 'Design Phase' },
        { src: '/src/assets/2026-01-17(2).jpg', title: 'Material Selection' },
        { src: '/src/assets/2026-01-17(3).jpg', title: 'Printing Process' },
        { src: '/src/assets/2026-01-17(4).jpg', title: 'Quality Check' },
        { src: '/src/assets/2026-01-17(5).jpg', title: 'Post Processing' },
        { src: '/src/assets/2026-01-17.jpg', title: 'Final Delivery' }
    ];

    const materialSamples = [
        { src: '/src/assets/2025-01-08(1).jpg', name: 'PLA' },
        { src: '/src/assets/2025-01-08.jpg', name: 'ABS' },
        { src: '/src/assets/2025-01-10(1).jpg', name: 'PETG' },
        { src: '/src/assets/2025-01-10.jpg', name: 'Nylon' },
        { src: '/src/assets/2025-01-13(1).jpg', name: 'TPU' },
        { src: '/src/assets/2025-01-13.jpg', name: 'Carbon Fiber' },
        { src: '/src/assets/2024-12-26(1).jpg', name: 'Wood Fill' },
        { src: '/src/assets/2024-12-26.jpg', name: 'Metal Fill' }
    ];

    const projectShowcase = [
        { src: '/src/assets/2025-06-04.jpg', category: 'Aerospace' },
        { src: '/src/assets/2025-06-04(1).jpg', category: 'Automotive' },
        { src: '/src/assets/2025-06-04(2).jpg', category: 'Medical' },
        { src: '/src/assets/2025-06-06.jpg', category: 'Consumer' },
        { src: '/src/assets/2025-06-06(1).jpg', category: 'Industrial' },
        { src: '/src/assets/2025-06-06(2).jpg', category: 'Architecture' },
        { src: '/src/assets/2025-11-16(1).jpg', category: 'Education' },
        { src: '/src/assets/2025-11-16(2).jpg', category: 'Art & Design' }
    ];

    return (
        <div className="pt-20">
            <Services />

            {/* Our Process Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <div className="inline-block bg-brand-orange/10 text-brand-orange px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                            Our Process
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-black text-brand-slate mb-4">
                            From Concept to Reality
                        </h2>
                        <p className="text-lg text-brand-gray max-w-2xl mx-auto">
                            See how we transform your ideas into high-quality 3D printed products
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {processImages.map((img, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="group relative rounded-xl overflow-hidden aspect-square"
                            >
                                <img
                                    src={img.src}
                                    alt={img.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">
                                    <div>
                                        <div className="text-brand-orange font-black text-sm mb-1">
                                            Step {index + 1}
                                        </div>
                                        <div className="text-white font-bold text-xs">
                                            {img.title}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Materials Section */}
            <section className="py-20 bg-gradient-to-br from-slate-50 to-white">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <div className="inline-block bg-brand-orange/10 text-brand-orange px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                            Materials
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-black text-brand-slate mb-4">
                            50+ Premium Materials
                        </h2>
                        <p className="text-lg text-brand-gray max-w-2xl mx-auto">
                            Choose from our extensive range of high-quality 3D printing materials
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {materialSamples.map((material, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.4, delay: index * 0.05 }}
                                viewport={{ once: true }}
                                className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
                            >
                                <div className="aspect-square overflow-hidden">
                                    <img
                                        src={material.src}
                                        alt={material.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                </div>
                                <div className="p-4 text-center">
                                    <h3 className="font-black text-brand-slate">{material.name}</h3>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Industry Applications */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <div className="inline-block bg-brand-orange/10 text-brand-orange px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                            Applications
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-black text-brand-slate mb-4">
                            Industry Solutions
                        </h2>
                        <p className="text-lg text-brand-gray max-w-2xl mx-auto">
                            Serving diverse industries with specialized 3D printing solutions
                        </p>
                    </div>

                    <div className="grid md:grid-cols-4 gap-6">
                        {projectShowcase.map((project, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: index * 0.05 }}
                                viewport={{ once: true }}
                                className="group relative rounded-xl overflow-hidden aspect-square"
                            >
                                <img
                                    src={project.src}
                                    alt={project.category}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-brand-slate/90 to-transparent flex items-end p-6">
                                    <h3 className="text-white font-black text-lg">
                                        {project.category}
                                    </h3>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <WhyChooseUs />
        </div>
    );
};

export default ServicesPage;
