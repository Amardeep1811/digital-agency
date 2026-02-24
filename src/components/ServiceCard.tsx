"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface ServiceCardProps {
    title: string;
    description: string;
    Icon: LucideIcon;
    delay?: number;
}

export default function ServiceCard({ title, description, Icon, delay = 0 }: ServiceCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay }}
            whileHover={{ y: -4, transition: { duration: 0.3 } }}
            whileTap={{ scale: 0.98 }}
            className="bg-white border border-gray-100 rounded-2xl p-8 hover:shadow-[0_0_30px_-5px_rgba(249,115,22,0.4)] transition-shadow duration-300"
        >
            <div className="bg-red-50 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                <Icon className="h-7 w-7 text-red-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
            <p className="text-gray-600 leading-relaxed">
                {description}
            </p>
        </motion.div>
    );
}
