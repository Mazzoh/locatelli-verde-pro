import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ChiSonoSection from "@/components/ChiSonoSection";
import ServiziSection from "@/components/ServiziSection";
import GalleriaSection from "@/components/GalleriaSection";
import ContattiSection from "@/components/ContattiSection";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Locatelli Amedeo — Manutentore del Verde in Lombardia</title>
        <meta
          name="description"
          content="Locatelli Amedeo, manutentore del verde con oltre 20 anni di esperienza in Lombardia. Servizi di giardinaggio, potature, manutenzione giardini privati e condominiali."
        />
      </Helmet>
      <Navbar />
      <main>
        <HeroSection />
        <ChiSonoSection />
        <ServiziSection />
        <GalleriaSection />
        <ContattiSection />
      </main>
      <Footer />
    </>
  );
};

export default Index;
