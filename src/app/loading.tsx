'use client';

import { motion, Variants } from 'framer-motion';

export default function Loading() {
    const containerVariants: Variants = {
        initial: {},
        animate: {
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const ballVariants: Variants = {
        initial: {
            y: -30,
            opacity: 0,
        },
        animate: {
            y: [-30, 0, -15, 0],
            opacity: [0, 1, 1, 0],
            transition: {
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeInOut',
            },
        },
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center">
            <motion.div
                className="flex space-x-3 mb-6"
                variants={containerVariants}
                initial="initial"
                animate="animate"
            >
                {[0, 1, 2].map((index) => (
                    <motion.div
                        key={index}
                        variants={ballVariants}
                        className="w-4 h-4 bg-red-600 rounded-full"
                    />
                ))}
            </motion.div>

            <motion.p
                initial={{ opacity: 0.4 }}
                animate={{ opacity: 1 }}
                transition={{
                    duration: 0.8,
                    repeat: Infinity,
                    repeatType: 'reverse',
                    ease: 'easeInOut',
                }}
                className="text-slate-800 tracking-widest uppercase text-sm font-medium"
            >
                LOADING
            </motion.p>
        </div>
    );
}
