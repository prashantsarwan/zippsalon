import "./Navbar.css";
import { useState } from "react";

const Navbar = () => {

  const [open, setOpen] = useState(false);

  const closeMenu = () => {
    setOpen(false);
  };


  return (
    <nav className="navbar">

      <div className="logo">
        <span className="logoBlue">Zipp</span>
        <span className="logoOrange">Salon</span>
      </div>


      <div className={`navLinks ${open ? "active" : ""}`}>

        <a href="#features" onClick={closeMenu}>
          Features
        </a>

        <a href="#business" onClick={closeMenu}>
          For Salons
        </a>

        <a href="#contact" onClick={closeMenu}>
          Contact
        </a>

      </div>


      <button className="navBtn">
        Join Waitlist
      </button>


      <div 
        className="hamburger"
        onClick={() => setOpen(!open)}
      >

        <span></span>
        <span></span>
        <span></span>

      </div>


    </nav>
  );
};

export default Navbar;