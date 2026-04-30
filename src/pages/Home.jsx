import { useEffect } from "react";

import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { TrustBar } from "../components/TrustBar";
import { Packages } from "../components/Packages";
import { CategorySection } from "../components/CategorySection";
import { HowItWorks } from "../components/HowItWorks";
import { Testimonials } from "../components/Testimonials";
import { CTA } from "../components/CTA";
import { Footer } from "../components/Footer";
import { PackageSlider } from "../components/PackageSlider";

import {
  birthdayPackages,
  balloonPackages,
  kidsPackages,
  anniversaryPackages,
} from "../data/data.js";

export const Home = () => {
  // ✅ Scroll to top when coming to home
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div>
      <Navbar />

      {/* ✅ HOME */}
      <section id="home">
        <Hero />
      </section>

      {/* ✅ PACKAGES (this is what navbar scrolls to) */}
      <section id="packages">
        <CategorySection />

        <PackageSlider
          title="Birthday Services"
          packages={birthdayPackages}
          slug="birthday-services"
        />

        <PackageSlider
          title="Balloon Decorations"
          packages={balloonPackages}
          slug="balloon-decorations"
        />

        <Packages />

        <TrustBar />

        <PackageSlider
          title="Kids Theme Decorations"
          packages={kidsPackages}
          slug="kids-theme"
        />

        <PackageSlider
          title="Anniversary Decorations"
          packages={anniversaryPackages}
          slug="anniversary-decor"
        />
      </section>

      <HowItWorks />
      <Testimonials />

      {/* ✅ CONTACT / CTA */}
      <section id="contact">
        <CTA />
      </section>

      <Footer />
    </div>
  );
};
