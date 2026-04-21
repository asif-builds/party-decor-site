import { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, Navigation } from "swiper/modules";
import { reviews } from "../data/data";

export const Testimonials = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section className="testimonials-section" id="testimonials">
      <div className="section-container">
        <div className="heading-with-lines">
          <div className="title-line"></div>
          <h2 className="section-title">Client Stories</h2>
          <div className="title-line"></div>
        </div>

        <div className="swiper-outer-wrapper">
          <button
            ref={prevRef}
            className="swiper-nav-btn swiper-testimonial-prev"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={3}
              stroke="currentColor"
              className="nav-icon"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 19.5L8.25 12l7.5-7.5"
              />
            </svg>
          </button>

          <button
            ref={nextRef}
            className="swiper-nav-btn swiper-testimonial-next"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={3}
              stroke="currentColor"
              className="nav-icon"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.25 4.5l7.5 7.5-7.5 7.5"
              />
            </svg>
          </button>

          <Swiper
            modules={[Pagination, Autoplay, Navigation]}
            spaceBetween={24}
            slidesPerView={1}
            loop={true}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            onSwiper={(swiper) => {
              // Re-init navigation after refs are attached
              setTimeout(() => {
                if (swiper.params && swiper.navigation) {
                  swiper.params.navigation.prevEl = prevRef.current;
                  swiper.params.navigation.nextEl = nextRef.current;
                  swiper.navigation.destroy();
                  swiper.navigation.init();
                  swiper.navigation.update();
                }
              });
            }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 2, spaceBetween: 24 },
              1024: { slidesPerView: 3, spaceBetween: 24 },
            }}
            className="testimonial-swiper"
          >
            {reviews.map((review, index) => (
              <SwiperSlide key={index} className="testimonial-slide">
                <div className="testimonial-card">
                  <div className="rating-container">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className={`star ${i < review.rating ? "active" : "inactive"}`}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <p className="testimonial-text">"{review.text}"</p>
                  <div className="client-info-footer">
                    <div className="client-details">
                      <span className="client-name">{review.name}</span>
                      <span className="client-tag">{review.tag}</span>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};
