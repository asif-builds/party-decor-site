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
import { birthdayPackages, balloonPackages } from "../data/data.js";

export const Home = () => {
  return (
    <div>
      <Navbar />

      <Hero />
      <CategorySection />
      <PackageSlider title="Birthday Services" packages={birthdayPackages} />
      <PackageSlider title="Balloon Decorations" packages={balloonPackages} />
      <Packages />
      <TrustBar />
      <PackageSlider
        title="Kids Theme Decorations"
        packages={birthdayPackages}
      />
      <PackageSlider
        title="Anniversary Decorations"
        packages={balloonPackages}
      />
      <HowItWorks />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
};
