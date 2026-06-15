import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import courses from '../data/courses'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import WhatsAppButton from '../components/WhatsAppButton'

function CareerLibrary() {
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  const filtered = courses.filter(course =>
    course.title.toLowerCase().includes(search.toLowerCase())
  )

  const handleCardClick = (course) => {
    // If route exists in courses.js
    if (course.route) {
      navigate(course.route)
    }
  }

  return (
    <>
      <Navbar />

      <section className="bg-primary page-banner text-white py-5">
        <div className="container text-center">
          <h1 className="display-4 fw-bold">
            Explore The World of Careers
          </h1>

          <p className="lead mt-3">
            Helping Students Discover Their Ideal Career Path Through
            Expert Guidance, Career Research and Psychometric Assessment.
          </p>
        </div>
      </section>

      <div className="container py-5">

        <div className="text-center mb-4">
          <h2 className="fw-bold">Career Library</h2>
          <p className="text-muted">
            Click on any career category to take the corresponding
            psychometric assessment.
          </p>
        </div>

        <div className="row justify-content-center mb-4">
          <div className="col-lg-6">
            <input
              type="text"
              className="form-control form-control-lg"
              placeholder="Search Career..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="row g-4">
          {filtered.length > 0 ? (
            filtered.map((course) => (
              <div
                className="col-lg-4 col-md-6"
                key={course.id}
              >
                <div
                  className="card offer-card h-100 shadow-sm border-0"
                  onClick={() => handleCardClick(course)}
                  style={{
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <img
                    src={course.image}
                    alt={course.title}
                    className="card-img-top"
                    style={{
                      height: '220px',
                      objectFit: 'cover'
                    }}
                  />

                  <div className="card-body text-center">
                    <h5 className="card-title fw-bold">
                      {course.title}
                    </h5>

                    <p className="text-muted">
                      {course.duration}
                    </p>

                    <button
                      className="btn btn-primary mt-2"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleCardClick(course)
                      }}
                    >
                      Take Assessment
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-12 text-center">
              <h5>No Career Found</h5>
            </div>
          )}
        </div>

      </div>

      <Footer />
      <WhatsAppButton />
    </>
  )
}

export default CareerLibrary