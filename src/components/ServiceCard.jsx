import React from 'react';
import { motion } from 'framer-motion';

const ServiceCard = ({ title, description, image, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
        >
            <div className="relative h-64 overflow-hidden">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>

            <div className="p-6">
                <h3 className="text-2xl font-black text-brand-slate mb-3 group-hover:text-brand-orange transition-colors">
                    {title}
                </h3>
                <p className="text-brand-gray leading-relaxed mb-4">
                    {description}
                </p>
                <button className="text-brand-orange font-bold text-sm hover:gap-2 flex items-center gap-1 transition-all group">
                    Learn More
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                </button>
            </div>
        </motion.div>
    );
};

export default ServiceCard;
