import { useParams, Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import WhatsAppButton from '../components/WhatsAppButton'
import courses from '../data/courses'

function CourseDetails() {
  const { id } = useParams()

  const course = courses.find(
    (c) => c.id === Number(id)
  )

  if (!course) {
    return (
      <>
        <Navbar />

        <div className="container py-5 text-center">
          <h2>Course Not Found</h2>
        </div>

        <Footer />
      </>
    )
  }

  return (
    <>
      <Navbar />

      {/* Banner */}

      <section className="bg-light py-5">
        <div className="container">

          <div className="row align-items-center">

            <div className="col-lg-6">
              <img
                src={course.image}
                alt={course.title}
                className="img-fluid rounded shadow"
              />
            </div>

            <div className="col-lg-6">

              <h1 className="fw-bold mb-3">
                {course.title}
              </h1>

              <p className="lead">
                {course.description}
              </p>

              <div className="mt-4">

                <span className="badge bg-primary me-2 p-2">
                  Duration: {course.duration}
                </span>

                <span className="badge bg-success p-2">
                  Fees: {course.fees}
                </span>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* Course Information */}

      <section className="container py-5">

        <div className="row">

          <div className="col-lg-8">

            {/* Eligibility */}

            <div className="card shadow-sm mb-4">
              <div className="card-body">

                <h3>Eligibility</h3>

                <p>
                  {course.eligibility}
                </p>

              </div>
            </div>

            {/* Syllabus */}

            <div className="card shadow-sm mb-4">
              <div className="card-body">

                <h3>Syllabus</h3>

                <ul>
                  {course.syllabus?.map(
                    (item, index) => (
                      <li key={index}>
                        {item}
                      </li>
                    )
                  )}
                </ul>

              </div>
            </div>

            {/* Career Scope */}

            <div className="card shadow-sm mb-4">
              <div className="card-body">

                <h3>Career Opportunities</h3>

                <ul>
                  {course.careers?.map(
                    (career, index) => (
                      <li key={index}>
                        {career}
                      </li>
                    )
                  )}
                </ul>

              </div>
            </div>

          </div>

          <div className="col-lg-4">

            {/* Top Colleges */}

            <div className="card shadow-sm mb-4">

              <div className="card-body">

                <h4>
                  Top Colleges
                </h4>

                <ul>
                  {course.colleges?.map(
                    (college, index) => (
                      <li key={index}>
                        {college}
                      </li>
                    )
                  )}
                </ul>

              </div>

            </div>

            {/* Counselling CTA */}

            <div className="card bg-primary text-white shadow">

              <div className="card-body text-center">

                <h4>
                  Need Guidance?
                </h4>

                <p>
                  Talk to our expert career
                  counsellors today.
                </p>

                <Link
                  to="/career-counselling"
                  className="btn btn-warning"
                >
                  Get Started
                </Link>

              </div>

            </div>

          </div>

        </div>

      </section>

      <Footer />
      <WhatsAppButton />
    </>
  )
}

export default CourseDetails