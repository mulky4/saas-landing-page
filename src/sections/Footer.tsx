import Image from "next/image";
import logoImage from "@/assets/images/logo.svg";

const footerLinks = [
    { href: "#", label: "Contact" },
    { href: "#", label: "Privacy Policy" },
    { href: "#", label: "Terms & Conditions" },
];

export default function Footer() {
    return (
        <footer className="py-16 border-t border-white/10 mt-12">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex items-center">
                        <Image src={logoImage} alt="Layers logo" className="h-8 w-auto" />
                    </div>
                    <nav className="flex gap-6 md:gap-8">
                        {footerLinks.map((link) => (
                            <a href={link.href} key={link.label} className="text-white/50 hover:text-white transition">
                                {link.label}
                            </a>
                        ))}
                    </nav>
                </div>
            </div>
        </footer>
    );
}