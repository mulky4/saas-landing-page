import Image from "next/image";
import logoImage from "@/assets/images/logo.svg";
import Button from "@/components/Button";

const navLinks = [
    { label: "Home", href: "#" },
    { label: "Features", href: "#features" },
    { label: "Integrations", href: "#integrations" },
    { label: "FAQs", href: "#faqs" },
];

export default function Navbar() {
    return (
        <section className="py-4 lg:py-8 fixed w-full top-0 z-50">
            <div className="container mx-auto">
                <div className="border border-white/15 rounded-full p-2 px-4 flex items-center justify-between bg-neutral-950/70 backdrop-blur">
                    {/* Bagian Logo Kiri */}
                    <div className="flex items-center">
                        <Image src={logoImage} alt="Layers logo" className="h-9 w-auto" />
                    </div>
                    
                    {/* Bagian Link Tengah (Hanya muncul di Desktop) */}
                    <div className="hidden lg:flex items-center justify-center">
                        <nav className="flex gap-6 font-medium">
                            {navLinks.map((link) => (
                                <a href={link.href} key={link.label}>
                                    {link.label}
                                </a>
                            ))}
                        </nav>
                    </div>

                    {/* Bagian Tombol Kanan */}
                    <div className="flex items-center justify-end gap-4">
                        {/* Ikon Menu Hamburger untuk Mobile */}
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="md:hidden mr-2">
                            <line x1="3" y1="12" x2="21" y2="12"></line>
                            <line x1="3" y1="6" x2="21" y2="6"></line>
                            <line x1="3" y1="18" x2="21" y2="18"></line>
                        </svg>
                        
                        {/* Tombol yang memanggil Button.tsx */}
                        <Button variant="secondary" className="hidden md:inline-flex items-center">Log In</Button>
                        <Button variant="primary" className="hidden md:inline-flex items-center">Sign Up</Button>
                    </div>
                </div>
            </div>
        </section>
    );
}