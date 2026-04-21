export const CTA = () => {
  return (
    <section className="cta-section" id="contact">
      {/* Decorative background blobs */}
      <div className="cta-blob-top"></div>
      <div className="cta-blob-bottom"></div>

      <div className="cta-container">
        <div className="cta-card">
          <div className="cta-content">
            <h2 className="cta-title">
              Ready to host the <br />
              <span className="cta-title-highlight">perfect celebration?</span>
            </h2>
            <p className="cta-description">
              From intimate birthdays to grand corporate events, we handle the
              logistics so you can focus on the vibe.
            </p>

            <div className="cta-actions">
              <button className="btn-cta-primary">Book Your Date</button>
              <button className="btn-cta-outline">View Packages</button>
            </div>
          </div>

          {/* Floating decorative elements inside the card */}
          <div className="cta-inner-accent-top"></div>
          <div className="cta-inner-accent-bottom"></div>
        </div>
      </div>
    </section>
  );
};
