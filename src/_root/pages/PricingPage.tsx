import { CTA, PricingSection } from "../../components";

const Pricing = () => {
  return (
    <>
      {/* Pricing Main Heaing */}
      <section className="main-pricing-heading relative w-full p-4 overflow-hidden">
        {/* About Hero Section - Main Heading */}
        <div className="aboutHeroWapper bg-[radial-gradient(circle,_var(--color-primary-500)_40%,_var(--color-primary-darkest)_100%)] py-[8rem] px-[4rem] text-center mx-auto max-w-[100rem] rounded-2xl">
          <div className="text-4xl mx-auto md:text-7xl font-heading font-extrabold text-center text-white uppercase text-bg-color max-w-[65rem]">
            <p>
              Invest in clarity, speed, and team performance -{" "}
              <span className="text-secondary-300">Echelon</span>
            </p>
          </div>
        </div>
      </section>

      <PricingSection />

      <CTA />
    </>
  );
};

export default Pricing;
