
"use client";
const works = [
  ["/images/frame-1.jpg", "HTML Landing Page", "Real estate"],
  ["/images/frame-2.jpg", "Wordpress Website", "West Hollywood Locksmith"],
  ["/images/frame-3.png", "Wordpress Landing Page", "Locksmith Los Angeles"],
  ["/images/Frame-1.jpg", "Web Design", "Laptop PSD showcase"],
];

export default function Works() {
  const allWorks = [...works, ...works, ...works];

  return (
    <section className="section works" id="works" data-testid="works-section">
      <h2 className="works-bg" aria-hidden="true">
        WORKS
      </h2>

      <div className="works-viewport">
        <div className="works-track" id="worksTrack">
          {allWorks.map((w, i) => (
            <a
              href="#contact"
              className="work"
              data-testid={`work-card-${i}`}
              key={`${w[0]}-${i}`}
            >
              <div className="work-img">
                <img src={w[0]} alt={w[2]} />
              </div>

              <div className="work-info">
                <div>
                  <span className="w-sub">— {w[1]}</span>
                  <h3>{w[2]}</h3>
                </div>

                <span className="w-arrow">↘</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
