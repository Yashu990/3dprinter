import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Award, Zap } from 'lucide-react';

const Stats = () => {
    const stats = [
        {
            icon: TrendingUp,
            number: "500+",
            label: "Projects Completed",
            color: "text-brand-orange"
        },
        {
            icon: Users,
            number: "200+",
            label: "Happy Clients",
            color: "text-blue-600"
        },
        {
            icon: Award,
            number: "15+",
            label: "Years Experience",
            color: "text-green-600"
        },
        {
            icon: Zap,
            number: "48h",
            label: "Average Turnaround",
            color: "text-purple-600"
        }
    ];

    return (
        <section className="py-12 bg-brand-slate text-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0" style={{
                    backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                    backgroundSize: '50px 50px'
                }}></div>
            </div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
                <div className="text-center mb-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl lg:text-4xl font-black mb-3">
                            Proven Track Record
                        </h2>
                        <p className="text-slate-300 text-base max-w-2xl mx-auto">
                            Numbers that speak to our commitment to excellence
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.1,
                                type: "spring",
                                stiffness: 100
                            }}
                            viewport={{ once: true }}
                            className="text-center group"
                        >
                            <div className="w-14 h-14 md:w-16 md:h-16 mx-auto mb-3 md:mb-4 bg-white/10 rounded-2xl flex items-center justify-center group-hover:bg-brand-orange transition-all duration-300 group-hover:scale-110">
                                <stat.icon className={`w-7 h-7 md:w-8 md:h-8 ${stat.color} group-hover:text-white transition-colors`} />
                            </div>
                            <motion.div
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ duration: 0.8, delay: index * 0.1 + 0.3 }}
                                viewport={{ once: true }}
                                className="text-3xl md:text-4xl font-black mb-1"
                            >
                                {stat.number}
                            </motion.div>
                            <div className="text-slate-300 font-semibold text-xs md:text-sm">
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;
