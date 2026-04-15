import { items } from "../data/data.js";

export const TrustBar = () => {
  return (
    <section className="trust-bar-v2">
      <div className="trust-container-v2">
        {/* Heading */}
        <div className="trust-heading">
          <div className="trust-title-row">
            <div className="title-line" />
            <h2 className="trust-main-title">Kolkata's No.1 Decor</h2>
            <div className="title-line" />
          </div>
          <p className="trust-subtitle">
            Trusted by 1000+ Clients Across Kolkata
          </p>
        </div>

        {items.map((item, index) => (
          <div key={index} className="trust-card">
            <div className="trust-icon-wrapper">
              <span className="trust-icon-v2">{item.icon}</span>
            </div>
            <div className="trust-content">
              <h3 className="trust-title">{item.text}</h3>
              <p className="trust-sub">{item.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
