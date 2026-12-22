import { About } from "@/components/About";
import { Consultants } from "@/components/Consultants";
import { Contact } from "@/components/Contact";
import { Estate } from "@/components/Estate";
import { FloatingWhatsApp, Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Plans } from "@/components/Plans";
import { Process } from "@/components/Process";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Estate />
        <Plans />
        <Process />
        <Consultants />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
