import { About } from "@/components/About";
import { Consultants } from "@/components/Consultants";
import { Contact } from "@/components/Contact";
import { Estate } from "@/components/Estate";
import { FloatingWhatsApp, Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Plans } from "@/components/Plans";
import { Process } from "@/components/Process";
import { Properties } from "@/components/Properties";
import { Services } from "@/components/Services";
import { Testimonials } from "@/components/Testimonials";
import { WhyUs } from "@/components/WhyUs";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <WhyUs />
        <Services />
        <Properties />
        <Estate />
        <Plans />
        <Process />
        <Testimonials />
        <Consultants />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
