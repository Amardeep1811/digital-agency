import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="text-2xl font-bold tracking-tighter text-white mb-6 inline-block">
                            Nexus<span className="text-red-600">.</span>
                        </Link>
                        <p className="text-gray-400 leading-relaxed mb-6">
                            We build digital experiences that elevate your brand and drive measurable growth.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter className="h-5 w-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook className="h-5 w-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram className="h-5 w-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Linkedin className="h-5 w-5" /></a>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Quick Links</h3>
                        <ul className="space-y-4">
                            <li><Link href="/" className="hover:text-red-500 transition-colors">Home</Link></li>
                            <li><Link href="/about" className="hover:text-red-500 transition-colors">About Us</Link></li>
                            <li><Link href="/services" className="hover:text-red-500 transition-colors">Services</Link></li>
                            <li><Link href="/contact" className="hover:text-red-500 transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Services</h3>
                        <ul className="space-y-4">
                            <li><span className="hover:text-red-500 transition-colors cursor-pointer">Web Development</span></li>
                            <li><span className="hover:text-red-500 transition-colors cursor-pointer">UI/UX Design</span></li>
                            <li><span className="hover:text-red-500 transition-colors cursor-pointer">Brand Strategy</span></li>
                            <li><span className="hover:text-red-500 transition-colors cursor-pointer">Digital Marketing</span></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start">
                                <MapPin className="h-5 w-5 mr-3 text-red-500 flex-shrink-0 mt-0.5" />
                                <span>123 Innovation Drive, Tech City, TC 90210</span>
                            </li>
                            <li className="flex items-center">
                                <Phone className="h-5 w-5 mr-3 text-red-500 flex-shrink-0" />
                                <span>+1 (555) 123-4567</span>
                            </li>
                            <li className="flex items-center">
                                <Mail className="h-5 w-5 mr-3 text-red-500 flex-shrink-0" />
                                <span>hello@nexusagency.com</span>
                            </li>
                        </ul>
                    </div>

                </div>

                <div className="border-t border-gray-800 mt-16 pt-8 text-center text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} Nexus Digital Agency. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
