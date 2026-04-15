import { PackageCard } from "./PackageCard";
import { packages } from "../data/data.js";

export const Packages = () => {
  return (
    <section id="packages" className="packages-section">
      <div className="packages-container">
        {/* Heading */}
        <div className="packages-heading">
          <div className="packages-title-row">
            <div className="title-line" />
            <h2 className="packages-title">Our Popular Packages</h2>
            <div className="title-line" />
          </div>
          <p className="packages-subtitle">
            Choose from our most loved decoration setups
          </p>
        </div>

        <div className="packages-grid">
          {packages.map((pkg, index) => (
            <PackageCard key={index} pkg={pkg} />
          ))}
        </div>
      </div>
    </section>
  );
};
