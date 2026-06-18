function Hero() {
  return (
    <section id="hero" className="hero section">
      <img src="/assets/img/landing.png" alt="Portfolio landing" />

      <div className="container text-center">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <h2>Youssef Al Issa</h2>
            <p>Full Stack Developer | Computer Science Graduate</p>
            <a href="#about" className="btn-get-started">
              About Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;