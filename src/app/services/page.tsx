import AnimatedSection from "@/components/AnimatedSection";
import ServicesGrid from "@/components/ServicesGrid";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
    title: "Our Services | Nexus Digital Agency",
    description: "Explore the comprehensive suite of digital services we offer.",
};

export default function ServicesPage() {
    return (
        <div className="bg-white">
            {/* Header */}
            <section className="py-24 bg-gray-50 border-b border-gray-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-red-50/50 rounded-full blur-3xl" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <AnimatedSection>
                        <h1 className="text-5xl font-extrabold text-gray-900 mb-6">Our Services</h1>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Comprehensive digital solutions tailored to elevate your brand and accelerate your growth.
                        </p>
                    </AnimatedSection>
                </div>
            </section>

            {/* Main Services Grid */}
            <ServicesGrid />

            {/* CTA Section */}
            <section className="py-24">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <AnimatedSection>
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">Ready to Transform Your Digital Presence?</h2>
                        <p className="text-lg text-gray-600 mb-10">
                            Let's discuss how our tailored services can help you achieve your business objectives. Our team of experts is ready to get started.
                        </p>
                        <Link href="/contact" className="inline-flex items-center justify-center bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all shadow-lg hover:shadow-red-600/25">
                            Get in Touch Today
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </Link>
                    </AnimatedSection>
                </div>
            </section>
        </div>
    );
}
