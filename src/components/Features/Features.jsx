import "./Features.css";
import FeatureCard from "../FeatureCard/FeatureCard";

const Features = () => {
  return (
    <section className="features" id="features">

      <div className="sectionHeading">


        <h2>
          Book it. Change it.
          <br />
          <span> Forget about it.</span>
        </h2>
        <br />
        <span>Real availability from real salons near you, priced upfront. Pick a stylist, pick a slot, done — before your auto reaches the gate.</span>
      </div>

      <div className="featuresGrid">

        <FeatureCard
          icon="📅"
          title="Live Availability"
          description="Every chair you see is open right now on the salon's own calendar. No callbacks, no madam thoda wait kar lijiye."
        />

        <FeatureCard
          icon="✨"
          title="AI Style Advisor"
          description="Scan your face shape and get cuts, colours and beard shapes that suit it — with the stylists nearby who do them well."
        />

        <FeatureCard
          icon="💇"
          title="Virtual Try-On"
          description="Try a hairstyle or shade on your own photo before anyone picks up a scissor."
        />

        <FeatureCard
          icon="💳"
          title="ZippCash"
          description="Top up once, pay anywhere on ZippSalon, and earn back on every visit."
        />

        <FeatureCard
          icon="🤝"
          title="Referral Rewards"
          description="Share your code. They get their first booking discounted, you get ZippCash."
        />


      </div>

    </section>
  );
};

export default Features;