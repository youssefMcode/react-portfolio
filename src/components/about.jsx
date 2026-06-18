function About() {
  return (
    <section id="about" className="about section">
      <div className="container section-title">
        <h2>About</h2>
        <p>
          Learn more about my background, technical skills, education, and professional experience in web development.
        </p>
      </div>

      <div className="container">
        <div className="row gy-4 justify-content-center">
          <div className="col-lg-4">
            <img
              src="/assets/img/profile-photo.jpg"
              className="img-fluid"
              alt="Profile"
            />
          </div>

          <div className="col-lg-8 content">
            <h2>Web Developer.</h2>

            <p className="fst-italic py-3">
              Motivated Full Stack Developer with hands-on experience in developing web applications, dashboards, and admin panels.
               Strong foundation in front-end and back-end development with a focus on clean code, functionality, and user-centered design.
            </p>

            <div className="row">
              <div className="col-lg-6">
                <ul>
                  <li>
                    <i className="fa-solid fa-chevron-right"></i>{" "}
                    <strong>Birthday:</strong> <span>29 April 2002</span>
                  </li>
                  <li>
                    <i className="fa-solid fa-chevron-right"></i>{" "}
                    <strong>Website:</strong>{" "}
                    <span>Website: Portfolio Available Upon Request</span>
                  </li>
                  <li>
                    <i className="fa-solid fa-chevron-right"></i>{" "}
                    <strong>Phone:</strong> <span>+961 76348865</span>
                  </li>
                  <li>
                    <i className="fa-solid fa-chevron-right"></i>{" "}
                    <strong>City:</strong> <span>Tripoli, Lebanon</span>
                  </li>
                </ul>
              </div>

              <div className="col-lg-6">
                <ul>
                  <li>
                    <i className="fa-solid fa-chevron-right"></i>{" "}
                    <strong>Degree:</strong> <span>Bachelor</span>
                  </li>
                  <li>
                    <i className="fa-solid fa-chevron-right"></i>{" "}
                    <strong>Email:</strong>{" "}
                    <span>youssef.al.issaa@gmail.com</span>
                  </li>
                  <li>
                    <i className="fa-solid fa-chevron-right"></i>{" "}
                    <strong>Freelance:</strong> <span>Available</span>
                  </li>
                </ul>
              </div>
            </div>

            <p className="py-3">
             I enjoy building responsive web applications and solving real-world problems through technology.
             My experience includes developing admin panels, CRUD systems, dashboards, and responsive interfaces using HTML, CSS, Bootstrap, JavaScript, PHP, and MySQL.
              I continuously seek opportunities to improve my technical and professional skills through internships and practical projects.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;