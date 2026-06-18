function Footer() {
  return (
    <footer id="footer" className="footer light-background">
      <div className="container">

        <div className="copyright text-center">
          <p>
            © <span>Copyright</span>{" "}
            <strong className="px-1 sitename">Youssef</strong>{" "}
            <span>All Rights Reserved</span>
          </p>
        </div>

        <div className="social-links d-flex justify-content-center">

          <a
            href="https://github.com/youssefMcode"
            target="_blank"
            rel="noreferrer"
          >
            <i className="fa-brands fa-github"></i>
          </a>

          <a
            href="https://www.facebook.com/share/1MxSGPHvTJ/?mibextid=wwXIfr"
            target="_blank"
            rel="noreferrer"
          >
            <i className="fa-brands fa-facebook"></i>
          </a>

          <a
            href="https://www.instagram.com/_youssef_issa_?igsh=NHRhbno1aGY5Nmxv&utm_source=qr"
            target="_blank"
            rel="noreferrer"
          >
            <i className="fa-brands fa-instagram"></i>
          </a>

          <a
            href="https://www.linkedin.com/in/youssef-al-issa-b73271346"
            target="_blank"
            rel="noreferrer"
          >
            <i className="fa-brands fa-linkedin"></i>
          </a>

        </div>

      </div>
    </footer>
  );
}

export default Footer;