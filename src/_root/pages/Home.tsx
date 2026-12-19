import {
  CTA,
  FeaturesSection,
  HeroSection,
  HowItWorks,
  PricingSection,
  Testimonial,
  LogosMarque,
  FAQs,
} from "../../components";
import usePageMeta from "../../utils/usePageMeta";

const Home = () => {
  usePageMeta("home");

  return (
    <>
      <HeroSection />
      <LogosMarque />
      <FeaturesSection />
      <HowItWorks />
      <PricingSection />
      <Testimonial />
      <FAQs />
      <CTA />
    </>
  );
};

export default Home;
