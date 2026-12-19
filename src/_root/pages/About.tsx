import {
  AboutHeroSection,
  LogosMarque,
  CTA,
  Team,
  Testimonial,
  FAQs
} from "../../components";

const About = () => {
  return (
    <>
      <header>
        <AboutHeroSection />
      </header>
      <main>
        <LogosMarque />
        <Team />
        <Testimonial />
        <FAQs />
        <CTA />
      </main>
    </>
  );
};

export default About;
