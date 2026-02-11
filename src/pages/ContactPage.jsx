import React from 'react';
import ContactSection from '../components/ContactSection';

const ContactPage = () => {
    return (
        <div className="pt-20">
            <ContactSection />

            {/* Map Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl lg:text-5xl font-black text-brand-slate mb-4">
                            Visit Our Facility
                        </h2>
                        <p className="text-lg text-brand-gray">
                            Come see our state-of-the-art manufacturing facility in Noida
                        </p>
                    </div>

                    <div className="bg-gray-200 rounded-2xl overflow-hidden h-96">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.0123456789!2d77.3910!3d28.6139!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM2JzUwLjAiTiA3N8KwMjMnMjcuNiJF!5e0!3m2!1sen!2sin!4v1234567890"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ContactPage;
