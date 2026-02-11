import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import logo from '../assets/logo.png';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
        { name: 'Gallery', path: '/gallery' },
        { name: 'Process', path: '/process' },
        { name: 'Contact', path: '/contact' }
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <nav className={`fixed w-full z-[1000] transition-all duration-300 border-b border-gray-200 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-white py-3'}`}>
            <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-3">
                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-brand-orange/20 to-brand-slate/20 rounded-full blur-sm"></div>
                        <div className="relative bg-white rounded-full p-1 shadow-md border-2 border-gray-100">
                            <img src={logo} alt="3D Printing Company" className="h-12 w-12 object-contain rounded-full" />
                        </div>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-base font-black text-brand-slate tracking-tight leading-tight">THE 3D PRINTING COMPANY</span>
                        <span className="text-[8px] font-semibold text-brand-gray uppercase tracking-widest">Industrial Manufacturing</span>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex items-center gap-10">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            to={item.path}
                            className={`text-sm font-bold transition-colors relative group ${isActive(item.path)
                                ? 'text-brand-orange'
                                : 'text-brand-slate hover:text-brand-orange'
                                }`}
                        >
                            {item.name}
                            <span className={`absolute bottom-0 left-0 h-0.5 bg-brand-orange transition-all duration-300 ${isActive(item.path) ? 'w-full' : 'w-0 group-hover:w-full'
                                }`}></span>
                        </Link>
                    ))}
                    <Link to="/contact">
                        <button className="bg-brand-orange text-white px-8 py-3 rounded-lg font-bold text-sm hover:bg-brand-slate transition-all shadow-md hover:shadow-lg">
                            Get Quote
                        </button>
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="lg:hidden text-brand-slate"
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="lg:hidden bg-white border-t border-gray-200">
                    <div className="px-6 py-6 flex flex-col gap-4">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                to={item.path}
                                className={`text-base font-semibold ${isActive(item.path) ? 'text-brand-orange' : 'text-brand-slate'
                                    }`}
                                onClick={() => setIsOpen(false)}
                            >
                                {item.name}
                            </Link>
                        ))}
                        <Link to="/contact" onClick={() => setIsOpen(false)}>
                            <button className="bg-brand-orange text-white py-3 rounded font-bold text-sm w-full">
                                Get Quote
                            </button>
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
