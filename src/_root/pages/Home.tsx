import {
  CTA,
  FeaturesSection,
  HeroSection,
  HowItWorks,
  PricingSection,
  Testimonial,
  LogosMarque,
  FAQs
} from "../../components";

const Home = () => {
  return (
    <>
      <header>
        <HeroSection />
      </header>
      <main>
        <LogosMarque />
        <FeaturesSection />
        <HowItWorks />
        <PricingSection />
        <Testimonial />
        <FAQs />
        <CTA />
      </main>
    </>
  );
};

export default Home;
