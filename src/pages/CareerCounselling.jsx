
import { useState } from 'react'
import courses from '../data/courses'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import WhatsAppButton from '../components/WhatsAppButton'


function CareerCounselling() {
  return (

    <>
        <Navbar />
      <section className="bg-primary page-banner text-white py-5">
        <div className="container text-center">
          <h1 className="display-4 fw-bold">Carrer Counselling</h1>
          <p className="lead mt-3">
            Helping Students Discover Their Ideal Career Path Through
            Expert Guidance, Career Research and Psychometric Assessment.
          </p>
        </div>
      </section>
    

    <div className="container py-5">

      <div className="row">

        <div className="col-md-6">

          <h1>
            Schedule Career Counselling
          </h1>

          <p>
            Meet our expert mentors and
            discover your ideal career path.
          </p>

        </div>

        <div className="col-md-6">

          <div className="card shadow p-4">

            <form>

              <input
                className="form-control mb-3"
                placeholder="Student Name"
              />

              <input
                className="form-control mb-3"
                placeholder="Email"
              />

              <input
                className="form-control mb-3"
                placeholder="Mobile"
              />

              <select className="form-select mb-3">

                <option>
                  Select Class
                </option>

                <option>
                  10th
                </option>

                <option>
                  12th
                </option>

                <option>
                  Graduation
                </option>

              </select>

              <input
                type="date"
                className="form-control mb-3"
              />

              <button
                className="btn btn-primary w-100"
              >
                Schedule Session
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
     <Footer />
      <WhatsAppButton />
   </> 
  )
}

export default CareerCounselling