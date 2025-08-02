import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BuyersGuide from "@/components/BuyersGuide";
import FinancialTools from "@/components/FinancialTools";
import FeaturedListings from "@/components/FeaturedListings";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import MarketStats from "@/components/MarketStats";
import MortgageCalculator from "@/components/MortgageCalculator";
import FAQ from "@/components/FAQ";
import BlogPreview from "@/components/BlogPreview";
import NewsletterSignup from "@/components/NewsletterSignup";
import Footer from "@/components/Footer";

const HomePage = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <MarketStats />
      <BuyersGuide />
      <FinancialTools />
      <MortgageCalculator />
      <FeaturedListings />
      <AboutSection />
      <ServicesSection />
      <TestimonialsSection />
      <BlogPreview />
      <FAQ />
      <ContactSection />
      <NewsletterSignup />
      <Footer />
    </div>
  );
};

export default HomePage;
