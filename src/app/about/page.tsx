import AnimatedSection from "@/components/AnimatedSection";
import { Users, Target, Award } from "lucide-react";

export const metadata = {
    title: "About Us | Nexus Digital Agency",
    description: "Learn more about Nexus and our mission to elevate digital experiences.",
};

export default function AboutPage() {
    return (
        <div className="bg-white">
            {/* Header */}
            <section className="py-24 bg-gray-50 border-b border-gray-100 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 to-orange-500" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <AnimatedSection>
                        <h1 className="text-5xl font-extrabold text-gray-900 mb-6">About Nexus</h1>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            We are a team of passionate creators, strategists, and technologists dedicated to building digital experiences that drive real results.
                        </p>
                    </AnimatedSection>
                </div>
            </section>

            {/* Story Section */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <AnimatedSection className="space-y-6">
                            <h2 className="text-3xl font-bold text-gray-900">Our Story</h2>
                            <p className="text-lg text-gray-600 leading-relaxed">
                                Founded in 2026, Nexus started with a simple vision: to bridge the gap between stunning design and high-performance technology. We believe that a website should not only look beautiful but also serve as a powerful engine for business growth.
                            </p>
                            <p className="text-lg text-gray-600 leading-relaxed">
                                Over the years, we have partnered with startups, established enterprises, and everyone in between to transform their digital presence. Our holistic approach ensures that every touchpoint is optimized for user engagement and conversion.
                            </p>
                        </AnimatedSection>
                        <AnimatedSection delay={0.2}>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-red-50 p-8 rounded-3xl flex flex-col items-center justify-center text-center">
                                    <span className="text-5xl font-black text-red-600 mb-2">50+</span>
                                    <span className="text-red-900 font-medium">Projects Delivered</span>
                                </div>
                                <div className="bg-orange-50 p-8 rounded-3xl flex flex-col items-center justify-center text-center mt-8">
                                    <span className="text-5xl font-black text-orange-600 mb-2">10</span>
                                    <span className="text-orange-900 font-medium">Industry Awards</span>
                                </div>
                            </div>
                        </AnimatedSection>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-24 bg-gray-900 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection className="text-center mb-16">
                        <h2 className="text-3xl font-bold mb-4">Our Core Values</h2>
                        <p className="text-gray-400">The principles that guide everything we do.</p>
                    </AnimatedSection>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                        <AnimatedSection delay={0.1} className="flex flex-col items-center">
                            <div className="w-16 h-16 bg-red-600/20 rounded-full flex items-center justify-center mb-6">
                                <Users className="w-8 h-8 text-red-500" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Collaboration First</h3>
                            <p className="text-gray-400">We work closely with our clients, acting as an extension of their team rather than just a vendor.</p>
                        </AnimatedSection>

                        <AnimatedSection delay={0.2} className="flex flex-col items-center">
                            <div className="w-16 h-16 bg-orange-600/20 rounded-full flex items-center justify-center mb-6">
                                <Target className="w-8 h-8 text-orange-400" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Data-Driven Approach</h3>
                            <p className="text-gray-400">Every decision we make is backed by metrics and user behavior analysis to ensure optimal results.</p>
                        </AnimatedSection>

                        <AnimatedSection delay={0.3} className="flex flex-col items-center">
                            <div className="w-16 h-16 bg-blue-600/20 rounded-full flex items-center justify-center mb-6">
                                <Award className="w-8 h-8 text-blue-400" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Relentless Quality</h3>
                            <p className="text-gray-400">From code structure to pixel-perfect design, we never compromise on the quality of our deliverables.</p>
                        </AnimatedSection>
                    </div>
                </div>
            </section>
        </div>
    );
}
