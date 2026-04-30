import { useParams } from "react-router-dom";
import { useState } from "react";
import { Navbar } from "../components/Navbar";

import {
  birthdayPackages,
  balloonPackages,
  kidsPackages,
  anniversaryPackages,
  roomPackages,
  housePackages,
  babyPackages,
} from "../data/data";

// Central contact — update once here, reflects everywhere
const WHATSAPP_NUMBER = "918013071196";

export const ServicePage = () => {
  const { id } = useParams();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    address: "",
  });

  const [errors, setErrors] = useState({});

  const allServices = [
    ...birthdayPackages,
    ...balloonPackages,
    ...kidsPackages,
    ...anniversaryPackages,
    ...roomPackages,
    ...housePackages,
    ...babyPackages,
  ];

  const service = allServices.find((item) => item.id === id);

  if (!service) {
    return <div className="error-state">Service not found</div>;
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2)
      newErrors.name = "Please enter your full name";
    if (!/^[6-9]\d{9}$/.test(form.phone))
      newErrors.phone = "Enter a valid 10-digit Indian mobile number";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Enter a valid email address";
    if (!form.date) newErrors.date = "Please select an event date";
    else {
      const selected = new Date(form.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selected < today) newErrors.date = "Event date cannot be in the past";
    }
    if (!form.address.trim())
      newErrors.address = "Please enter the event address";
    return newErrors;
  };

  const sendWhatsApp = () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const message = `🎉 New Booking Request

Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email || "Not provided"}
Event Date: ${form.date}
Address: ${form.address}

Service: ${service.name}
Price: ₹${service.price.toLocaleString("en-IN")}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <>
      <Navbar />

      <main className="service-detail-wrapper">
        <div className="service-detail-container">
          {/* LEFT SIDE */}
          <div className="service-visuals">
            <div className="main-image-container">
              <img
                src={service.image}
                alt={service.name}
                className="main-service-img"
              />
              {service.discount && (
                <div className="discount-tag">{service.discount}% OFF</div>
              )}
            </div>

            <div className="thumbnail-grid">
              {[1, 2, 3, 4].map((_, i) => (
                <div key={i} className="thumb-wrapper">
                  <img
                    src={service.image}
                    alt="thumbnail"
                    className="thumb-img"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="service-info-card">
            <div className="service-header">
              <h1 className="service-name">{service.name}</h1>
              <div className="service-price-row">
                <span className="current-price">
                  ₹{service.price.toLocaleString("en-IN")}
                </span>
                {service.originalPrice && (
                  <span className="old-price">
                    ₹{service.originalPrice.toLocaleString("en-IN")}
                  </span>
                )}
              </div>
            </div>

            {/* FORM */}
            <div className="booking-form">
              <h3 className="form-title">Book Your Decoration</h3>

              <div className="input-group">
                <div>
                  <input
                    name="name"
                    placeholder="Full Name *"
                    value={form.name}
                    onChange={handleChange}
                    className={`vibe-input ${errors.name ? "input-error" : ""}`}
                  />
                  {errors.name && <p className="field-error">{errors.name}</p>}
                </div>

                <div>
                  <input
                    name="phone"
                    placeholder="Mobile Number * (10 digits)"
                    value={form.phone}
                    onChange={handleChange}
                    maxLength={10}
                    className={`vibe-input ${errors.phone ? "input-error" : ""}`}
                  />
                  {errors.phone && (
                    <p className="field-error">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <input
                    name="email"
                    placeholder="Email Address (optional)"
                    value={form.email}
                    onChange={handleChange}
                    className={`vibe-input ${errors.email ? "input-error" : ""}`}
                  />
                  {errors.email && (
                    <p className="field-error">{errors.email}</p>
                  )}
                </div>

                <div>
                  <input
                    name="date"
                    type="date"
                    value={form.date}
                    onChange={handleChange}
                    className={`vibe-input ${errors.date ? "input-error" : ""}`}
                  />
                  {errors.date && <p className="field-error">{errors.date}</p>}
                </div>

                <div>
                  <textarea
                    name="address"
                    placeholder="Event Address *"
                    value={form.address}
                    onChange={handleChange}
                    className={`vibe-textarea ${errors.address ? "input-error" : ""}`}
                  />
                  {errors.address && (
                    <p className="field-error">{errors.address}</p>
                  )}
                </div>
              </div>

              <div className="action-buttons">
                <button onClick={sendWhatsApp} className="whatsapp-btn">
                  Book on WhatsApp
                </button>
              </div>

              <p className="form-note">
                We'll contact you instantly to confirm the vibes!
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};
