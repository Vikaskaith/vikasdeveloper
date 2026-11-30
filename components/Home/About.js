import Image from "next/image";

import Reveal from "../Reveal";
import ScrubText from "./ScrubText";
export default function About() {
  return (
    <section className="section about" id="about" data-testid="about-section">
      <div className="container">
        <span className="sub reveal">About Me</span>

<Reveal as="h2" className="big-title ">
  I’m Vikas Kaith, A Passionate&nbsp;
  <Image
    src="/images/vk-border.png"
    alt="Vikas Kaith"
    width={100}
    height={100}
    priority
    style={{
      width: "120px",
      height: "auto",
      display: "inline",
    }}
  />
  <i> Web Developer </i>
    <ScrubText>
    Creating Digital Experiences That Drive Growth.
  </ScrubText>
</Reveal>

        <div className="about-grid">
          <div className="reveal">
            <div className="exp-card" data-testid="experience-card">
                             <Image
  src="/images/vk-about.png"
  alt="Vikas Kaith"
  width={1000}
  height={1000}
  priority
  style={{
    width: "100%",
    height: "auto"
  }}
/> 
            </div>
            <div className="trusted">
              <div className="trusted-avatars">
                 <Image
  src="/images/client-img.png"
  alt="Vikas Kaith"
  width={1000}
  height={1000}
  priority
  style={{
    width: "100%",
    height: "auto"
  }}
/> 
                </div>
              <div><h5>(Trusted by industry leaders)</h5><div className="stars">★★★★★</div></div>
            </div>
          </div>
          <div className="reveal">
            <p className="about-text">I'm Vikas Kaith, a web developer with 7.6 years of experience building modern, responsive, and high-performance websites. I combine creativity, technical expertise, and strategic thinking to create digital experiences that look great, work seamlessly, and help businesses grow. Every project is an opportunity to turn ideas into impactful digital solutions through clean code, thoughtful design, and user-focused development. </p><br />
            <div className="circles">
              <a href="#services" className="circle" data-testid="about-circle-uiux"><span>↓</span><h3>WordPress Development</h3></a>
              <a href="#services" className="circle up" data-testid="about-circle-proto"><span>↓</span><h3>Shopify Development</h3></a>
              <a href="#services" className="circle" data-testid="about-circle-interaction"><span>↓</span><h3>Next.js Development </h3></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
