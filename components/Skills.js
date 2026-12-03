import Image from "next/image";
import Reveal from "./Reveal";

export default function Skills() {
  const skills = [
    {
      image: "/images/html.png",
      alt: "HTML and CSS",
      percentage: 96,
      label: "HTML & CSS",
      bar: 96,
    },
    {
      image: "/images/figma.png",
      alt: "Figma",
      percentage: 100,
      label: "Figma to WordPress",
      bar: 98,
    },
    {
      image: "/images/webflow.png",
      alt: "Webflow",
      percentage: 90,
      label: "Webflow Development",
      bar: 90,
    },
    {
      image: "/images/th-logo1.3.png",
      alt: "Adobe XD",
      percentage: 95,
      label: "Adobe XD",
      bar: 95,
    },
    {
      image: "/images/shopify.png",
      alt: "Shopify Development",
      percentage: 100,
      label: "Shopify Development",
      bar: 100,
    },
        {
      image: "/images/js.png",
      alt: "JavaScript & jQuery",
      percentage: 92,
      label: "JavaScript & jQuery",
      bar: 92,
    },
   {
      image: "/images/php.png",
      alt: "PHP & MySQL",
      percentage: 90,
      label: "PHP & MySQL",
      bar: 90,
    },
      {
      image: "/images/next2.png",
      alt: "Next.js Development",
      percentage: 85,
      label: "Next.js Development",
      bar: 85,
    },
  ];

  return (
    <section className="section skills" data-testid="skills-section">
      <div className="container">
        <div className="split-head">
          <div>
            <span className="sub">My Skills</span>

            <h2 className="title">
              The Skills Behind <i>My Work</i>
            </h2>
          </div>

          <a
            href="#contact"
            className="btn-duo outline"
            data-testid="skills-hire-btn"
          >
            <span className="ico">↗</span>
            <span className="lbl">Hire Me Now</span>
          </a>
        </div>

        <hr className="rule" />

        <Reveal className="skill-grid">
          {skills.map((skill) => (
            <div className="skill" key={skill.label}>
              <div className="sk-ico">
                <Image
                  src={skill.image}
                  alt={skill.alt}
                  width={48}
                  height={48}
                  priority
                />
              </div>

              <div>
                <h3>{skill.percentage}%</h3>
                <p>{skill.label}</p>
              </div>

              <div className="bar">
                <i style={{ "--w": `${skill.bar}%` }} />
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}