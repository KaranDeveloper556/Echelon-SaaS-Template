import { CTA, PricingSection } from "../../components";
import PageHero from "../../components/molecules/PageHero";
import { siteContent } from "../../content/siteContent";
import usePageMeta from "../../utils/usePageMeta";

const { pricingPage } = siteContent;

const Pricing = () => {
  usePageMeta("pricing");

  return (
    <>
      <section className="relative w-full p-4 overflow-hidden">
        <PageHero
          heading={pricingPage.heading}
          accent={pricingPage.headingAccent}
        />
      </section>

      <PricingSection />

      <CTA />
    </>
  );
};

export default Pricing;
