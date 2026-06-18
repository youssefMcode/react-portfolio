function Skills() {
  return (
    <section id="skills" className="skills section">
      <div className="container section-title">
        <h2>Skills</h2>
        <p>
          Technologies and tools I use to build responsive and functional web applications.
        </p>
      </div>

      <div
        className="container"
        data-aos="fade-up"
        data-aos-delay="100"
      >
        <div className="row skills-content skills-animation">

          <div className="col-lg-6">

            <div className="progress">
              <span className="skill">
                <span>HTML</span>
                <i className="val">95%</i>
              </span>
              <div className="progress-bar-wrap">
                <div className="progress-bar" data-width="95%"></div>
              </div>
            </div>

            <div className="progress">
              <span className="skill">
                <span>CSS</span>
                <i className="val">90%</i>
              </span>
              <div className="progress-bar-wrap">
                <div className="progress-bar" data-width="90%"></div>
              </div>
            </div>

            <div className="progress">
              <span className="skill">
                <span>JavaScript</span>
                <i className="val">80%</i>
              </span>
              <div className="progress-bar-wrap">
                <div className="progress-bar" data-width="80%"></div>
              </div>
            </div>

          </div>

          <div className="col-lg-6">

            <div className="progress">
              <span className="skill">
                <span>PHP</span>
                <i className="val">75%</i>
              </span>
              <div className="progress-bar-wrap">
                <div className="progress-bar" data-width="75%"></div>
              </div>
            </div>

            <div className="progress">
              <span className="skill">
                <span>MySQL</span>
                <i className="val">80%</i>
              </span>
              <div className="progress-bar-wrap">
                <div className="progress-bar" data-width="80%"></div>
              </div>
            </div>

            <div className="progress">
              <span className="skill">
                <span>Bootstrap</span>
                <i className="val">90%</i>
              </span>
              <div className="progress-bar-wrap">
                <div className="progress-bar" data-width="90%"></div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Skills;