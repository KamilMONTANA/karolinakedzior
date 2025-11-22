import Hero from "@/components/Hero";
import About from "@/components/About";
import Workshops from "@/components/Workshops";
import Methodology from "@/components/Methodology";
import Contact from "@/components/Contact";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <Testimonials />
      <About />
      <Workshops />
      <Methodology />
      <Contact />
    </>
  );
}
