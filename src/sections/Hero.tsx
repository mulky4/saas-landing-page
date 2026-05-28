'use client';

import Button from "@/components/Button";
import designExample1Image from "@/assets/images/design-example-1.png";
import designExample2Image from "@/assets/images/design-example-2.png";
import Image from "next/image";
import Pointer from "@/components/Pointer";
import { motion } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
    // Referensi untuk membatasi area geser agar gambar tidak hilang keluar layar
    const dragContainerRef = useRef(null);

    return (
        <section ref={dragContainerRef} className="py-24 overflow-x-clip mt-20">
            <div className="container relative mx-auto">
                
                {/* Kotak Desain Kiri (Bisa Digeser) */}
                <motion.div 
                    drag 
                    dragConstraints={dragContainerRef}
                    className="absolute -left-32 top-16 hidden lg:block cursor-grab active:cursor-grabbing"
                >
                    <Image src={designExample1Image} alt="Design example 1" draggable="false" />
                </motion.div>
                <div className="absolute left-56 top-96 hidden lg:block">
                    <Pointer name="Andrea" />
                </div>

                {/* Kotak Desain Kanan (Bisa Digeser) */}
                <motion.div 
                    drag 
                    dragConstraints={dragContainerRef}
                    className="absolute -right-64 -top-16 hidden lg:block cursor-grab active:cursor-grabbing"
                >
                    <Image src={designExample2Image} alt="Design example 2" draggable="false" />
                </motion.div>
                <div className="absolute right-80 -top-4 hidden lg:block">
                    <Pointer name="Brian" color="red" />
                </div>

                {/* Konten Teks Tengah */}
                <div className="flex justify-center">
                    <div className="inline-flex py-1 px-3 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full text-neutral-950 font-semibold items-center gap-1">
                        ✨ 7.5M seed round raised
                    </div>
                </div>
                <h1 className="text-6xl md:text-7xl lg:text-8xl font-medium text-center mt-6">
                    Impactful design, created effortlessly
                </h1>
                <p className="text-center text-xl text-white/50 mt-8 max-w-2xl mx-auto">
                    Design tools shouldn&apos;t slow you down. Layers combines powerful features with an intuitive interface that keeps you in your creative flow.
                </p>
                
                {/* Form Email */}
                <form className="flex border border-white/15 rounded-full p-2 mt-8 max-w-lg mx-auto">
                    <input type="email" placeholder="Enter your email" className="bg-transparent px-4 md:flex-1 w-full outline-none" />
                    <Button type="submit" variant="primary" size="sm" className="whitespace-nowrap">Sign Up</Button>
                </form>

            </div>
        </section>
    );
}