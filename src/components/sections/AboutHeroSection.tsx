import PageHero from "../molecules/PageHero";
import { siteContent } from "../../content/siteContent";

const { about, brand } = siteContent;

const AboutHeroSection = () => {
  return (
    <section className="relative w-full p-4 overflow-hidden">
      <PageHero heading={about.heading} accent={about.headingAccent} />

      {/* Intro & Stats */}
      <div className="aboutPara relative w-full pt-12 md:pt-20 px-2 sm:px-8 md:px-16 mx-auto max-w-[90rem]">
        <p className="text-2xl md:text-5xl leading-snug md:leading-[1.25] text-gray-900">
          <span className="font-heading font-extrabold text-primary-700 md:pl-[20%]">
            {brand.name}
          </span>{" "}
          {about.intro}
        </p>

        <dl className="aboutStats mt-14 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          {about.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse gap-2">
              <dt className="text-sm md:text-base text-gray-600">
                {stat.label}
              </dt>
              <dd className="text-4xl md:text-7xl font-bold">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default AboutHeroSection;
