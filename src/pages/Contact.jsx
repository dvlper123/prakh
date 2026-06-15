import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import WhatsAppButton from '../components/WhatsAppButton'

function Contact() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="bg-primary page-banner text-white py-5">
        <div className="container text-center">
          <h1 className="display-4 fw-bold">
            Contact Us
          </h1>

          <p className="lead">
            We'd love to hear from you. Reach out for
            career counselling, psychometric testing,
            or any queries.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="container py-5">

        <div className="row">

          {/* Contact Form */}
          <div className="col-lg-7 mb-4">

            <div className="card shadow border-0">
              <div className="card-body p-4">

                <h3 className="mb-4">
                  Send Us a Message
                </h3>

                <form>

                  <div className="row">

                    <div className="col-md-6 mb-3">
                      <label className="form-label">
                        Full Name
                      </label>

                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter your name"
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label">
                        Email
                      </label>

                      <input
                        type="email"
                        className="form-control"
                        placeholder="Enter your email"
                      />
                    </div>

                  </div>

                  <div className="mb-3">
                    <label className="form-label">
                      Mobile Number
                    </label>

                    <input
                      type="tel"
                      className="form-control"
                      placeholder="Enter mobile number"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">
                      Subject
                    </label>

                    <input
                      type="text"
                      className="form-control"
                      placeholder="Subject"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">
                      Message
                    </label>

                    <textarea
                      rows="5"
                      className="form-control"
                      placeholder="Write your message here..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary btn-lg"
                  >
                    Send Message
                  </button>

                </form>

              </div>
            </div>

          </div>

          {/* Contact Info */}
          <div className="col-lg-5">

            <div className="card shadow border-0 mb-4">
              <div className="card-body p-4">

                <h3>Contact Information</h3>

                <hr />

                <p>
                  <strong>📍 Address:</strong><br />
                  Yashoda Nagar, Kanpur, Uttar Pradesh
                </p>

                <p>
                  <strong>📞 Phone:</strong><br />
                  +91 9876543210
                </p>

                <p>
                  <strong>📧 Email:</strong><br />
                  info@careerguide.com
                </p>

                <p>
                  <strong>🕒 Working Hours:</strong><br />
                  Monday - Saturday<br />
                  9:00 AM - 7:00 PM
                </p>

              </div>
            </div>

            {/* Social Links */}
            <div className="card shadow border-0">
              <div className="card-body p-4">

                <h4>Follow Us</h4>

                <div className="d-flex gap-3 mt-3">

                  <a
                    href="#"
                    className="btn btn-primary socialbutton"
                  >
                    Facebook
                  </a>

                  <a
                    href="#"
                    className="btn btn-danger socialbutton"
                  >
                    Instagram
                  </a>

                  <a
                    href="#"
                    className="btn btn-info text-white socialbutton"
                  >
                    LinkedIn
                  </a>

                </div>

              </div>
            </div>

          </div>

        </div>

      </section>

      {/* Google Map */}
      <section className="container-fluid p-0">

        <iframe
          title="Google Map"
          src="https://maps.google.com/maps?q=Kanpur&t=&z=13&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>

      </section>

      <Footer />
      <WhatsAppButton />
    </>
  )
}

export default Contact