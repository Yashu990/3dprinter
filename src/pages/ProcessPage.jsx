import React from 'react';
import ProcessSteps from '../components/ProcessSteps';

const ProcessPage = () => {
    return (
        <div className="pt-20">
            <ProcessSteps />

            {/* Additional Process Details */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl lg:text-5xl font-black text-brand-slate mb-6">
                            How We Work
                        </h2>
                        <p className="text-lg text-brand-gray max-w-3xl mx-auto">
                            Our streamlined process ensures quality, speed, and precision in every project.
                            From initial consultation to final delivery, we maintain the highest standards of excellence.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12">
                        <div className="bg-gradient-to-br from-slate-50 to-white p-8 rounded-2xl border border-gray-200">
                            <h3 className="text-2xl font-black text-brand-slate mb-4">Quality Assurance</h3>
                            <p className="text-brand-gray leading-relaxed">
                                Every project undergoes rigorous quality checks at multiple stages. Our ISO 9001:2015
                                certified processes ensure consistent, reliable results that meet or exceed industry standards.
                            </p>
                        </div>

                        <div className="bg-gradient-to-br from-slate-50 to-white p-8 rounded-2xl border border-gray-200">
                            <h3 className="text-2xl font-black text-brand-slate mb-4">Fast Turnaround</h3>
                            <p className="text-brand-gray leading-relaxed">
                                Our optimized workflows and state-of-the-art equipment enable us to deliver most projects
                                within 48 hours, without compromising on quality or precision.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ProcessPage;
