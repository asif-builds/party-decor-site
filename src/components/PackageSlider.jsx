import React, { useId } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

import "swiper/css";

export const PackageSlider = ({ title, packages = [], slug }) => {
  const id = useId();
  const prevClass = `prev-${id}`;
  const nextClass = `next-${id}`;

  return (
    <div className="pkg-slider-wrapper">
      {/* Header */}
      <div className="pkg-slider-header">
        <div>
          <h2 className="pkg-slider-title">{title}</h2>
          <div className="title-line" />
        </div>

        {/* ✅ VIEW ALL */}
        <Link to={`/${slug}`} className="pkg-view-all">
          View All <ChevronRight size={16} />
        </Link>
      </div>

      {/* Slider Wrapper */}
      <div className="pkg-slider-relative">
        {/* Arrows */}
        <button className={`${prevClass} pkg-arrow pkg-arrow--prev`}>‹</button>
        <button className={`${nextClass} pkg-arrow pkg-arrow--next`}>›</button>

        {/* Swiper */}
        <Swiper
          modules={[Navigation]}
          navigation={{ nextEl: `.${nextClass}`, prevEl: `.${prevClass}` }}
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
              {/* ✅ WHOLE CARD CLICKABLE */}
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
                      ₹{pkg.price}
                      {pkg.originalPrice && (
                        <span className="pkg-original-price">
                          ₹{pkg.originalPrice}
                        </span>
                      )}
                    </p>

                    {/* Optional: keep button but prevent double click */}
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
