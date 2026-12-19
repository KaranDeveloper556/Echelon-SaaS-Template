import { CTA, ContactHeroSection, FAQs } from "../../components";
import usePageMeta from "../../utils/usePageMeta";

const Contact = () => {
  usePageMeta("contact");

  return (
    <>
      <ContactHeroSection />
      <FAQs />
      <CTA />
    </>
  );
};

export default Contact;
