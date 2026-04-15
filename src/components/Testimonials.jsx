import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, Navigation } from "swiper/modules";
import { reviews } from "../data/data";

export const Testimonials = () => {
  return (
    <section className="testimonials-section">
      <div className="section-container">
        <div className="heading-with-lines">
          <div className="title-line"></div>
          <h2 className="section-title">Client Stories</h2>
          <div className="title-line"></div>
        </div>

        <div className="swiper-outer-wrapper">
          {/* Custom Prev Arrow */}
          <button className="swiper-nav-btn swiper-testimonial-prev">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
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

          {/* Custom Next Arrow */}
          <button className="swiper-nav-btn swiper-testimonial-next">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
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
              prevEl: ".swiper-testimonial-prev",
              nextEl: ".swiper-testimonial-next",
            }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true, dynamicBullets: false }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="testimonial-swiper"
          >
            {reviews.map((review, index) => (
              <SwiperSlide key={index} className="testimonial-slide">
                <div className="testimonial-card">
                  <span className="quote-icon">"</span>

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
                    <span className="client-name">{review.name}</span>
                    <span className="client-tag">{review.tag}</span>
                  </div>

                  <div className="testimonial-bg-accent"></div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};
