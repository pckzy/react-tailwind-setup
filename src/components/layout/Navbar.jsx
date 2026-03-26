import React from 'react'
import NavLink from "./NavLink";

const Navbar = () => {
  return (
    <nav className="hidden md:flex items-center gap-9">
        <NavLink label="Home" href="/home" />
        <NavLink label="New" href="/new" />
    </nav>
  )
}

export default Navbar
