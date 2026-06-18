function Resume() {
  return (
    <section id="resume" className="resume section light-background">
      <div className="container section-title">
        <h2>Resume</h2>
        <p>
A summary of my education, technical background, and professional experience in web development.
        </p>
      </div>

      <div className="container">
        <div className="row">

          <div className="col-lg-6">
            <h3 className="resume-title">Summary</h3>

            <div className="resume-item pb-0">
              <h4>Youssef Al Issa</h4>

              <p>
                <em>
                Computer Science graduate with hands-on experience in full-stack web development, responsive interfaces, database-driven applications, and collaborative software projects.
                </em>
              </p>

              <ul>
                <li>Tripoli, Lebanon</li>
                <li>+961 76348865</li>
                <li>youssef.al.issaa@gmail.com</li>
              </ul>
            </div>

            <h3 className="resume-title">Education</h3>

            <div className="resume-item">
              <h4>Bachelor in Computer Science</h4>
              <h5>2021 - 2025</h5>

              <p>
                <em>
                  Bachelor in Computer Science, Lebanese International
                  University, Tripoli, Lebanon
                </em>
              </p>

              <p>Honor List, GPA: 3.44/4.0</p>
            </div>

            <div className="resume-item">
              <h4>Baccalaureate</h4>
              <h5>2018 - 2020</h5>

              <p>
                <em>
                  Lebanese Baccalaureate II, Al Thaqafa Secondary School,
                  Tripoli, Lebanon
                </em>
              </p>

              
            </div>
          </div>

          

          <div className="col-lg-6">
            <h3 className="resume-title">Professional Experience</h3>


            <div className="resume-item">
  <h4>Full Stack Developer Intern</h4>
  <h5>August 2025 - November 2025</h5>

  <p>
    <em>InternGrub</em>
  </p>

  <ul>
    <li>
      Developed and styled responsive web pages using HTML, CSS, Bootstrap, and JavaScript.
    </li>
    <li>
      Built CRUD-based web applications and integrated front-end interfaces with back-end functionality.
    </li>
    <li>
      Collaborated with team members on development tasks, debugging, testing, and feature implementation.
    </li>
    <li>
      Worked on practical projects including dashboard systems, inventory management solutions, and responsive user interfaces.
    </li>
    <li>
      Used Git and GitHub for version control and project collaboration.
    </li>
  </ul>
</div>

            <div className="resume-item">
              <h4>Web Developer</h4>
              <h5>1/3/2025 - 1/5/2025</h5>

              <p>
                <em>UNRWA - Active Ageing House</em>
              </p>

              <ul>
                <li>
                  Developed a complete admin panel to manage elderly resident
                  data, including CRUD operations, dashboard views, image
                  uploads, and Arabic language support. Focused on usability,
                  data accuracy, and system reliability during the internship.
                </li>
              </ul>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Resume;