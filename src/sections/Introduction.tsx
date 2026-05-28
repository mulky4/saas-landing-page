'use client'; // Mendeteksi interaksi scroll dari user

import Tag from "@/components/Tag";
import { useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";

const text = `You're racing to create exceptional work, but traditional design tools slow you down with unnecessary complexity and steep learning curves.`;

// Memecah teks menjadi array kata per kata
const words = text.split(" ");

export default function Introduction() {
    // Reference untuk mendeteksi area mana yang harus di-scroll
    const scrollTarget = useRef<HTMLDivElement>(null);
    
    // Framer motion hook untuk progress scroll dari 0 (atas) sampai 1 (bawah)
    const { scrollYProgress } = useScroll({
        target: scrollTarget,
        offset: ["start end", "end end"],
    });

    const [currentWord, setCurrentWord] = useState(0);
    
    // Mengubah nilai scroll (0 - 1) menjadi index kata (0 - jumlah kata)
    const wordIndex = useTransform(scrollYProgress, [0, 1], [0, words.length]);

    // Setiap kali nilai wordIndex berubah akibat scroll, update statenya
    useEffect(() => {
        wordIndex.on("change", (latest) => {
            setCurrentWord(latest);
        });
    }, [wordIndex]);

    return (
        <section className="py-28 lg:py-40">
            <div className="container mx-auto px-4">
                {/* Posisi sticky membuat teks menempel di layar saat di-scroll */}
                <div className="sticky top-20 md:top-28 lg:top-40">
                    <div className="flex justify-center">
                        <Tag>Introducing Layers</Tag>
                    </div>
                    <div className="text-4xl md:text-6xl lg:text-7xl text-center font-medium mt-10">
                        <span>Your creative process deserves better.</span>{" "}
                        <span className="text-white/15">
                            {/* Merender kata satu per satu */}
                            {words.map((word, index) => (
                                <span
                                    key={index}
                                    className={twMerge(
                                        "transition duration-500 text-white/15",
                                        index < currentWord && "text-white" // Jika ter-scroll, warnanya jadi putih
                                    )}
                                >
                                    {word}{" "}
                                </span>
                            ))}
                        </span>
                        <span className="text-lime-400 block mt-4">
                            That&apos;s why we built Layers.
                        </span>
                    </div>
                </div>
                {/* Ruang kosong tinggi untuk "trek" saat men-scroll */}
                <div className="h-[150vh]" ref={scrollTarget}></div>
            </div>
        </section>
    );
}