"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function HeroSection() {
    return (
        <section className="relative overflow-hidden bg-slate-50 pt-24 pb-32 lg:pt-36 lg:pb-40">
            {/* Abstract Floating Geometry Background Layer */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                {/* Big background glow */}
                <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] rounded-full bg-red-50/50 blur-3xl opacity-60" />

                {/* Faint Dot Grid Pattern */}
                <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="dotGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                            <circle cx="2" cy="2" r="2" fill="currentColor" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#dotGrid)" />
                </svg>

                {/* Rotated Orange Pill */}
                <motion.div
                    animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-20 left-10 w-28 h-10 bg-orange-400/20 rounded-full rotate-[-15deg] hidden md:block"
                />

                {/* Hollow Circle with Orange Border */}
                <motion.div
                    animate={{ y: [0, -15, 0], rotate: [0, -5, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-40 right-1/4 w-16 h-16 border-[3px] border-orange-400/30 rounded-full hidden lg:block"
                />

                {/* Small Yellow Triangle */}
                <motion.div
                    animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-32 left-1/4 w-0 h-0 border-l-[12px] border-l-transparent border-t-[20px] border-t-yellow-400/40 border-r-[12px] border-r-transparent hidden md:block"
                />

                {/* Floating Red Square */}
                <motion.div
                    animate={{ y: [0, -15, 0], rotate: [0, -10, 0] }}
                    transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-20 right-20 w-8 h-8 bg-red-400/20 rounded-lg rotate-[10deg] hidden md:block"
                />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">

                    {/* Left Side: Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="max-w-2xl"
                    >
                        <div className="inline-flex items-center space-x-2 bg-red-50 text-red-600 px-4 py-2 rounded-full font-medium text-sm mb-6 border border-red-100">
                            <Sparkles className="w-4 h-4" />
                            <span>Award-Winning Digital Agency</span>
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-gray-900 mb-6 leading-[1.1]">
                            We Craft Digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-500">Masterpieces</span>
                        </h1>
                        <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-xl">
                            Transform your brand with cutting-edge web design, strategic digital marketing, and unparalleled user experiences that drive real business growth.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link href="/contact" className="inline-flex items-center justify-center bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all shadow-lg hover:shadow-red-600/25 group">
                                Start Your Project
                                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link href="/services" className="inline-flex items-center justify-center bg-white border-2 border-gray-200 hover:border-red-600 hover:text-red-600 text-gray-900 px-8 py-4 rounded-xl font-semibold text-lg transition-all">
                                Our Services
                            </Link>
                        </div>
                    </motion.div>

                    {/* Right Side: Illustration Placeholder */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        className="relative lg:ml-auto w-full max-w-lg aspect-square"
                    >
                        <div
                            className="absolute inset-0 bg-gradient-to-tr from-red-100 to-orange-50 transform rotate-3 scale-105"
                            style={{ borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%' }}
                        />
                        <div
                            className="absolute inset-0 bg-white shadow-2xl border border-gray-100 flex items-center justify-center overflow-hidden"
                            style={{ borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%' }}
                        >
                            <div className="w-3/4 h-3/4 bg-gray-50 rounded-2xl border border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400 p-8 text-center gap-4 relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 to-orange-500" />
                                <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center">
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                    >
                                        <Sparkles className="w-8 h-8 text-red-600" />
                                    </motion.div>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-700">Interactive Dashboard</h3>
                                    <p className="text-sm">Hero Image Placeholder</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
