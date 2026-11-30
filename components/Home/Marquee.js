
export default function Marquee() {
  return (
<section className="marquee" aria-label="Brands" data-testid="brand-marquee">
      <div className="marquee-track">
        <div className="marquee-set">
          <span className="m-item"><i>✦</i>Web Development</span><span className="m-item"><i>✦</i>WordPress</span><span className="m-item"><i>✦</i>Shopify</span><span className="m-item"><i>✦</i>Webflow</span><span className="m-item"><i>✦</i>Web Design</span><span className="m-item"><i>✦</i>Product Strategy</span>
        </div>
        <div className="marquee-set" aria-hidden="true">
          <span className="m-item"><i>✦</i>Web Development</span><span className="m-item"><i>✦</i>WordPress</span><span className="m-item"><i>✦</i>Shopify</span><span className="m-item"><i>✦</i>Webflow</span><span className="m-item"><i>✦</i>Web Design</span><span className="m-item"><i>✦</i>Product Strategy</span>
        </div>
      </div>
    </section>
  );
}
