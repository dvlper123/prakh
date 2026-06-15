import { Link } from 'react-router-dom'

function HeroSlider() {
  return (
    <div
      id="hero"
      className="carousel slide"
      data-bs-ride="carousel"
    >
      <div className="carousel-inner">

        <div className="carousel-item active hero-slide">

          <div className="overlay">

            <h1 className="display-3 fw-bold">
              Discover Your Dream Career
            </h1>

            <p>
              Psychometric Assessment + Expert Career
              Guidance
            </p>

            <Link
              to="/career-counselling"
              className="btn btn-warning btn-lg"
            >
              Get Started
            </Link>

          </div>

        </div>

      </div>
    </div>
  )
}

export default HeroSlider