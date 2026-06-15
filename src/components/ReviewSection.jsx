// src/components/ReviewSection.jsx

function ReviewSection() {
  return (
    <section className="container py-5">
      <h2 className="text-center mb-4">
        Student Reviews
      </h2>

      <div className="row">

        <div className="col-md-4">
          <div className="card p-4 shadow">
            <h5>Rahul Sharma</h5>
            <p>⭐⭐⭐⭐⭐</p>
            <p>
              The counselling session helped me
              choose the right engineering branch.
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-4 shadow">
            <h5>Priya Verma</h5>
            <p>⭐⭐⭐⭐⭐</p>
            <p>
              Psychometric test was very accurate.
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-4 shadow">
            <h5>Aman Gupta</h5>
            <p>⭐⭐⭐⭐⭐</p>
            <p>
              Career Library contains excellent
              information.
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}

export default ReviewSection