import { categories } from "../data/data.js";
import { Link } from "react-router-dom";

export const CategorySection = () => {
  return (
    <section className="category-section" id="packages">
      <div className="category-container">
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

        {/* GRID */}
        <div className="category-grid">
          {categories.map((cat) => (
            <Link
              to={`/${cat.slug}`}
              key={cat.id}
              className="category-item group"
            >
              <div className="category-image-wrapper">
                <img src={cat.image} alt={cat.name} className="category-img" />
              </div>

              <p className="category-text">{cat.name}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
