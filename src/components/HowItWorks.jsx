import { steps } from "../data/data";

export const HowItWorks = () => {
  return (
    <section className="how-it-works-section">
      <div className="section-container">
        {/* Heading with Side Lines */}
        <div className="heading-with-lines">
          <div className="title-line"></div>
          <h2 className="section-title">How It Works</h2>
          <div className="title-line"></div>
        </div>

        <div className="steps-grid">
          {steps.map((step, index) => (
            <div key={index} className="step-card group">
              <span className="step-number">STEP 0{index + 1}</span>

              <div className="step-icon-box">{step.icon}</div>

              <h3 className="step-title">{step.title}</h3>

              <p className="step-description">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
