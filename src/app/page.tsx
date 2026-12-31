import { About } from "@/components/About";
import { BlogPreview } from "@/components/BlogPreview";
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
import { getPublicPlans, getPublicTestimonials, getPublishedPosts } from "@/lib/content";

export default async function Home() {
  const [plans, feedback, posts] = await Promise.all([
    getPublicPlans(),
    getPublicTestimonials(),
    getPublishedPosts(3),
  ]);

  return (
    <>
      <Header />
      <main>
        <Hero plans={plans} />
        <About />
        <WhyUs />
        <Services />
        <Properties />
        <Estate />
        <Plans plans={plans} />
        <Process />
        <Testimonials items={feedback} />
        <BlogPreview posts={posts} />
        <Consultants />
        <Contact plans={plans} />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
