"use client";

import { motion } from "framer-motion";
import { Combine, Hexagon, Layers, Cpu, Globe, Zap } from "lucide-react";

export default function PartnerMarquee() {
    const partners = [
        { name: "TechFlow", Icon: Layers },
        { name: "GlobalNet", Icon: Globe },
        { name: "Innovate", Icon: Zap },
        { name: "NexusAI", Icon: Cpu },
        { name: "HexaCorp", Icon: Hexagon },
        { name: "CloudSync", Icon: Combine },
    ];

    // Duplicate the array to create a seamless infinite loop
    const duplicatedPartners = [...partners, ...partners];

    return (
        <div className="border-y border-gray-100 bg-white py-12 overflow-hidden flex flex-col items-center relative">
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />

            <p className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-8 text-center z-10">
                Trusted by innovative companies worldwide
            </p>

            <div className="relative w-full max-w-[100vw]">
                <motion.div
                    className="flex space-x-16 sm:space-x-24 w-max"
                    animate={{ x: [0, -1035] }} // Approximated width of one set. We'll adjust based on content
                    transition={{
                        x: {
                            repeat: Infinity,
                            repeatType: "loop",
                            duration: 30,
                            ease: "linear",
                        },
                    }}
                >
                    {duplicatedPartners.map((partner, index) => (
                        <div key={index} className="flex items-center space-x-3 text-gray-400 hover:text-gray-600 transition-colors grayscale hover:grayscale-0">
                            <partner.Icon className="h-8 w-8" />
                            <span className="text-xl font-bold tracking-tight">{partner.name}</span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
}
