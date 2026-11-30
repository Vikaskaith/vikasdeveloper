
import Image from "next/image";
export default function Service() {
  return (
    <section className="section services" id="services" data-testid="services-section">
      <div className="container">
        <div className="center-head reveal">
          <span className="sub">WHAT I DO</span>
          <h2 className="title">Professional Web <i>Development Services</i></h2>
        </div>
        <div className="bento">
          
          <article className="b-card b2 reveal" data-testid="service-card-uiux">
            <div className="b-ico"><Image src="/images/wordpress.png" alt="Vikas Kaith" width={35} height={35} priority /></div>
            <h3>WordPress Development</h3>
            <p>WordPress Development Custom WordPress websites, themes, plugins, Elementor, and WooCommerce development.</p>
            <a href="#contact" className="ul-link">Explore Our Services</a>
            <span className="b-num">01</span>
        </article>
          <article className="b-card b3 reveal" data-testid="service-card-proto">
            <div className="b-ico"><Image src="/images/optimization.png" alt="Vikas Kaith" width={35} height={35} priority /></div>
            <h3> Website Optimization</h3>
            <p>Speed optimization, Core Web Vitals, SEO improvements, bug fixing, and website maintenance.</p>
            <a href="#contact" className="ul-link">Explore Our Services</a>
        <span className="b-num">02</span>
        </article>
          <article className="b-card b6 reveal" data-testid="service-card-responsive">
            <div className="b-ico"><Image src="/images/responsive.png" alt="Vikas Kaith" width={35} height={35} priority /></div>
            <h3>Responsive &amp; Mobile Design</h3>
            <p>Responsive website experiences that look great and work perfectly on every screen size, device, and platform.</p>
            <a href="#contact" className="ul-link">Explore Our Services</a>
        <span className="b-num">03</span>
        </article>
            <article className="b-card b6 reveal" data-testid="service-card-responsive">
            <div className="b-ico"><Image src="/images/software.png" alt="Vikas Kaith" width={35} height={35} priority /></div>
            <h3>Webflow &amp; Next.js Development</h3>
            <p>Fast, scalable, SEO-friendly websites and modern web applications using Next.js.</p>
            <a href="#contact" className="ul-link">Explore Our Services</a>
        <span className="b-num">04</span>
        </article>
            <article className="b-card b6 reveal" data-testid="service-card-responsive">
            <div className="b-ico"><Image src="/images/web-programming.png" alt="Vikas Kaith" width={35} height={35} priority /></div>
            <h3>Custom Website Development</h3>
            <p>Tailored website solutions using HTML, CSS, JavaScript, PHP, and modern technologies.</p>
            <a href="#contact" className="ul-link">Explore Our Services</a>
        <span className="b-num">05</span>
        </article>
                  <article className="b-card b6 reveal" data-testid="service-card-responsive">
            <div className="b-ico"><Image src="/images/ecommerce.png" alt="Vikas Kaith" width={35} height={35} priority /></div>
            <h3> E-commerce &amp; Shopify Development</h3>
            <p>Powerful online stores designed to improve user experience and increase conversions.</p>
            <a href="#contact" className="ul-link">Explore Our Services</a>
        <span className="b-num">06</span>
        </article>
        </div>
      </div>
    </section>

  );
}
