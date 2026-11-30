import Image from "next/image";

import Banner from "../components/Home/Banner";
import Marquee from "../components/Home/Marquee";
import About from "../components/Home/About";
import Service from "../components/Service";
import Skills from "../components/Skills";
import Works from "../components/Works";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contact";
export default function Home() {
  return (
  <main id="top">
    <Banner />
    <Marquee />
    <About />
    <Service />
    <Skills />
    <Works />
    <Testimonials />
    <Contact />
  </main>
  );
}
