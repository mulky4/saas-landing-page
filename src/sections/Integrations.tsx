'use client';

import Tag from "@/components/Tag";
import Image from "next/image";
import { motion, useAnimate } from "framer-motion";
import { useEffect, useRef, useState, Fragment } from "react";
import { twMerge } from "tailwind-merge";

// Import gambar SVG
import figmaIcon from "@/assets/images/figma-logo.svg";
import notionIcon from "@/assets/images/notion-logo.svg";
import slackIcon from "@/assets/images/slack-logo.svg";
import relumeIcon from "@/assets/images/relume-logo.svg";
import framerIcon from "@/assets/images/framer-logo.svg";
import githubIcon from "@/assets/images/github-logo.svg";

const integrations = [
    { name: "Figma", icon: figmaIcon, description: "Figma is a collaborative interface design tool." },
    { name: "Notion", icon: notionIcon, description: "Notion is an all-in-one workspace for notes and docs." },
    { name: "Slack", icon: slackIcon, description: "Slack is a powerful team communication platform." },
    { name: "Relume", icon: relumeIcon, description: "Relume is a no-code website builder and design system." },
    { name: "Framer", icon: framerIcon, description: "Framer is a professional website prototyping tool." },
    { name: "GitHub", icon: githubIcon, description: "GitHub is the leading platform for code collaboration." },
];

// Kita buat komponen pembantu khusus untuk setiap Kolom (kiri dan kanan)
export type IntegrationType = typeof integrations;

const IntegrationColumn = ({
    integrations,
    className,
    reverse,
}: {
    integrations: IntegrationType;
    className?: string;
    reverse?: boolean;
}) => {
    const [scope, animate] = useAnimate();
    const [isHovered, setIsHovered] = useState(false);
    const animation = useRef<any>(null);

    useEffect(() => {
        // Logika animasi: Jika reverse (kolom kanan), mulai dari -50% ke 0%. Jika normal (kolom kiri), 0% ke -50%
        animation.current = animate(
            scope.current,
            { y: reverse ? ["-50%", "0%"] : ["0%", "-50%"] },
            { duration: 15, ease: "linear", repeat: Infinity }
        );
    }, [animate, reverse, scope]);

    useEffect(() => {
        if (animation.current) {
            // Ubah kecepatan jadi 0.5 (pelan) kalau di-hover, kembalikan ke 1 (normal) kalau tidak
            animation.current.speed = isHovered ? 0.5 : 1;
        }
    }, [isHovered]);

    return (
        <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className={className}
        >
            <motion.div ref={scope} className="flex flex-col gap-4 pb-4">
                {/* Render 2 kali agar looping-nya tidak putus */}
                {Array.from({ length: 2 }).map((_, i) => (
                    <Fragment key={i}>
                        {integrations.map((integration) => (
                            <div 
                                key={integration.name} 
                                className="bg-neutral-900 border border-white/10 rounded-3xl p-6 flex flex-col items-center text-center"
                            >
                                <div className="size-24 rounded-full bg-neutral-800 flex items-center justify-center border border-white/10 mb-6">
                                    <Image src={integration.icon} alt={integration.name} className="size-12" />
                                </div>
                                <h3 className="text-3xl font-medium">{integration.name}</h3>
                                <p className="text-white/50 mt-2">{integration.description}</p>
                            </div>
                        ))}
                    </Fragment>
                ))}
            </motion.div>
        </div>
    );
};


export default function Integrations() {
    return (
        <section className="py-24 overflow-hidden" id="integrations">
            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    
                    {/* Teks Sebelah Kiri */}
                    <div>
                        <Tag>Integrations</Tag>
                        <h2 className="text-5xl md:text-6xl font-medium mt-6">
                            Plays well with <span className="text-lime-400">others</span>
                        </h2>
                        <p className="text-white/50 mt-4 text-lg max-w-md">
                            Layers seamlessly connects with your favorite tools, making it easy to plug into any workflow and collaborate across platforms.
                        </p>
                    </div>
                    
                    {/* Daftar Logo Animasi Sebelah Kanan */}
                    <div className="h-[400px] lg:h-[800px] mt-8 lg:mt-0 overflow-hidden grid md:grid-cols-2 gap-4 [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]">
                        {/* Kolom 1 (Kiri): Sliding ke Atas */}
                        <IntegrationColumn integrations={integrations} />
                        
                        {/* Kolom 2 (Kanan): Sliding ke Bawah. Array-nya kita reverse biar urutannya beda */}
                        <IntegrationColumn 
                            integrations={integrations.slice().reverse()} 
                            reverse 
                            className="hidden md:flex flex-col" 
                        />
                    </div>

                </div>
            </div>
        </section>
    );
}