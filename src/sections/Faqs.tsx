'use client';

import Tag from "@/components/Tag";
import { useState } from "react";
import { twMerge } from "tailwind-merge";
import { AnimatePresence, motion } from "framer-motion";

const faqs = [
    {
        question: "How is Layers different from other design tools?",
        answer: "Unlike traditional design tools, Layers prioritizes speed and simplicity without sacrificing power. Our intelligent interface adapts to your workflow, reducing clicks and keeping you in your creative flow.",
    },
    {
        question: "Is there a learning curve?",
        answer: "Layers is designed to feel intuitive from day one. Most designers are productive within hours, not weeks. We also provide interactive tutorials and comprehensive documentation to help you get started.",
    },
    {
        question: "How do you handle version control?",
        answer: "Every change in Layers is automatically saved and versioned. You can review history, restore previous versions, and create named versions for important milestones.",
    },
    {
        question: "Can I work offline?",
        answer: "Yes! Layers includes a robust offline mode. Changes sync automatically when you're back online, so you can keep working anywhere.",
    },
    {
        question: "How does Layers handle collaboration?",
        answer: "Layers is built for collaboration. You can invite team members to your projects, share feedback, and work together in real-time.",
    },
];

export default function Faqs() {
    const [selectedIndex, setSelectedIndex] = useState(0);

    return (
        <section className="py-24" id="faqs">
            <div className="container mx-auto px-4">
                <div className="flex justify-center">
                    <Tag>FAQs</Tag>
                </div>
                <h2 className="text-5xl md:text-6xl font-medium text-center mt-6 max-w-2xl mx-auto">
                    Questions? We&apos;ve got <span className="text-lime-400">answers</span>
                </h2>
                
                <div className="mt-12 flex flex-col gap-4 max-w-3xl mx-auto">
                    {faqs.map((faq, index) => (
                        <div 
                            key={faq.question} 
                            onClick={() => setSelectedIndex(index)} 
                            className="bg-neutral-900 border border-white/10 rounded-2xl p-6 cursor-pointer"
                        >
                            <div className="flex justify-between items-center">
                                <h3 className="font-medium text-lg md:text-xl">{faq.question}</h3>
                                <div className={twMerge(
                                    "size-8 md:size-10 rounded-full border border-white/20 flex items-center justify-center shrink-0 transition-transform duration-300", 
                                    selectedIndex === index && "rotate-45"
                                )}>
                                    <span className="text-lime-400 text-2xl font-light">+</span>
                                </div>
                            </div>
                            
                            {/* Membungkus jawaban dengan AnimatePresence agar bisa transisi saat keluar masuk layar */}
                            <AnimatePresence>
                                {selectedIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, marginTop: 0 }}
                                        animate={{ height: "auto", marginTop: 24 }}
                                        exit={{ height: 0, marginTop: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <p className="text-white/50">{faq.answer}</p>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}