"use client";

import Image from "next/image";
import { useState, useEffect, useCallback } from "react";

import { X, ChevronLeft, ChevronRight } from "lucide-react";


export default function GallerySection() {
    const images: string[] = ["/resort.jpg", "/resort-gallery1.jpg", "/resort-gallery.jpg", "/resort-gallery2.jpg", "/resort-gallery3.jpg", "/resort-gallery5.jpg",];

    const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
    const [currentIndex, setCurrentIndex] = useState<number>(0);

    const openLightbox = (index: number): void => {
        setCurrentIndex(index);
        setLightboxOpen(true);
    };

    const closeLightbox = (): void => setLightboxOpen(false);

    const goToPrevious = useCallback(() => {
        setCurrentIndex(prev => prev === 0 ? images.length - 1 : prev - 1);
    }, [images.length]);

    const goToNext = useCallback(() => {
        setCurrentIndex(prev => prev === images.length - 1 ? 0 : prev + 1);
    }, [images.length]);

    useEffect(() => {
        const onKeyDown = (e: globalThis.KeyboardEvent) => {
            if (e.key === "Escape") closeLightbox();
            if (e.key === "ArrowLeft") goToPrevious();
            if (e.key === "ArrowRight") goToNext();
        };
        if (lightboxOpen) {
            window.addEventListener("keydown", onKeyDown);
            document.body.style.overflow = "hidden";
        }
        return () => {
            window.removeEventListener("keydown", onKeyDown);
            document.body.style.overflow = "unset";
        };
    }, [lightboxOpen, goToNext, goToPrevious]);

    return (
        <section className="py-16 bg-slate-900 px-4" id="gallery">
            <div className="max-w-5xl mx-auto">
                <h2 className="text-5xl font-semibold text-center mb-10 text-white">
                    Gallery
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {images.map((src, idx) => (
                        <div key={idx} className="relative aspect-4/3 overflow-hidden rounded-xl cursor-pointer group" onClick={() => openLightbox(idx)}>
                            <Image src={src} alt={`Resort ${idx + 1}`} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover group-hover:scale-110 transition-transform duration-300" />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                        </div>
                    ))}
                </div>
            </div>

            {lightboxOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95">
                    <button onClick={closeLightbox} className="absolute top-4 right-4 p-2 text-white hover:bg-white/10 rounded-full">
                        <X size={32} />
                    </button>

                    <button onClick={goToPrevious} className="absolute left-4 p-2 text-white hover:bg-white/10 rounded-full">
                        <ChevronLeft size={40} />
                    </button>

                    <div className="relative w-full h-full max-w-7xl max-h-[90vh] flex items-center justify-center px-16">
                        <div className="relative w-full h-full">
                            <Image src={images[currentIndex]} alt={`Resort ${currentIndex + 1}`} fill sizes="100vw" className="object-contain rounded-lg" />
                        </div>
                    </div>

                    <button onClick={goToNext} className="absolute right-4 p-2 text-white hover:bg-white/10 rounded-full">
                        <ChevronRight size={40} />
                    </button>

                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm bg-black/50 px-4 py-2 rounded-full">
                        {currentIndex + 1} / {images.length}
                    </div>

                    <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex gap-2">
                        {images.map((src, idx) => (
                            <button key={idx} onClick={() => setCurrentIndex(idx)} className={`relative w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${idx === currentIndex ? "border-white scale-110" : "border-transparent opacity-60 hover:opacity-100"}`}>
                                <Image src={src} alt={`Thumbnail ${idx + 1}`} fill sizes="64px" className="object-cover" />
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </section>
    );
};
