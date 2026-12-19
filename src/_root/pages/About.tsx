import {
  AboutHeroSection,
  LogosMarque,
  CTA,
  Team,
  Testimonial,
  FAQs,
} from "../../components";
import usePageMeta from "../../utils/usePageMeta";

const About = () => {
  usePageMeta("about");

  return (
    <>
      <AboutHeroSection />
      <LogosMarque />
      <Team />
      <Testimonial />
      <FAQs />
      <CTA />
    </>
  );
};

export default About;
