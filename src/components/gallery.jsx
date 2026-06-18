function Gallery() {
  return (
    <section className="section container" id="gallery">

      <div className="section-title">
        <h2>Project's Gallery</h2>
        <p>Code Available upon request.</p>
      </div>

      <div className="row justify-content-center">

        <div className="card col-lg-3 col-md-6 col-sm-10 m-2 border border-black-50 border-3 rounded">
          <img
            src="/assets/img/Screenshot (57).png"
            alt=""
            className="img-fluid"
          />
          <p>Personal Portfolio Website.</p>
        </div>

        <div className="card col-lg-3 col-md-6 col-sm-10 m-2 border border-black-50 rounded border-3">
          <img
            src="/assets/img/Screenshot (58).png"
            alt=""
            className="img-fluid"
          />
          <p>The Sweetest full website.</p>
        </div>

        <div className="card col-lg-3 col-md-6 col-sm-10 m-2 border border-black-50 rounded border-3">
          <img
            src="/assets/img/Screenshot (59).png"
            alt=""
            className="img-fluid"
          />
          <p>Simple portfolio.</p>
        </div>

      </div>

      <div className="row justify-content-center">

        <div className="card col-lg-3 col-md-6 col-sm-10 m-2 border border-black-50 border-3 rounded">
          <img
            src="/assets/img/Screenshot (60).png"
            alt=""
            className="img-fluid"
          />
          <p>YouTube UI Clone</p>
        </div>

        <div className="card col-lg-3 col-md-6 col-sm-10 m-2 border border-black-50 rounded border-3">
          <img
            src="/assets/img/Screenshot (61).png"
            alt=""
            className="img-fluid"
          />
          <p>Adidas Product Landing Page</p>
        </div>

        <div className="card col-lg-3 col-md-6 col-sm-10 m-2 border border-black-50 rounded border-3">
          <img
            src="/assets/img/Screenshot (62).png"
            alt=""
            className="img-fluid"
          />
          <p>Modern template.</p>
        </div>

      </div>

    </section>
  );
}

export default Gallery;