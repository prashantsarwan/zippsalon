import "./FeatureCard.css";

const FeatureCard = ({
  title,
  description,
  icon,
}) => {
  return (
    <div className="featureCard">

      <div className="featureIcon">
        {icon}
      </div>

      <h3 className="featureTitle">
        {title}
      </h3>

      <p className="featureDescription">
        {description}
      </p>

    </div>
  );
};

export default FeatureCard;