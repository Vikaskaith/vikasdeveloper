import Image from "next/image";
export default function Testimonials() {
  return (
    <section className="section testimonials awards"  id="testimonials"  data-testid="testimonials-section">
      <div className="container">
        <div className="center-head reveal"><span className="sub">Client Stories</span><h2 className="title">Reviews &amp; <i>Testimonials</i></h2></div>
        <hr className="rule" />
        <div className="testi-grid">
          <div className="testi-score reveal">
            <h3><span className="count" data-count="4.8" data-dec="1">4.8</span>/5</h3>
            <p>Average rating from our clients</p>
             <Image
             src="/images/client-img.png"
             alt="Vikas Kaith"
             width={1000}
             height={1000}
             priority
             style={{
               width: "auto",
               height: "auto"
             }}
           /> 
            <h4>Trusted By 100+ Worldwide Web Development &amp; Customers</h4>
            <a href="#contact" className="btn-duo solid" data-testid="testi-view-all-btn"><span className="ico">↗</span><span className="lbl">Hire Me Now</span></a>
          </div>
          <div className="testi-slider reveal">
            <div className="testi-stage" id="testiStage" data-testid="testimonial-slider">
              <article className="testi-card active"><div className="quote">“</div>
                <h3>Vikas Kaith did an excellent job developing our website. His attention to detail, technical knowledge, and understanding of our requirements made the entire process smooth. The website looks professional, loads fast, and works perfectly across all devices.</h3>
                <div className="author"><Image src="/images/testimonails.png" alt="Vikas Kaith" width={64} height={64} priority /> <div><h4>Deepak </h4><span>CEO, Founder</span></div></div></article>
              <article className="testi-card">
                <div className="quote">“</div>
                <h3>Working with Vikas Kaith was a great experience. He understood our eCommerce requirements and delivered a clean, modern, and user-friendly Shopify store. His communication and problem-solving skills were impressive.</h3>
                <div className="author"><Image src="/images/testimonails.png" alt="Vikas Kaith" width={64} height={64} priority /> <div><h4>Dheeraj Kumar</h4><span>E-commerce Business Owner</span></div></div></article>
                           <article className="testi-card"><div className="quote">“</div>
                <h3>He did a wonderful job and delivered before the deadline. Also did small task task which was not a part of job description, Highly Recommended Freelancer hope to work with you Soon</h3>
                <div className="author"><Image src="/images/testimonails.png" alt="Vikas Kaith" width={64} height={64} priority /> <div>
                    <h4>Kangaroodesign</h4>
                    <span>CEO, Founder</span></div></div>
                </article>
            </div>
            <div className="testi-nav">
              <button id="prevT" aria-label="Previous" data-testid="testimonial-prev-btn">←</button>
              <span id="tCount" data-testid="testimonial-counter">01 / 03</span>
              <button id="nextT" aria-label="Next" data-testid="testimonial-next-btn">→</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
