import { useEffect, useState } from "react";
import "./Countdown.css";

const Countdown = () => {
  const launchDate = new Date("September 1, 2026 00:00:00").getTime();

  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = launchDate - now;

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((distance / (1000 * 60)) % 60),
        seconds: Math.floor((distance / 1000) % 60),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="countdown">

      <p className="countdownTitle">Doors Open In</p>

      <div className="countdownGrid">

        <div>
          <h2>{timeLeft.days}</h2>
          <span>Days</span>
        </div>

        <div>
          <h2>{timeLeft.hours}</h2>
          <span>Hours</span>
        </div>

        <div>
          <h2>{timeLeft.minutes}</h2>
          <span>Minutes</span>
        </div>

        <div>
          <h2>{timeLeft.seconds}</h2>
          <span>Seconds</span>
        </div>

      </div>

    </div>
  );
};

export default Countdown;