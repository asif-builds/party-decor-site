export const PackageCard = ({ pkg }) => {
  return (
    <div className="package-card">
      {/* Image */}
      <div
        className="package-image"
        style={{ backgroundImage: `url(${pkg.image})` }}
      ></div>

      {/* Content */}
      <div className="package-content">
        <h3 className="package-title">{pkg.title}</h3>

        <p className="package-price">{pkg.price}</p>

        <ul className="package-features">
          {pkg.features.map((feature, index) => (
            <li key={index}>• {feature}</li>
          ))}
        </ul>

        <button className="btn-primary w-full mt-4">Book on WhatsApp</button>
      </div>
    </div>
  );
};
