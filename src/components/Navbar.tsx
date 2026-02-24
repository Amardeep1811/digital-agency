"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 transition-all">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">

                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link href="/" className="text-2xl font-bold tracking-tighter text-gray-900">
                            Nexus<span className="text-red-600">.</span>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8 items-center">
                        <Link href="/" className="text-gray-600 hover:text-red-600 font-medium transition-colors">Home</Link>
                        <Link href="/about" className="text-gray-600 hover:text-red-600 font-medium transition-colors">About Us</Link>
                        <Link href="/services" className="text-gray-600 hover:text-red-600 font-medium transition-colors">Services</Link>
                        <Link href="/contact" className="text-gray-600 hover:text-red-600 font-medium transition-colors">Contact</Link>
                    </div>

                    {/* CTA */}
                    <div className="hidden md:flex items-center">
                        <Link href="/contact" className="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-xl font-medium transition-all shadow-md hover:shadow-lg">
                            Get a Quote
                        </Link>
                    </div>

                    {/* Mobile menu button */}
                    <div className="flex items-center md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-600 hover:text-gray-900 focus:outline-none"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>

                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 shadow-xl">
                    <div className="px-4 pt-2 pb-6 space-y-1 sm:px-3 flex flex-col items-center">
                        <Link onClick={() => setIsOpen(false)} href="/" className="block px-3 py-2 text-base font-medium text-gray-900 hover:text-red-600">Home</Link>
                        <Link onClick={() => setIsOpen(false)} href="/about" className="block px-3 py-2 text-base font-medium text-gray-900 hover:text-red-600">About Us</Link>
                        <Link onClick={() => setIsOpen(false)} href="/services" className="block px-3 py-2 text-base font-medium text-gray-900 hover:text-red-600">Services</Link>
                        <Link onClick={() => setIsOpen(false)} href="/contact" className="block px-3 py-2 text-base font-medium text-gray-900 hover:text-red-600">Contact</Link>
                        <Link onClick={() => setIsOpen(false)} href="/contact" className="mt-4 w-full text-center bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-medium transition-all">
                            Get a Quote
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
}
