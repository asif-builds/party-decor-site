import { Link } from "react-router-dom";

export const PackageCard = ({ pkg }) => {
  return (
    <Link to={`/service/${pkg.id}`} className="block group">
      <div className="package-card">
        {/* Image */}
        <div
          className="package-image"
          style={{ backgroundImage: `url(${pkg.image})` }}
        ></div>

        {/* Content */}
        <div className="package-content">
          <h3 className="package-title">{pkg.title}</h3>

          <p className="package-price">₹{pkg.price.toLocaleString("en-IN")}</p>

          <ul className="package-features">
            {pkg.features.map((feature, index) => (
              <li key={index}>• {feature}</li>
            ))}
          </ul>

          {/* Button (still clickable but inside link) */}
          <span className="btn-primary w-full mt-4 text-center block">
            Book Now
          </span>
        </div>
      </div>
    </Link>
  );
};
