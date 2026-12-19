import { CTA, SectionHeading, LargeFeatureCard } from "../../components";
import { siteContent } from "../../content/siteContent";
import usePageMeta from "../../utils/usePageMeta";

const { featuresPage } = siteContent;

const Features = () => {
  usePageMeta("features");

  return (
    <>
      <section className="Features-section flex flex-col gap-16 py-16">
        <SectionHeading
          level="h1"
          label={featuresPage.label}
          heading={featuresPage.heading}
          description={featuresPage.description}
        />

        <div className="mx-auto max-w-6xl flex flex-col gap-20 px-4">
          {featuresPage.items.map((item, index) => (
            <LargeFeatureCard
              key={item.title}
              title={item.title}
              description={item.description}
              features={item.points}
              image={item.image}
              reverse={index % 2 !== 0}
            />
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
};

export default Features;
