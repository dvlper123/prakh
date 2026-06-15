import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import WhatsAppButton from '../components/WhatsAppButton'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <>
      <Navbar />

      {/* HERO SECTION */}

      <section className="hero">

  <video
    autoPlay
    muted
    loop
    playsInline
    className="hero-video"
  >
    <source
      src="/videos/career-video.mp4"
      type="video/mp4"
    />
  </video>

  <div className="hero-overlay">

    <div className="container text-center">

      <div className="hero-badge mt-5">
        India's Trusted Career Guidance Platform
      </div>

      <h1 className="hero-title">
        Discover Your Future In
      </h1>

      <div className="career-typing">
        <span></span>
      </div>

      <p className="hero-subtitle">
        Expert Career Counselling, Scientific
        Psychometric Assessments and Comprehensive
        Career Library For <br/> Students From Class 8th
        To Graduation.
      </p>

      <div className="hero-buttons">

        <Link
          to="/career-counselling"
          className="btn btn-get-started"
        >
          Book Free Counselling
        </Link>

        <Link
          to="/career-library"
          className="btn btn-explore"
        >
          Explore Careers
        </Link>

      </div>

    </div>

  </div>

</section>

      {/* ABOUT */}

      <section className="about-section">

        <div className="container">

          <div className="row align-items-center">

            <div className="col-lg-6">

              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1000"
                alt=""
                className="img-fluid rounded shadow"
              />

            </div>

            <div className="col-lg-6">

              <h2>
                Empowering Students To Build
                Successful Careers
              </h2>

              <p>
                We help students discover their
                ideal career through expert
                counselling, career exploration,
                and scientific psychometric
                assessments.
              </p>

              <p>
                Explore hundreds of career paths,
                colleges, entrance exams, and
                future opportunities.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* WHAT WE OFFER */}

      <section className="offer-section">

        <div className="container">

          <div className="section-heading">

            <h2>What We Offer</h2>

            <p>
              Comprehensive career guidance
              solutions for students.
            </p>

          </div>

          <div className="row">

            <div className="col-md-4">

              <div className="offer-card">

                <div className="offer-icon">
                  🎓
                </div>

                <h4>
                  Career Counselling
                </h4>

                <p>
                  One-to-one sessions with
                  expert mentors.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="offer-card">

                <div className="offer-icon">
                  📚
                </div>

                <h4>
                  Career Library
                </h4>

                <p>
                  Explore hundreds of
                  career opportunities.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="offer-card">

                <div className="offer-icon">
                  🧠
                </div>

                <h4>
                  Psychometric Tests
                </h4>

                <p>
                  Understand your aptitude,
                  interests and strengths.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* COUNTER SECTION */}

      <section className="stats-section">

        <div className="container">

          <div className="row text-center">

            <div className="col-md-3">
              <h2>500+</h2>
              <p>Career Options</p>
            </div>

            <div className="col-md-3">
              <h2>10K+</h2>
              <p>Students Guided</p>
            </div>

            <div className="col-md-3">
              <h2>100+</h2>
              <p>Expert Mentors</p>
            </div>

            <div className="col-md-3">
              <h2>98%</h2>
              <p>Success Rate</p>
            </div>

          </div>

        </div>

      </section>

      {/* CAREER LIBRARY */}

      <section className="career-library">

        <div className="container">

          <div className="section-heading">

            <h2>
              Explore Popular Careers
            </h2>

          </div>

          <div className="row">

            <div className="col-md-3">

              <div className="career-card">

                <img
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600"
                  alt=""
                />

                <h5>Engineering</h5>

              </div>

            </div>

            <div className="col-md-3">

              <div className="career-card">

                <img
                  src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600"
                  alt=""
                />

                <h5>Medical</h5>

              </div>

            </div>

            <div className="col-md-3">

              <div className="career-card">

                <img
                  src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600"
                  alt=""
                />

                <h5>Law</h5>

              </div>

            </div>

            <div className="col-md-3">

              <div className="career-card">

                <img
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600"
                  alt=""
                />

                <h5>Management</h5>

              </div>

            </div>

          </div>

          <div className="text-center mt-5">

            <Link
              to="/career-library"
              className="btn btn-primary btn-lg"
            >
              Explore More Careers
            </Link>

          </div>

        </div>

      </section>

      {/* REVIEWS */}

      <section className="review-section">

        <div className="container">

          <div className="section-heading">
            <h2>Student Reviews</h2>
          </div>

          <div className="row">

            <div className="col-md-4">

              <div className="review-card">

                <h5>⭐⭐⭐⭐⭐</h5>

                <p>
                  Excellent counselling and
                  career guidance.
                </p>

                <strong>
                  Rahul Sharma
                </strong>

              </div>

            </div>

            <div className="col-md-4">

              <div className="review-card">

                <h5>⭐⭐⭐⭐⭐</h5>

                <p>
                  The psychometric test was
                  very accurate.
                </p>

                <strong>
                  Priya Verma
                </strong>

              </div>

            </div>

            <div className="col-md-4">

              <div className="review-card">

                <h5>⭐⭐⭐⭐⭐</h5>

                <p>
                  Helped me choose the
                  right career.
                </p>

                <strong>
                  Aman Gupta
                </strong>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="cta-section">

        <div className="container text-center">

          <h2>
            Ready To Discover Your Future?
          </h2>

          <p>
            Schedule your career counselling
            session today.
          </p>

          <Link
            to="/career-counselling"
            className="btn btn-light btn-lg"
          >
            Book Counselling
          </Link>

        </div>

      </section>

      <Footer />
      <WhatsAppButton />
    </>
  )
}

export default Home