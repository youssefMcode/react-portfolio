function Header() {
  return (
    <header
      id="header"
      className="header d-flex align-items-center light-background sticky-top"
    >
      <div className="container-fluid position-relative d-flex align-items-center justify-content-between">

        <a
          href="#hero"
          className="logo d-flex align-items-center me-auto me-xl-0"
        >
          <h1 className="sitename">Youssef</h1>
        </a>

        <nav id="navmenu" className="navmenu">
          <ul>
            <li><a href="#hero" className="nav-link">Home</a></li>
            <li><a href="#about" className="nav-link">About</a></li>
            <li><a href="#resume" className="nav-link">Resume</a></li>
            <li><a href="#gallery" className="nav-link">Gallery</a></li>
            <li><a href="#contact" className="nav-link">Contact</a></li>
          </ul>

          <i className="mobile-nav-toggle d-xl-none bi bi-list"></i>
        </nav>

        <div className="header-social-links">
          <a
            href="https://www.facebook.com/share/1MxSGPHvTJ/?mibextid=wwXIfr"
            target="_blank"
            rel="noreferrer"
            className="facebook"
          >
            <i className="fa-brands fa-facebook"></i>
          </a>

          <a
            href="https://www.instagram.com/_youssef_issa_"
            target="_blank"
            rel="noreferrer"
            className="instagram"
          >
            <i className="fa-brands fa-instagram"></i>
          </a>

          <a
            href="https://www.linkedin.com/in/youssef-al-issa-b73271346"
            target="_blank"
            rel="noreferrer"
            className="linkedin"
          >
            <i className="fa-brands fa-linkedin"></i>
          </a>

          <a
            href="https://github.com/youssefMcode"
            target="_blank"
            rel="noreferrer"
          >
            <i className="fa-brands fa-github"></i>
          </a>
        </div>

      </div>
    </header>
  );
}

export default Header;