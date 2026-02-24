"use client";

import AnimatedSection from "./AnimatedSection";
import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

export default function Testimonials() {
    const testimonials = [
        {
            name: "Sarah Jenkins",
            role: "CEO, TechNova Startups",
            content: "Nexus transformed our online presence. Our conversion rate doubled within the first three months of launching the new site.",
            rating: 5,
        },
        {
            name: "Marcus Rodriguez",
            role: "Marketing Director, Horizon Groups",
            content: "The attention to detail and creative prowess of the team is unmatched. Highly recommend for any serious brand overhaul.",
            rating: 5,
        },
        {
            name: "Emily Chen",
            role: "Founder, Bloom E-Commerce",
            content: "Professional, incredibly responsive, and they delivered a beautifully animated website that outshines all our competitors.",
            rating: 5,
        },
    ];

    return (
        <section className="py-24 bg-white relative overflow-hidden">
            {/* Decorative background */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2">
                <div className="w-96 h-96 rounded-full bg-orange-50/60 blur-3xl" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">Client Testimonials</h2>
                    <p className="text-lg text-gray-600">
                        Don't just take our word for it. Here's what our partners have to say about working with Nexus.
                    </p>
                </AnimatedSection>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95, y: 30 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.15 }}
                            className="bg-gray-50 rounded-2xl p-8 border border-gray-100 flex flex-col relative"
                        >
                            <Quote className="absolute top-6 right-6 h-10 w-10 text-gray-200" />
                            <div className="flex space-x-1 mb-6">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} className="h-5 w-5 fill-red-500 text-red-500" />
                                ))}
                            </div>
                            <p className="text-gray-700 italic flex-grow mb-8 leading-relaxed">
                                "{testimonial.content}"
                            </p>
                            <div>
                                <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                                <p className="text-sm text-gray-500">{testimonial.role}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
