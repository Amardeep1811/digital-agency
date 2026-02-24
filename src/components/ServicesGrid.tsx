"use client";

import { MonitorSmartphone, Search, Palette, BarChart3, ShieldCheck, Mail } from "lucide-react";
import ServiceCard from "./ServiceCard";
import AnimatedSection from "./AnimatedSection";

export default function ServicesGrid() {
    const services = [
        {
            title: "Web Development",
            description: "Custom, high-performance websites built with modern frameworks like Next.js and React.",
            Icon: MonitorSmartphone,
        },
        {
            title: "UI/UX Design",
            description: "User-centric designs that engage visitors and provide intuitive, seamless experiences.",
            Icon: Palette,
        },
        {
            title: "SEO Optimization",
            description: "Data-driven strategies to improve your search rankings and drive organic traffic.",
            Icon: Search,
        },
        {
            title: "Digital Strategy",
            description: "Comprehensive roadmaps to align your digital presence with your business goals.",
            Icon: BarChart3,
        },
        {
            title: "Cyber Security",
            description: "Robust security implementations to protect your digital assets and user data.",
            Icon: ShieldCheck,
        },
        {
            title: "Email Marketing",
            description: "Targeted campaigns that nurture leads and maximize customer retention.",
            Icon: Mail,
        },
    ];

    return (
        <section className="py-24 bg-gray-50 border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">Services That Drive Growth</h2>
                    <p className="text-lg text-gray-600">
                        From seamless web experiences to robust digital marketing strategies, we provide end-to-end solutions customized for your business.
                    </p>
                </AnimatedSection>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <ServiceCard
                            key={index}
                            title={service.title}
                            description={service.description}
                            Icon={service.Icon}
                            delay={index * 0.1}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
