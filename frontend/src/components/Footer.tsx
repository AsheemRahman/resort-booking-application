import { Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
    return (
        <footer className="mt-auto bg-linear-to-b from-slate-900 to-slate-950 border-t border-slate-800/50">
            <div className="max-w-6xl mx-auto px-6 py-12">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    {/* Brand Section */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold bg-linear-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                            Wayanad Resort
                        </h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Experience tranquility in the heart of Wayanad&apos;s lush landscapes. Your perfect escape awaits.
                        </p>
                    </div>

                    {/* Contact Section */}
                    <div className="space-y-4">
                        <h4 className="text-white font-semibold text-lg mb-4">Contact Us</h4>
                        <div className="space-y-3 text-slate-400 text-sm">
                            <a href="mailto:hello@wayanadresort.com" className="flex items-center gap-2 hover:text-emerald-400 transition-colors group">
                                <span className="w-5 h-5 flex items-center justify-center bg-slate-800 rounded group-hover:bg-emerald-500/10 transition-colors">
                                    ✉
                                </span>
                                hello@wayanadresort.com
                            </a>
                            <a href="tel:+919876543210" className="flex items-center gap-2 hover:text-emerald-400 transition-colors group">
                                <span className="w-5 h-5 flex items-center justify-center bg-slate-800 rounded group-hover:bg-emerald-500/10 transition-colors">
                                    ☎
                                </span>
                                +91 9876543210
                            </a>
                        </div>
                    </div>

                    {/* Social Links */}
                    <div className="space-y-4">
                        <h4 className="text-white font-semibold text-lg mb-4">Follow Us</h4>
                        <div className="flex gap-3">
                            <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-red-500 hover:scale-110 transition-all duration-300 text-slate-300 hover:text-white">
                                <span className="text-lg">
                                    <Instagram />
                                </span>
                            </a>
                            <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-blue-600 hover:scale-110 transition-all duration-300 text-slate-300 hover:text-white">
                                <span className="text-lg">
                                    <Facebook />
                                </span>
                            </a>
                            <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-black hover:scale-110 transition-all duration-300 text-slate-300 hover:text-white">
                                <span className="text-lg">
                                    <Twitter />
                                </span>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-slate-800/50 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
                    <p>© 2025 Wayanad Resort. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-emerald-400 transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}