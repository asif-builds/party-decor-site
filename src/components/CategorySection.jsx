import { categories } from "../data/data.js";

export const CategorySection = () => {
  return (
    <section className="category-section">
      <div className="category-container">
        {/* Heading Area */}
        <div className="category-heading">
          <div className="category-title-row">
            <div className="title-line" />
            <h2 className="category-title">Explore our categories</h2>
            <div className="title-line" />
          </div>
          <p className="category-subtitle">
            Handpicked themes for every celebration
          </p>
        </div>

        {/* Categories Grid */}
        <div className="category-grid">
          {categories.map((cat) => (
            <div key={cat.id} className="category-item group cursor-pointer">
              <div className="category-image-wrapper">
                <img src={cat.image} alt={cat.name} className="category-img" />
              </div>
              <p className="category-text">{cat.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
