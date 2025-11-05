import './Navbar.css';
import { useState } from 'react';
import { Link } from 'react-scroll';
import { FaBars, FaTimes } from 'react-icons/fa';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="logo">YR</div>

      <div className="hamburger" onClick={toggleMenu}>
        {menuOpen ? <FaTimes size={22} color="#64ffda" /> : <FaBars size={22} color="#64ffda" />}
      </div>

      <ul className={menuOpen ? 'nav-links active' : 'nav-links'}>
        <li><Link to="home" smooth={true} duration={500} onClick={closeMenu}>Home</Link></li>
        <li><Link to="about" smooth={true} duration={500} onClick={closeMenu}>About</Link></li>
        <li><Link to="skills" smooth={true} duration={500} onClick={closeMenu}>Skills</Link></li>
        <li><Link to="projects" smooth={true} duration={500} onClick={closeMenu}>Projects</Link></li>
        <li><Link to="education" smooth={true} duration={500} onClick={closeMenu}>Education</Link></li>
        <li><Link to="contact" smooth={true} duration={500} onClick={closeMenu}>Contact</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
