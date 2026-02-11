import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
    const testimonials = [
        {
            name: "Industrial Systems Ltd.",
            role: "Procurement Lead",
            content: "The level of technical consistency at The 3D Printing Company is unparalleled. Their facility handles our complex aerospace housings with high precision.",
            rating: 5,
            image: "https://ui-avatars.com/api/?name=Industrial+Systems&background=F37021&color=fff&size=80&bold=true"
        },
        {
            name: "Bio-Med Lab",
            role: "R&D Director",
            content: "Integrating their additive manufacturing workflows has drastically reduced our prototyping cycles. Highly professional engineering team.",
            rating: 5,
            image: "https://ui-avatars.com/api/?name=Bio+Med&background=0F172A&color=fff&size=80&bold=true"
        },
        {
            name: "Elite Tech NCR",
            role: "Chief Engineer",
            content: "Strategic machine restoration was handled with expert diagnostics. Their technical support is essential for our high-volume production lines.",
            rating: 5,
            image: "https://ui-avatars.com/api/?name=Elite+Tech&background=F37021&color=fff&size=80&bold=true"
        }
    ];

    return (
        <section className="py-20 bg-gradient-to-br from-slate-50 to-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="text-center mb-16">
                    <div className="inline-block bg-brand-orange/10 text-brand-orange px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                        Client Testimonials
                    </div>
                    <h2 className="text-4xl lg:text-5xl font-black text-brand-slate mb-4">
                        Trusted by Industry Leaders
                    </h2>
                    <p className="text-lg text-brand-gray max-w-2xl mx-auto">
                        See what our enterprise clients say about our services
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.15 }}
                            viewport={{ once: true }}
                            className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
                        >
                            <Quote className="w-10 h-10 text-brand-orange/20 mb-4" />

                            <div className="flex gap-1 mb-4">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} className="w-4 h-4 text-brand-orange fill-brand-orange" />
                                ))}
                            </div>

                            <p className="text-brand-slate italic mb-6 leading-relaxed">
                                "{testimonial.content}"
                            </p>

                            <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
                                <img
                                    src={testimonial.image}
                                    alt={testimonial.name}
                                    className="w-12 h-12 rounded-full"
                                />
                                <div>
                                    <h4 className="font-black text-brand-slate text-sm">
                                        {testimonial.name}
                                    </h4>
                                    <p className="text-xs text-brand-gray font-semibold">
                                        {testimonial.role}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
