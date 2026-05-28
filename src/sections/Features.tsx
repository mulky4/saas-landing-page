import Tag from "@/components/Tag";
import FeatureCard from "@/components/FeatureCard";
import Avatar from "@/components/Avatar";
import Key from "@/components/Key";
import Image from "next/image";
import avatar1 from "@/assets/images/avatar-ashwin-santiago.jpg";
import avatar2 from "@/assets/images/avatar-lula-meyers.jpg";
import avatar3 from "@/assets/images/avatar-florence-shaw.jpg";
import avatar4 from "@/assets/images/avatar-owen-garcia.jpg";

const features = [
    "Asset Library",
    "Code Preview",
    "Flow Mode",
    "Smart Sync",
    "Auto Layout",
    "Fast Search",
    "Smart Guides",
];

export default function Features() {
    return (
        <section className="py-24" id="features">
            <div className="container mx-auto px-4">
                <div className="flex justify-center">
                    <Tag>Features</Tag>
                </div>
                <h2 className="text-6xl font-medium text-center mt-6 max-w-2xl mx-auto">
                    Where power meets <span className="text-lime-400">simplicity</span>
                </h2>

                <div className="mt-12 grid grid-cols-1 md:grid-cols-4 lg:grid-cols-3 gap-8">
                    
                    {/* Kartu 1: Real-time Collaboration */}
                    {/* Class 'group' ditambahkan agar elemen di dalamnya bisa bereaksi saat kartu ini di-hover */}
                    <FeatureCard
                        title="Real-time Collaboration"
                        description="Work together seamlessly with conflict-free team editing."
                        className="md:col-span-2 lg:col-span-1 group"
                    >
                        <div className="aspect-video flex items-center justify-center">
                            <Avatar className="z-40 border-blue-500">
                                <Image src={avatar1} alt="Avatar 1" className="rounded-full object-cover" />
                            </Avatar>
                            <Avatar className="z-30 border-indigo-500 -ml-6">
                                <Image src={avatar2} alt="Avatar 2" className="rounded-full object-cover" />
                            </Avatar>
                            <Avatar className="z-20 border-amber-500 -ml-6">
                                <Image src={avatar3} alt="Avatar 3" className="rounded-full object-cover" />
                            </Avatar>
                            <Avatar className="-ml-6 border-transparent group-hover:border-green-500 transition duration-500">
                                <div className="size-full bg-neutral-700 rounded-full inline-flex items-center justify-center gap-1">
                                    <span className="size-1.5 rounded-full bg-white inline-flex"></span>
                                    <span className="size-1.5 rounded-full bg-white inline-flex"></span>
                                    <span className="size-1.5 rounded-full bg-white inline-flex"></span>
                                </div>
                                {/* Gambar avatar 4 tembus pandang (opacity-0), muncul saat kartu di-hover */}
                                <Image src={avatar4} alt="Avatar 4" className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition duration-500 object-cover" />
                            </Avatar>
                        </div>
                    </FeatureCard>

                    {/* Kartu 2: Interactive Prototyping */}
                    <FeatureCard
                        title="Interactive Prototyping"
                        description="Engage your clients with prototypes that react to user actions."
                        className="md:col-span-2 lg:col-span-1 group"
                    >
                        <div className="aspect-video flex items-center justify-center">
                            <p className="text-4xl font-extrabold text-white/20 text-center transition duration-500 group-hover:text-white/10">
                                We&apos;ve achieved{" "}
                                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent relative">
                                    <span>incredible</span>
                                    {/* Video MP4 yang opacity-0 menjadi opacity-100 saat kartu di-hover */}
                                    <video 
                                        src="/assets/gif-incredible.mp4" 
                                        autoPlay 
                                        loop 
                                        muted 
                                        playsInline 
                                        className="absolute bottom-full left-1/2 -translate-x-1/2 rounded-2xl shadow-xl opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none w-48 max-w-none" 
                                    />
                                </span>{" "}
                                growth this year
                            </p>
                        </div>
                    </FeatureCard>

                    {/* Kartu 3: Keyboard Quick Actions */}
                    <FeatureCard
                        title="Keyboard Quick Actions"
                        description="Powerful commands to help you create designs more quickly."
                        className="md:col-span-2 md:col-start-2 lg:col-span-1 lg:col-start-auto group"
                    >
                        <div className="aspect-video flex items-center justify-center gap-4">
                            {/* Tombol akan turun (translate-y-1) dan punya outline hijau (outline-lime-400) saat kartu di-hover */}
                            <Key className="w-28 outline outline-2 outline-transparent outline-offset-4 group-hover:outline-lime-400 group-hover:translate-y-1 transition-all duration-500">shift</Key>
                            {/* Efek tombol turunnya dikasih delay 150ms biar berurutan */}
                            <Key className="outline outline-2 outline-transparent outline-offset-4 group-hover:outline-lime-400 group-hover:translate-y-1 transition-all duration-500 delay-150">alt</Key>
                            {/* Efek tombol turunnya dikasih delay 300ms biar berurutan */}
                            <Key className="outline outline-2 outline-transparent outline-offset-4 group-hover:outline-lime-400 group-hover:translate-y-1 transition-all duration-500 delay-300">C</Key>
                        </div>
                    </FeatureCard>

                </div>

                {/* Secondary Features (Pill Tags Bawah) */}
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                    {features.map((feature) => (
                        <div key={feature} className="bg-neutral-900 border border-white/10 inline-flex px-3 py-1.5 md:px-5 md:py-2 rounded-2xl gap-3 items-center hover:scale-105 transition duration-500 group cursor-default">
                            <span className="bg-lime-400 text-neutral-950 size-5 rounded-full inline-flex items-center justify-center text-xl group-hover:rotate-45 transition duration-500">
                                &#10038;
                            </span>
                            <span className="font-medium md:text-lg">{feature}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}