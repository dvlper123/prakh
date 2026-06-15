import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import About from './pages/About'
import CareerLibrary from './pages/CareerLibrary'
import CourseDetails from './pages/CourseDetails'
import CareerCounselling from './pages/CareerCounselling'
import PsychometricTest from './pages/PsychometricTest'
import Contact from './pages/Contact'
import StudentAuth from './pages/StudentAuth'

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />

        <Route
          path="/career-library"
          element={<CareerLibrary />}
        />

        <Route
          path="/course/:id"
          element={<CourseDetails />}
        />

        <Route
          path="/career-counselling"
          element={<CareerCounselling />}
        />

        <Route
          path="/psychometric-test"
          element={<PsychometricTest />}
        />

      <Route
        path="/psychometric/:career"
        element={<PsychometricTest />}
      />

      <Route
  path="/student-auth"
  element={<StudentAuth/>}
/>

        <Route path="/contact" element={<Contact />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App