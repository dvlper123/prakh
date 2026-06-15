function Footer() {
  return (
    <footer className="bg-primary text-white py-5">

      <div className="container">

        <div className="row">

          <div className="col-md-3">
            <h5>CareerGuide</h5>
            <p>
              Empowering students to
              choose the right career.
            </p>
          </div>

          <div className="col-md-3">
            <h5>Services</h5>

            <ul>
              <li>Career Library</li>
              <li>Counselling</li>
              <li>Psychometric Tests</li>
            </ul>
          </div>

          <div className="col-md-3">
            <h5>Quick Links</h5>

            <ul>
              <li>Home</li>
              <li>About</li>
              <li>Contact</li>
            </ul>
          </div>

          <div className="col-md-3">
            <h5>Contact</h5>

            <p>+91 9876543210</p>
            <p>info@careerguide.com</p>

            <a
              href="https://wa.me/919876543210"
              className="btn btn-success"
            >
              WhatsApp
            </a>
          </div>

        </div>

      </div>

    </footer>
  )
}

export default Footer