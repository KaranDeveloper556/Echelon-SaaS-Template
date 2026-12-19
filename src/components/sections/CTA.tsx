import { Button } from "../index";
import { siteContent } from "../../content/siteContent";

const { brand, cta, settings } = siteContent;

// Positions of the four floating decoration images.
const decorations = [
  "-top-20 -left-20 rotate-[-30deg]",
  "top-6 -right-20 rotate-[30deg]",
  "-bottom-20 left-8 rotate-[30deg]",
  "-bottom-20 -right-20 rotate-[-30deg]",
];

const CTA = () => {
  return (
    <section className="relative w-full px-3 sm:px-6 md:px-10 py-8">
      <div className="relative mx-auto max-w-[90rem] rounded-3xl bg-radial from-primary-200 to-primary-dark overflow-hidden text-center py-10 sm:py-12 md:py-16">
        {/* CTA - Decoration images */}
        <div
          className="absolute inset-0 z-0 pointer-events-none"
          aria-hidden="true"
        >
          {decorations.map((position) => (
            <img
              key={position}
              src={cta.decorationImage}
              alt=""
              loading="lazy"
              decoding="async"
              className={`absolute h-36 sm:h-52 lg:h-64 ${position}`}
            />
          ))}
        </div>

        {/* CTA - Content */}
        <div className="relative z-10 flex flex-col items-center gap-4 px-4">
          <div className="inline-flex items-center gap-4 bg-white rounded-xl px-4 py-2">
            <img
              src={brand.logo}
              className="h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 object-contain"
              alt=""
              loading="lazy"
            />
            <p className="font-extrabold text-2xl sm:text-3xl">{brand.name}</p>
          </div>

          <h2 className="font-heading font-extrabold leading-[0.95]">
            {cta.headingLines.map((line) => (
              <span
                key={line}
                className="block text-4xl sm:text-6xl md:text-7xl lg:text-[6.5rem]"
              >
                {line}{" "}
              </span>
            ))}
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-gray-900/80 max-w-xl sm:max-w-2xl">
            {cta.description}
          </p>

          <div className="pt-2">
            <Button value={cta.buttonLabel} to={settings.getStartedUrl} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
