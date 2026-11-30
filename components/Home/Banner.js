import Image from "next/image";
export default function Banner() {
  return (
    <section className="hero" data-testid="hero-section">
      <div className="hero-grid" aria-hidden="true"></div>
      <div className="hero-glow" aria-hidden="true"></div>
      <div className="container hero-inner">
        <div className="hero-left">
          <p className="hello mask"><span>Hey Hi! I'm Vikas Kaith <em className="wave">👋</em></span></p>
          <h1 className="hero-title" data-testid="hero-title">
            <span className="mask"><span>I Am Creative</span></span>
            <span className="hero-row2">
              <span className="mask"><span className="outline-text">WEB DEVELOPER &nbsp;</span></span>
            </span>
          </h1>
          <div className="hero-btns fade-up"  style={{ "--d": ".9s" }}>

 <a
  href="/images/Vikas-Kaith-CV.pdf"
  download="Vikas-Kaith-CV.pdf"
  className="btn-duo solid"
  data-testid="hero-download-cv-btn"
>
  <span className="ico">↓</span>
  <span className="lbl">Download CV</span>
</a>
            <a href="#contact" className="btn-duo outline" data-testid="hero-contact-btn"><span className="ico">↗</span><span className="lbl">Contact Me</span></a>
          </div>
          <div className="hero-meta fade-up"  style={{ "--d": "1.1s" }}>
            <div className="rating">
              <strong className="count" data-count="7.6" data-dec="1" data-testid="hero-rating">7 +</strong>
              <div className="stars">Years Experience</div>
            </div>
            <div className="founder">
              <div className="founder-head"><div><h4>DIGITAL EXPERIENCES</h4><span>THAT DRIVE GROWTH.</span></div></div>
              <p>I build modern, responsive, and high-performance websites that help businesses grow. Specializing in WordPress, Shopify, Webflow, and Next.js development, I turn ideas into powerful digital experiences.</p>
            </div>
          </div>
        </div>
        <div className="hero-right">
          <div className="badge" aria-hidden="true">
            <svg viewBox="0 0 200 200" className="badge-ring"><defs><path id="circ" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0"/></defs><text><textPath href="#circ">&nbsp; • PASSIONATE DEVELOPER • CREATIVE THINKER </textPath></text></svg>

<svg
  className="logo-mark"
  viewBox="0 0 48 48"
  aria-hidden="true"
>
  <path
    d="M17 10L4 24l13 14"
    fill="none"
    stroke="#d7ff1e"
    strokeWidth="5"
    strokeLinecap="round"
    strokeLinejoin="round"
  />

  <path
    d="M31 10l13 14-13 14"
    fill="none"
    stroke="#d7ff1e"
    strokeWidth="5"
    strokeLinecap="round"
    strokeLinejoin="round"
  />

  <path
    d="M28 6L20 42"
    fill="none"
    stroke="#d7ff1e"
    strokeWidth="4"
    strokeLinecap="round"
  />
</svg>
         </div>
          <div className="hero-photo tilt" data-testid="hero-photo">
<Image
  src="/images/banner.png"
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
          <a href="#about" className="scroll-down" data-testid="scroll-down-link">Scroll Down <span>↓</span></a>
        </div>
      </div>
    </section>
  );
}
