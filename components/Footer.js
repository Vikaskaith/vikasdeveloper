
"use client";

export default function Footer() {


  return (
    <footer className="footer" data-testid="site-footer">
      <div className="container">
        <h2 className="footer-big">
          Let’s <i>Talk</i>{" "}
          <a
            href="mailto:vikaskaith2011@gmail.com"
            className="footer-circle"
            data-testid="footer-talk-btn"
          >
            ↗
          </a>
        </h2>

        <div className="footer-bottom">
          <a href="#top" className="logo">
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

            <span>Vikas Kaith</span>
          </a>

          <div className="socials">
            <a
              href="https://www.linkedin.com/in/vikas-kumar-339794164/"
              data-testid="social-linkedin"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>

          <p>
            © 2026 Vikas Kaith. All rights reserved.
          </p>
        </div>
      </div>

      <a
        href="#top"
        className="to-top"
        id="toTop"
        aria-label="Back to top"
        data-testid="back-to-top-btn"
      >
        <svg viewBox="0 0 56 56">
          <circle cx="28" cy="28" r="26" className="tt-track" />
          <circle
            cx="28"
            cy="28"
            r="26"
            className="tt-prog"
            id="ttProg"
          />
        </svg>
        <span>↑</span>
      </a>
    </footer>
  );
}
