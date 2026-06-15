import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { FaBars, FaTimes } from 'react-icons/fa'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80)
    }

    window.addEventListener('scroll', handleScroll)

    return () =>
      window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={
        scrolled
          ? 'navbar-custom navbar-scrolled'
          : 'navbar-custom'
      }
    >
      <div className="container">

        <Link to="/" className="logo">
          Prakh<span>.Com</span>
        </Link>

        <ul
          className={
            menuOpen
              ? 'nav-links active'
              : 'nav-links'
          }
        >
          <li>
            <NavLink to="/">
              Home
            </NavLink>
          </li>

          <li>
            <NavLink to="/about">
              About
            </NavLink>
          </li>

          <li>
            <NavLink to="/career-library">
              Career Library
            </NavLink>
          </li>

          <li>
            <NavLink to="/psychometric-test">
              Psychometric Test
            </NavLink>
          </li>

          {/* <li>
            <NavLink to="/career-counselling">
              Counselling
            </NavLink>
          </li> */}

          <li>
            <NavLink to="/contact">
              Contact
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/student-auth"
              className="book-btn-mobile">
              Login
            </NavLink>
          </li>


        </ul>

        <Link
          to="/student-auth"
          className="book-btn"
        >
          Login
        </Link>

        <button
          className="menu-toggle"
          onClick={() =>
            setMenuOpen(!menuOpen)
          }
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>
    </nav>
  )
}

export default Navbar