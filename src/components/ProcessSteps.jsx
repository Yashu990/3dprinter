import React from 'react';
import { motion } from 'framer-motion';

const ProcessSteps = () => {
    const steps = [
        {
            number: "01",
            title: "Submit Design",
            description: "Upload your CAD files or share your requirements"
        },
        {
            number: "02",
            title: "Get Quote",
            description: "Receive detailed pricing within 24 hours"
        },
        {
            number: "03",
            title: "Production",
            description: "We manufacture with precision and quality"
        },
        {
            number: "04",
            title: "Delivery",
            description: "Fast shipping to your location"
        }
    ];

    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="text-center mb-16">
                    <div className="inline-block bg-brand-orange/10 text-brand-orange px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                        Our Process
                    </div>
                    <h2 className="text-4xl lg:text-5xl font-black text-brand-slate mb-4">
                        Simple & Streamlined
                    </h2>
                </div>

                <div className="grid md:grid-cols-4 gap-8">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="relative text-center"
                        >
                            <div className="text-6xl font-black text-brand-orange/20 mb-4">
                                {step.number}
                            </div>
                            <h3 className="text-xl font-black text-brand-slate mb-2">
                                {step.title}
                            </h3>
                            <p className="text-brand-gray">
                                {step.description}
                            </p>

                            {index < steps.length - 1 && (
                                <div className="hidden md:block absolute top-12 left-full w-full h-0.5 bg-brand-orange/20 -translate-x-1/2"></div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProcessSteps;
