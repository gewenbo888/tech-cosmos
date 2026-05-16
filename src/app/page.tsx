import { LangProvider } from "@/components/LangContext";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Pillars from "@/components/Pillars";
import PlanesMatrix from "@/components/PlanesMatrix";
import Trinity from "@/components/Trinity";
import Maturity from "@/components/Maturity";
import IntelligenceStack from "@/components/IntelligenceStack";
import Civilizations from "@/components/Civilizations";
import Units from "@/components/Units";
import FiveElements from "@/components/FiveElements";
import ThreeFlows from "@/components/ThreeFlows";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <LangProvider>
      <Header />
      <main>
        <Hero />
        <Pillars />
        <PlanesMatrix />
        <Trinity />
        <Maturity />
        <IntelligenceStack />
        <Civilizations />
        <Units />
        <FiveElements />
        <ThreeFlows />
      </main>
      <Footer />
    </LangProvider>
  );
}
