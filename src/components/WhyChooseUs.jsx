import React from 'react';
import { motion } from 'framer-motion';
import { Award, Zap, Shield, Users } from 'lucide-react';

const WhyChooseUs = () => {
    const features = [
        {
            icon: Award,
            title: "ISO Certified",
            description: "Quality management system certified to ISO 9001:2015 standards"
        },
        {
            icon: Zap,
            title: "Fast Turnaround",
            description: "Most projects completed within 48 hours of approval"
        },
        {
            icon: Shield,
            title: "Quality Guarantee",
            description: "100% satisfaction guarantee on all manufacturing projects"
        },
        {
            icon: Users,
            title: "Expert Team",
            description: "Experienced engineers supporting every project"
        }
    ];

    return (
        <section className="py-20 bg-gradient-to-br from-slate-50 to-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="text-center mb-16">
                    <div className="inline-block bg-brand-orange/10 text-brand-orange px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                        Why Choose Us
                    </div>
                    <h2 className="text-4xl lg:text-5xl font-black text-brand-slate mb-4">
                        Industry-Leading Standards
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="text-center p-6 rounded-xl bg-white shadow-lg hover:shadow-xl transition-all"
                        >
                            <div className="w-16 h-16 bg-brand-orange/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                <feature.icon className="w-8 h-8 text-brand-orange" />
                            </div>
                            <h3 className="text-xl font-black text-brand-slate mb-2">
                                {feature.title}
                            </h3>
                            <p className="text-brand-gray text-sm">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
