import BookingSection from "@/components/BookingSection";
import Footer from "@/components/Footer";
import GallerySection from "@/components/GallerySection";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";


export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <HeroSection />
      <ServicesSection />
      <GallerySection />
      <BookingSection />
      <Footer />
    </main>
  );
}
