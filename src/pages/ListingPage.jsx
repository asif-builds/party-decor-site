import { useParams, Link } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import {
  categories,
  birthdayPackages,
  balloonPackages,
  kidsPackages,
  anniversaryPackages,
  roomPackages,
  housePackages,
  babyPackages,
} from "../data/data";

export const ListingPage = () => {
  const { slug } = useParams();

  // Find category based on URL slug
  const category = categories.find((c) => c.slug === slug);

  // Map category types to their respective data arrays
  const dataMap = {
    birthday: birthdayPackages,
    balloon: balloonPackages,
    kids: kidsPackages,
    anniversary: anniversaryPackages,
    room: roomPackages,
    house: housePackages,
    baby: babyPackages,
  };

  const services = dataMap[category?.type] || [];

  if (!category) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-bold text-slate-800">
          Category not found
        </h1>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <main className="listing-page-wrapper">
        <div className="listing-container">
          {/* Header Section */}
          <header className="listing-header">
            <div className="listing-title-row">
              <div className="title-line" />
              <h1 className="listing-title">{category.name}</h1>
              <div className="title-line" />
            </div>
            <p className="listing-subtitle">
              Premium {category.name.toLowerCase()} setups for your special day
            </p>
          </header>

          {/* Grid Section */}
          <div className="listing-grid">
            {services.map((item, index) => (
              <Link
                to={`/service/${item.id}`}
                key={index}
                className="listing-card-link"
              >
                <div className="package-card">
                  {/* Uniform Image Ratio */}
                  <div className="package-image-wrapper">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="package-img"
                    />
                  </div>

                  {/* Flexible Content Area */}
                  <div className="package-content">
                    <h3 className="package-title">{item.name}</h3>

                    <div className="price-group">
                      <span className="package-price">₹{item.price}</span>
                      {item.originalPrice && (
                        <span className="package-original-price">
                          ₹{item.originalPrice}
                        </span>
                      )}
                    </div>

                    {/* mt-auto forces the button to the bottom line */}
                    <button className="package-btn">View Details</button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </>
  );
};
