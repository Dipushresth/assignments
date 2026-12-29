import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <nav>
      <strong>Weather App</strong>
      <div>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </div>
    </nav>
  )
}

export default Navbar
