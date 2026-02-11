import React from 'react';
import { motion } from 'framer-motion';
import printing from '../assets/printing.png';
import repair from '../assets/repair.png';
import filament from '../assets/filament.png';
import gallery1 from '../assets/gallery-1.png';
import gallery2 from '../assets/gallery-2.png';
import gallery3 from '../assets/gallery-3.png';
import heroPrinter from '../assets/hero-printer.png';

const ServiceCard = ({ title, description, image, features, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
        >
            <div className="relative h-72 overflow-hidden bg-gradient-to-br from-slate-100 to-slate-50">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

                {/* Floating Badge */}
                <div className="absolute top-4 right-4 bg-brand-orange text-white px-3 py-1 rounded-full text-xs font-bold">
                    Popular
                </div>
            </div>

            <div className="p-8">
                <h3 className="text-2xl font-black text-brand-slate mb-4 group-hover:text-brand-orange transition-colors">
                    {title}
                </h3>
                <p className="text-brand-gray leading-relaxed mb-6">
                    {description}
                </p>

                {/* Features List */}
                <ul className="space-y-2 mb-6">
                    {features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-brand-gray">
                            <span className="w-1.5 h-1.5 bg-brand-orange rounded-full"></span>
                            {feature}
                        </li>
                    ))}
                </ul>

                <button className="w-full bg-brand-orange/10 text-brand-orange py-3 rounded-lg font-bold hover:bg-brand-orange hover:text-white transition-all">
                    Learn More
                </button>
            </div>
        </motion.div>
    );
};

const Services = () => {
    const services = [
        {
            title: "3D Printing Services",
            description: "Professional additive manufacturing with cutting-edge FDM, SLA, and SLS technologies for rapid prototyping and production.",
            image: printing,
            features: [
                "FDM, SLA, SLS Technologies",
                "50+ Material Options",
                "Large Format up to 1000mm³",
                "24-48 Hour Turnaround"
            ]
        },
        {
            title: "3D Printer Repair & Maintenance",
            description: "Expert repair, calibration, and maintenance services for all major 3D printer brands to keep your equipment running optimally.",
            image: repair,
            features: [
                "All Major Brands Supported",
                "On-Site & Remote Support",
                "Preventive Maintenance Plans",
                "Genuine Parts & Upgrades"
            ]
        },
        {
            title: "Premium Filament Supply",
            description: "High-quality 3D printing filaments and materials sourced from leading manufacturers worldwide for consistent results.",
            image: filament,
            features: [
                "PLA, ABS, PETG, Nylon & More",
                "Engineering-Grade Materials",
                "Bulk Pricing Available",
                "Quality Certified Materials"
            ]
        }
    ];

    return (
        <section id="services" className="py-20 bg-gradient-to-br from-slate-50 to-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-block bg-brand-orange/10 text-brand-orange px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                        Our Services
                    </div>
                    <h2 className="text-4xl lg:text-5xl font-black text-brand-slate mb-4">
                        Professional 3D Printing Solutions
                    </h2>
                    <p className="text-lg text-brand-gray max-w-2xl mx-auto">
                        End-to-end manufacturing solutions for businesses of all sizes
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid md:grid-cols-3 gap-8 mb-16">
                    {services.map((service, index) => (
                        <ServiceCard
                            key={index}
                            index={index}
                            {...service}
                        />
                    ))}
                </div>

                {/* Additional Service Showcase */}
                <div className="grid md:grid-cols-3 gap-6">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className="relative h-64 rounded-xl overflow-hidden group"
                    >
                        <img src={gallery1} alt="Service 1" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                            <div>
                                <h3 className="text-white font-black text-xl mb-1">Rapid Prototyping</h3>
                                <p className="text-white/80 text-sm">Fast iteration cycles</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        viewport={{ once: true }}
                        className="relative h-64 rounded-xl overflow-hidden group"
                    >
                        <img src={gallery2} alt="Service 2" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                            <div>
                                <h3 className="text-white font-black text-xl mb-1">Production Runs</h3>
                                <p className="text-white/80 text-sm">Scalable manufacturing</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="relative h-64 rounded-xl overflow-hidden group"
                    >
                        <img src={gallery3} alt="Service 3" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                            <div>
                                <h3 className="text-white font-black text-xl mb-1">Custom Solutions</h3>
                                <p className="text-white/80 text-sm">Tailored to your needs</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Services;
