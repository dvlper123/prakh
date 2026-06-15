import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import WhatsAppButton from '../components/WhatsAppButton'

function PsychometricTest() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="bg-primary page-banner text-white py-5">
        <div className="container text-center">

          <h1 className="display-4 fw-bold">
            Psychometric Assessment Test
          </h1>

          <p className="lead mt-3">
            Discover your strengths, interests,
            personality traits and ideal career path.
          </p>

          <Link
            to="/start-test"
            className="btn btn-warning btn-lg mt-3"
          >
            Start Assessment
          </Link>

        </div>
      </section>

      {/* About Test */}

      <section className="container py-5">

        <div className="row align-items-center">

          <div className="col-lg-6">

            <img
              src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1000"
              alt="Psychometric Test"
              className="img-fluid rounded shadow"
            />

          </div>

          <div className="col-lg-6">

            <h2 className="fw-bold mb-4">
              What is a Psychometric Test?
            </h2>

            <p>
              A psychometric assessment helps
              identify your interests, aptitude,
              personality, strengths and career
              preferences.
            </p>

            <p>
              The results help students choose
              suitable career options based on
              scientific analysis rather than
              guesswork.
            </p>

          </div>

        </div>

      </section>

      {/* Features */}

      <section className="bg-light py-5">

        <div className="container">

          <div className="text-center mb-5">

            <h2>
              What You'll Discover
            </h2>

          </div>

          <div className="row">

            <div className="col-md-3 mb-4">
              <div className="card shadow h-100">

                <div className="card-body text-center">

                  <h1>🧠</h1>

                  <h5>Aptitude</h5>

                  <p>
                    Understand your natural abilities.
                  </p>

                </div>

              </div>
            </div>

            <div className="col-md-3 mb-4">
              <div className="card shadow h-100">

                <div className="card-body text-center">

                  <h1>🎯</h1>

                  <h5>Interests</h5>

                  <p>
                    Identify fields you enjoy.
                  </p>

                </div>

              </div>
            </div>

            <div className="col-md-3 mb-4">
              <div className="card shadow h-100">

                <div className="card-body text-center">

                  <h1>👤</h1>

                  <h5>Personality</h5>

                  <p>
                    Learn your personality traits.
                  </p>

                </div>

              </div>
            </div>

            <div className="col-md-3 mb-4">
              <div className="card shadow h-100">

                <div className="card-body text-center">

                  <h1>🚀</h1>

                  <h5>Career Match</h5>

                  <p>
                    Get personalized career suggestions.
                  </p>

                </div>

              </div>
            </div>

          </div>

        </div>

      </section>

      {/* Test Process */}

      <section className="container py-5">

        <div className="text-center mb-5">
          <h2>How It Works</h2>
        </div>

        <div className="row text-center">

          <div className="col-md-3">

            <h1>1️⃣</h1>

            <h5>Register</h5>

            <p>Create your account.</p>

          </div>

          <div className="col-md-3">

            <h1>2️⃣</h1>

            <h5>Take Test</h5>

            <p>Answer assessment questions.</p>

          </div>

          <div className="col-md-3">

            <h1>3️⃣</h1>

            <h5>Generate Report</h5>

            <p>Receive detailed analysis.</p>

          </div>

          <div className="col-md-3">

            <h1>4️⃣</h1>

            <h5>Career Guidance</h5>

            <p>Discuss results with mentors.</p>

          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="bg-primary text-white py-5">

        <div className="container text-center">

          <h2>
            Ready To Discover Your Ideal Career?
          </h2>

          <p>
            Take the assessment and unlock
            your future.
          </p>

          <Link
            to="/start-test"
            className="btn btn-warning btn-lg"
          >
            Start Test Now
          </Link>

        </div>

      </section>

      <Footer />
      <WhatsAppButton />
    </>
  )
}

export default PsychometricTest