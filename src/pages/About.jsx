import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import WhatsAppButton from '../components/WhatsAppButton'

function About() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="bg-primary page-banner text-white py-5">
        <div className="container text-center">
          <h1 className="display-4 fw-bold">About Us</h1>
          <p className="lead mt-3">
            Helping Students Discover Their Ideal Career Path Through
            Expert Guidance, Career Research and Psychometric Assessment.
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="container py-5">
        <div className="row align-items-center">

          <div className="col-lg-6">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1000"
              alt="Career Counselling"
              className="img-fluid rounded shadow"
            />
          </div>

          <div className="col-lg-6">
            <h2 className="fw-bold mb-4">
              Empowering Students for a Better Future
            </h2>

            <p>
              Choosing the right career is one of the most important
              decisions in a student's life. Our mission is to help
              students make informed career choices through professional
              counselling, career exploration and scientific psychometric
              assessments.
            </p>

            <p>
              We provide detailed information about hundreds of career
              options, colleges, entrance exams, skill requirements and
              future opportunities to help students confidently plan
              their future.
            </p>

            <p>
              Our experienced career mentors guide students based on
              their interests, aptitude, personality and academic
              background.
            </p>
          </div>

        </div>
      </section>

      {/* Mission Vision */}
      <section className="bg-light py-5">
        <div className="container">
          <div className="row">

            <div className="col-md-6 mb-4">
              <div className="card offer-card shadow border-0 h-100">
                <div className="card-body p-4">
                  <h3 className="text-primary">Our Mission</h3>
                  <p>
                    To provide every student with accurate career
                    guidance and access to the right educational
                    opportunities, helping them build successful and
                    fulfilling careers.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6 mb-4">
              <div className="card offer-card shadow border-0 h-100">
                <div className="card-body p-4">
                  <h3 className="text-primary">Our Vision</h3>
                  <p>
                    To become India's most trusted career guidance
                    platform by empowering students with data-driven
                    career planning and expert mentorship.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="container py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Why Choose Us?</h2>
          <p>
            We combine technology, expert counselling and scientific
            assessments to help students succeed.
          </p>
        </div>

        <div className="row">

          <div className="col-md-3 mb-4">
            <div className="card offer-card shadow h-100 text-center">
              <div className="card-body">
                <h1>📚</h1>
                <h5>Career Library</h5>
                <p>
                  Explore hundreds of career opportunities.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card offer-card shadow h-100 text-center">
              <div className="card-body">
                <h1>🧠</h1>
                <h5>Psychometric Tests</h5>
                <p>
                  Discover strengths and personality traits.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card offer-card shadow h-100 text-center">
              <div className="card-body">
                <h1>🎓</h1>
                <h5>Expert Mentors</h5>
                <p>
                  Guidance from experienced career counsellors.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card offer-card shadow h-100 text-center">
              <div className="card-body">
                <h1>📈</h1>
                <h5>Career Planning</h5>
                <p>
                  Personalized roadmap for success.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Statistics */}
      {/* <section className="bg-primary text-white py-5">
        <div className="container">
          <div className="row text-center">

            <div className="col-md-3">
              <h2 className="fw-bold">500+</h2>
              <p>Career Options</p>
            </div>

            <div className="col-md-3">
              <h2 className="fw-bold">10,000+</h2>
              <p>Students Guided</p>
            </div>

            <div className="col-md-3">
              <h2 className="fw-bold">100+</h2>
              <p>Expert Mentors</p>
            </div>

            <div className="col-md-3">
              <h2 className="fw-bold">98%</h2>
              <p>Satisfaction Rate</p>
            </div>

          </div>
        </div>
      </section><br/> */}

      <Footer />
      <WhatsAppButton />
    </>
  )
}

export default About