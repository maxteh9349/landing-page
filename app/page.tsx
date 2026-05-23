import { getContent } from "@/lib/content";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export const dynamic = "force-dynamic";

export default async function Home() {
  const content = await getContent();

  return (
    <>
      <Navbar brand={content.brand} />
      <main>
        <Hero content={content.hero} />
        <Services services={content.services} />
        <WhyUs content={content.whyUs} />
        <Testimonials testimonials={content.testimonials} />
        <Contact content={content.contact} />
      </main>
      <Footer brand={content.brand} footer={content.footer} contact={content.contact} />
    </>
  );
}
