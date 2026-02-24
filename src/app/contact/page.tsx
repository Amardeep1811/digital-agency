"use client";

import { useState } from "react";
import AnimatedSection from "@/components/AnimatedSection";
import { Mail, Phone, MapPin, CheckCircle } from "lucide-react";

export default function ContactPage() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate network request
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSuccess(true);
        }, 1500);
    };

    return (
        <div className="bg-gray-50 min-h-screen">
            {/* Header */}
            <section className="py-24 bg-white border-b border-gray-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-red-50/50 rounded-full blur-3xl" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <AnimatedSection>
                        <h1 className="text-5xl font-extrabold text-gray-900 mb-6">Contact Us</h1>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            We'd love to hear from you. Whether you have a question about services, pricing, or anything else, our team is ready to answer all your questions.
                        </p>
                    </AnimatedSection>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                        {/* Left: Form area */}
                        <AnimatedSection>
                            <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-gray-100">
                                {isSuccess ? (
                                    <div className="flex flex-col items-center justify-center text-center py-16">
                                        <CheckCircle className="w-20 h-20 text-green-500 mb-6" />
                                        <h3 className="text-3xl font-bold text-gray-900 mb-4">Message Sent!</h3>
                                        <p className="text-gray-600 mb-8 max-w-sm">
                                            Thank you for reaching out. A member of our team will get back to you within 24 hours.
                                        </p>
                                        <button
                                            onClick={() => setIsSuccess(false)}
                                            className="bg-gray-100 hover:bg-gray-200 text-gray-900 font-medium px-8 py-3 rounded-xl transition-colors"
                                        >
                                            Send Another Message
                                        </button>
                                    </div>
                                ) : (
                                    <>
                                        <h3 className="text-2xl font-bold text-gray-900 mb-8">Send us a message</h3>
                                        <form onSubmit={handleSubmit} className="space-y-6">
                                            <div>
                                                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                                                <input
                                                    type="text"
                                                    id="name"
                                                    name="name"
                                                    required
                                                    className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                                                    placeholder="John Doe"
                                                />
                                            </div>
                                            <div>
                                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                                                <input
                                                    type="email"
                                                    id="email"
                                                    name="email"
                                                    required
                                                    className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                                                    placeholder="john@example.com"
                                                />
                                            </div>
                                            <div>
                                                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Your Message</label>
                                                <textarea
                                                    id="message"
                                                    name="message"
                                                    required
                                                    rows={4}
                                                    className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all resize-none"
                                                    placeholder="How can we help you?"
                                                ></textarea>
                                            </div>
                                            <button
                                                type="submit"
                                                disabled={isSubmitting}
                                                className={`w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center ${isSubmitting ? 'opacity-75 cursor-not-allowed' : ''}`}
                                            >
                                                {isSubmitting ? (
                                                    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                                ) : (
                                                    "Send Message"
                                                )}
                                            </button>
                                        </form>
                                    </>
                                )}
                            </div>
                        </AnimatedSection>

                        {/* Right: Contact Info */}
                        <AnimatedSection delay={0.2} className="flex flex-col justify-center space-y-12 lg:pl-12">
                            <div>
                                <h3 className="text-3xl font-bold text-gray-900 mb-6">Get in touch directly</h3>
                                <p className="text-lg text-gray-600 leading-relaxed max-w-md">
                                    Prefer to talk to a human? Give us a call or send an email directly. We're always here to help you navigate your digital transformation.
                                </p>
                            </div>

                            <div className="space-y-8">
                                <div className="flex items-start">
                                    <div className="bg-red-50 p-4 rounded-2xl mr-6">
                                        <MapPin className="w-8 h-8 text-red-600" />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-gray-900 mb-2">Head Office</h4>
                                        <p className="text-gray-600">123 Innovation Drive<br />Tech City, TC 90210</p>
                                    </div>
                                </div>

                                <div className="flex items-start">
                                    <div className="bg-orange-50 p-4 rounded-2xl mr-6">
                                        <Phone className="w-8 h-8 text-orange-600" />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-gray-900 mb-2">Phone</h4>
                                        <p className="text-gray-600">Mon-Fri from 9am to 6pm</p>
                                        <a href="tel:+15551234567" className="text-lg font-semibold text-orange-600 hover:text-orange-700 mt-1 inline-block">
                                            +1 (555) 123-4567
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start">
                                    <div className="bg-blue-50 p-4 rounded-2xl mr-6">
                                        <Mail className="w-8 h-8 text-blue-600" />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-gray-900 mb-2">Email</h4>
                                        <p className="text-gray-600">Our friendly team is here to help</p>
                                        <a href="mailto:hello@nexusagency.com" className="text-lg font-semibold text-blue-600 hover:text-blue-700 mt-1 inline-block">
                                            hello@nexusagency.com
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </AnimatedSection>

                    </div>
                </div>
            </section>
        </div>
    );
}
