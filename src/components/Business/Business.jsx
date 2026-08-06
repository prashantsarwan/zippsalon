import "./Business.css";

const features = [
  {
    title: "Calendar & CRM",
    desc: "Every booking, walk-in and regular client in one timeline with complete history.",
  },
  {
    title: "Staff & Commissions",
    desc: "Track staff performance, commissions and daily revenue effortlessly.",
  },
  {
    title: "Marketplace",
    desc: "Order salon products and consumables directly at partner prices.",
  },
  {
    title: "Zero Commission",
    desc: "Keep 100% of your earnings during the first launch phase.",
  },
];

export default function Business() {
  return (
    <section className="business" id="business">
      <div className="businessLeft">
        <span className="businessTag">FOR SALONS</span>

        <h2>
          Run your whole
          <br />
          salon from one
          <br />
          screen.
        </h2>

        <p>
          Bookings, staff, stock and money in one place — built for a 3-chair studio in Sector 18 as much as a 5-branch chain. We're onboarding founding partners across Noida, Greater Noida, Ghaziabad and Delhi now.
        </p>

        <button className="businessBtn">
          Grow your salon →
        </button>
      </div>

      <div className="businessRight">
        {features.map((item, index) => (
          <div className="businessCard" key={index}>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}