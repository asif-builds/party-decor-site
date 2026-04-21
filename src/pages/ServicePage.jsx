import { useParams } from "react-router-dom";
import { useState } from "react";
import { Navbar } from "../components/Navbar";
import emailjs from "emailjs-com";

import {
  birthdayPackages,
  balloonPackages,
  kidsPackages,
  anniversaryPackages,
  roomPackages,
  housePackages,
  babyPackages,
} from "../data/data";

export const ServicePage = () => {
  const { id } = useParams(); // ✅ only id

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    address: "",
  });

  // ✅ combine all services
  const allServices = [
    ...birthdayPackages,
    ...balloonPackages,
    ...kidsPackages,
    ...anniversaryPackages,
    ...roomPackages,
    ...housePackages,
    ...babyPackages,
  ];

  // ✅ find service by id
  const service = allServices.find((item) => item.id === id);

  if (!service) {
    return <div className="error-state">Service not found</div>;
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const sendWhatsApp = () => {
    if (!form.name || !form.phone) {
      alert("Please fill name and phone");
      return;
    }

    const message = `🎉 New Booking Request

Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email}
Date: ${form.date}
Address: ${form.address}

Service: ${service.name}
Price: ₹${service.price}`;

    const url = `https://wa.me/918013071196?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
  };

  const sendEmail = () => {
    if (!form.name || !form.phone || !form.email) {
      alert("Please fill required fields");
      return;
    }

    emailjs
      .send(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        {
          ...form,
          service: service.name,
          price: service.price,
        },
        "YOUR_PUBLIC_KEY",
      )
      .then(() => alert("Email sent successfully!"))
      .catch(() => alert("Failed to send email"));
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
                <span className="current-price">₹{service.price}</span>

                {service.originalPrice && (
                  <span className="old-price">₹{service.originalPrice}</span>
                )}
              </div>
            </div>

            {/* FORM */}
            <div className="booking-form">
              <h3 className="form-title">Book Your Decoration</h3>

              <div className="input-group">
                <input
                  name="name"
                  placeholder="Full Name"
                  onChange={handleChange}
                  className="vibe-input"
                />

                <input
                  name="phone"
                  placeholder="Mobile Number"
                  onChange={handleChange}
                  className="vibe-input"
                />

                <input
                  name="email"
                  placeholder="Email Address"
                  onChange={handleChange}
                  className="vibe-input"
                />

                <input
                  name="date"
                  type="date"
                  onChange={handleChange}
                  className="vibe-input"
                />

                <textarea
                  name="address"
                  placeholder="Event Address"
                  onChange={handleChange}
                  className="vibe-textarea"
                />
              </div>

              <div className="action-buttons">
                <button onClick={sendWhatsApp} className="whatsapp-btn">
                  Book on WhatsApp
                </button>

                <button onClick={sendEmail} className="email-btn">
                  Book via Email
                </button>
              </div>

              <p className="form-note">
                We’ll contact you instantly to confirm the vibes!
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};
