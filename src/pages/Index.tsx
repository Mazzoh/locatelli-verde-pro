import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ChiSonoSection from "@/components/ChiSonoSection";
import ServiziSection from "@/components/ServiziSection";
import GalleriaSection from "@/components/GalleriaSection";
import TestimonianzeSection from "@/components/TestimonianzeSection";
import ContattiSection from "@/components/ContattiSection";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    document.title = "Locatelli Amedeo — Manutentore del Verde in Lombardia";
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ChiSonoSection />
        <ServiziSection />
        <GalleriaSection />
        <TestimonianzeSection />
        <ContattiSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
};

export default Index;
