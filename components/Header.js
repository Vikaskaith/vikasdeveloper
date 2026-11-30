
export default function Header() {
  return (
  <header className="header" data-testid="site-header">
    <a href="#top" className="logo" data-testid="header-logo">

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
</svg>

      <span>Vikas kaith</span>
    </a>
    <nav className="nav" id="nav" data-testid="main-nav">
      <a href="#top" data-testid="nav-home">Home</a>
      <a href="#about" data-testid="nav-about">About Me</a>
      <a href="#services" data-testid="nav-services">Services</a>
      <a href="#works" data-testid="nav-projects">Projects</a>
      <a href="#testimonials" data-testid="testimonials-section">Client Stories</a>
      <a href="#contact" data-testid="nav-contact">Contact Us</a>
    </nav>
    <div className="header-cta">
      <a href="#contact" className="btn-duo outline" data-testid="header-hire-btn"><span className="ico">↗</span><span className="lbl">Hire Me Now</span></a>
      <button className="menu-btn" id="menuBtn" aria-label="Menu" data-testid="menu-toggle-btn">Menu <i className="dots"><b></b><b></b><b></b><b></b></i></button>
    </div>
  </header>
  );
}
