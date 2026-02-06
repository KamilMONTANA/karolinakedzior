import dynamic from "next/dynamic";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ValuesMarquee from "@/components/ValuesMarquee";

import Methodology from "@/components/Methodology";
import Workshops from "@/components/Workshops";
import Safety from "@/components/Safety";
import News from "@/components/News";
import Partners from "@/components/Partners";
const Contact = dynamic(() => import("@/components/Contact"));

export default function Home() {
  return (
    <>
      <Hero />
      <ValuesMarquee />
      <About />
      <Methodology />
      <Workshops />
      <Safety />
      <Partners />
      <News />
      <Contact />
    </>
  );
}
