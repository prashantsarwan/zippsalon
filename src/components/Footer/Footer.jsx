import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer" id="contact">

      <h2>ZippSalon</h2>

      <p>
        Smarter salon booking for customers.
        Better business management for salons.
      </p>

      <div className="footerLinks">

        <a href="#">Home</a>
        <a href="#">Features</a>
        <a href="#">For Salons</a>
        <a href="#">Contact</a>

      </div>

      <span>
        © 2026 ZippSalon. All Rights Reserved.
      </span>

    </footer>
  );
};

export default Footer;