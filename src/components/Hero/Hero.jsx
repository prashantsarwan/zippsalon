import "./Hero.css";
import Countdown from "../Countdown/Countdown";


const Hero = () => {
  return (
    <section className="hero">
      <div className="heroGlow heroGlowBlue"></div>
      <div className="heroGlow heroGlowOrange"></div>

      <div className="heroContent">

        {/* LEFT SIDE */}
        <div className="heroLeft">
          <div className="heroTag">
            <span className="tagDot"></span>
            SMART SALON BOOKING · DELHI NCR
          </div>

          <h1 className="heroTitle">
            Your chair is
            <span className="gradientText"> 30 seconds </span>
            away.
          </h1>

          <p className="heroDescription">
            ZippSalon is a booking app for people who are done calling five salons, and an operating system for the salons picking up. One platform, both sides of the mirror.
          </p>

          <div className="heroActions">
            <a href="#waitlist" className="primaryHeroBtn">
              Book an appointment
            </a>

            <a href="#business" className="secondaryHeroBtn">
              Grow your salon
            </a>
          </div>

          <div className="heroStats">
            <div>
              <strong>Fast</strong>
              <span>Booking</span>
            </div>

            <div className="statDivider"></div>

            <div>
              <strong>Live</strong>
              <span>Availability</span>
            </div>

            <div className="statDivider"></div>

            <div>
              <strong>Easy</strong>
              <span>Management</span>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="heroRight">
            <Countdown />
            
          <div className="waitlistCard">

            <div className="cardTop">
              <span className="cardBadge">COMING SOON</span>

              <h2>
                A smarter way to
                <br />
                book your salon.
              </h2>

              <p>
                Be among the first to experience effortless salon
                appointments.
              </p>
            </div>

            <div className="bookingSelector">
              <button className="selectorActive">
                I book appointments
              </button>

              <button>
                I run a salon
              </button>
            </div>

            <div className="waitlistForm">
              <input
                type="email"
                placeholder="Enter your email"
              />

              <button>
                Join Waitlist →
              </button>
            </div>

            <p className="privacyText">
              Early access · Exclusive benefits · No spam
            </p>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;