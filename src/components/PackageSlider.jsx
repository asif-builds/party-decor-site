import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

import "swiper/css";

export const PackageSlider = ({ title, packages = [], slug }) => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <div className="pkg-slider-wrapper">
      {/* Header */}
      <div className="pkg-slider-header">
        <div>
          <h2 className="pkg-slider-title">{title}</h2>
          <div className="title-line" />
        </div>

        <Link to={`/${slug}`} className="pkg-view-all">
          View All <ChevronRight size={16} />
        </Link>
      </div>

      {/* Slider Wrapper */}
      <div className="pkg-slider-relative">
        {/* Arrows */}
        <button ref={prevRef} className="pkg-arrow pkg-arrow--prev">
          ‹
        </button>
        <button ref={nextRef} className="pkg-arrow pkg-arrow--next">
          ›
        </button>

        {/* Swiper */}
        <Swiper
          modules={[Navigation]}
          navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
          onSwiper={(swiper) => {
            // Re-init after refs are attached
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
            swiper.navigation.destroy();
            swiper.navigation.init();
            swiper.navigation.update();
          }}
          spaceBetween={16}
          slidesPerView={1.2}
          grabCursor={true}
          breakpoints={{
            480: { slidesPerView: 1.4 },
            640: { slidesPerView: 2.2 },
            1024: { slidesPerView: 4 },
          }}
        >
          {packages.map((pkg) => (
            <SwiperSlide key={pkg.id || pkg.name}>
              <Link to={`/service/${pkg.id}`} className="group block">
                <div className="pkg-card-image-wrapper">
                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    className="pkg-card-img"
                  />
                  {pkg.discount && (
                    <div className="pkg-discount-badge">
                      {pkg.discount}% OFF
                    </div>
                  )}
                </div>

                <div className="pkg-card-body">
                  <h3 className="pkg-card-name">{pkg.name}</h3>
                  <div className="pkg-card-footer">
                    <p className="pkg-card-price">
                      ₹{pkg.price.toLocaleString("en-IN")}
                      {pkg.originalPrice && (
                        <span className="pkg-original-price">
                          ₹{pkg.originalPrice.toLocaleString("en-IN")}
                        </span>
                      )}
                    </p>
                    <span className="pkg-book-btn">Book Now</span>
                  </div>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};
