function Contact() {

  function handleSubmit(e) {
  e.preventDefault();

  Swal.fire({
    icon: "success",
    title: "Message Sent!",
    text: "Your message has been sent successfully.",
    confirmButtonText: "OK",
  });

  e.target.reset();
}

  return (
    <section id="contact" className="contact section">

      <div className="container section-title">
        <h2>Contact</h2>
        <p>
          Feel free to reach out for collaboration, opportunities, or project discussions.
        </p>
      </div>

      <div className="container">
        <div className="row gy-4">

          <div className="col-lg-5">

            <div className="info-wrap">

              <div className="info-item d-flex">
                <i className="fa-solid fa-location-dot flex-shrink-0"></i>
                <div>
                  <h3>Address</h3>
                  <p>Jabal Al Baddawi, Tripoli, Lebanon</p>
                </div>
              </div>

              <div className="info-item d-flex">
                <i className="fa-solid fa-phone flex-shrink-0"></i>
                <div>
                  <h3>Call Us</h3>
                  <p>+961 76348865</p>
                </div>
              </div>

              <div className="info-item d-flex">
                <i className="fa-solid fa-envelope flex-shrink-0"></i>
                <div>
                  <h3>Email Us</h3>
                  <p>youssef.al.issaa@gmail.com</p>
                </div>
              </div>

              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d48389.78314118045!2d-74.006138!3d40.710059!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a22a3bda30d%3A0xb89d1fe6bc499443!2sDowntown%20Conference%20Center!5e0!3m2!1sen!2sus!4v1676961268712!5m2!1sen!2sus"
                style={{ border: 0, width: "100%", height: "270px" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="map"
              ></iframe>

              <p className="lead mt-1 text-center fs-6">
                it's a fake location for privacy
              </p>

            </div>

          </div>

          <div className="col-lg-7">

            <form className="php-email-form" id="contact-form" onSubmit={handleSubmit}>

              <div className="row gy-4">

                <div className="col-md-6">
                  <label htmlFor="name-field" className="pb-2">
                    Your Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    id="name-field"
                    className="form-control"
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label htmlFor="email-field" className="pb-2">
                    Your Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    id="email-field"
                    className="form-control"
                    required
                  />
                </div>

                <div className="col-md-12">
                  <label htmlFor="subject-field" className="pb-2">
                    Subject
                  </label>

                  <input
                    type="text"
                    name="subject"
                    id="subject-field"
                    className="form-control"
                    required
                  />
                </div>

                <div className="col-md-12">
                  <label htmlFor="message-field" className="pb-2">
                    Message
                  </label>

                  <textarea
                    name="message"
                    id="message-field"
                    rows="10"
                    className="form-control"
                    required
                  ></textarea>
                </div>

                <div className="col-md-12 text-center">
                  <div className="loading">Loading</div>
                  <div className="error-message"></div>
                  <div className="sent-message">
                    Your message has been sent. Thank you!
                  </div>

                  <button type="submit">
                    Send Message
                  </button>
                </div>

              </div>

            </form>

          </div>

        </div>
      </div>

    </section>
  );
}

export default Contact;