import React from 'react';
import { Twitter, Linkedin, Instagram, Mail } from 'lucide-react';
import logo from '../assets/logo.png';

const Footer = () => {
    return (
        <footer className="bg-brand-slate text-white pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid md:grid-cols-4 gap-12 mb-12">
                    {/* Company Info */}
                    <div className="md:col-span-2">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="relative">
                                <div className="absolute inset-0 bg-gradient-to-br from-brand-orange/20 to-white/20 rounded-full blur-sm"></div>
                                <div className="relative bg-white rounded-full p-1 shadow-lg">
                                    <img src={logo} alt="Logo" className="h-10 w-10 object-contain rounded-full" />
                                </div>
                            </div>
                            <span className="text-xl font-black">THE 3D PRINTING COMPANY</span>
                        </div>
                        <p className="text-slate-300 mb-6 max-w-md">
                            Professional 3D printing and additive manufacturing services for businesses. ISO certified quality you can trust.
                        </p>
                        <div className="flex gap-4">
                            {[Twitter, Linkedin, Instagram, Mail].map((Icon, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-orange transition-all"
                                >
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-bold text-lg mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            {['Services', 'Gallery', 'Process', 'Contact'].map(link => (
                                <li key={link}>
                                    <a href={`#${link.toLowerCase()}`} className="text-slate-300 hover:text-brand-orange transition-colors">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-bold text-lg mb-4">Contact</h4>
                        <ul className="space-y-2 text-slate-300">
                            <li>Sector 63, Noida</li>
                            <li>UP 201301, India</li>
                            <li className="pt-2">info@3dprinting.com</li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-slate-400 text-sm">
                        © 2026 The 3D Printing Company. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-sm text-slate-400">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
