import { BentoGridPattern1 } from "../../components";
import { siteContent } from "../../content/siteContent";

// Grid placement for the 6 cards, in order (3 small, 1 wide, 2 medium).
const cardLayout = [
  "lg:col-span-2 lg:row-span-2",
  "lg:col-span-2 lg:row-span-2",
  "lg:col-span-2 lg:row-span-2",
  "lg:col-span-6 lg:row-span-2",
  "lg:col-span-3 lg:row-span-2",
  "lg:col-span-3 lg:row-span-2",
];
const WIDE_CARD_INDEX = 3;

const FeaturesSection = () => {
  return (
    <section aria-label="Features" className="p-4 sm:p-6 md:p-10">
      <div className="max-w-[90rem] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 auto-rows-[minmax(18rem,auto)] gap-1">
          {siteContent.featuresGrid.map((card, index) =>
            index === WIDE_CARD_INDEX ? (
              <div
                key={card.title.join(" ")}
                className={`relative ${cardLayout[index]} rounded-3xl overflow-hidden bg-primary-100 shadow-xl border-[2px] border-gray-200`}
              >
                <img
                  src={card.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover opacity-80"
                />
                <div className="relative z-10 p-6 sm:p-10 max-w-4xl">
                  <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold text-gray-900">
                    {card.title.join(" ")}
                  </h2>
                  <p className="mt-4 text-sm sm:text-base md:text-lg text-gray-700 max-w-2xl">
                    {card.text}
                  </p>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent" />
              </div>
            ) : (
              <BentoGridPattern1
                key={card.title.join(" ")}
                cardHeading={card.title}
                cardSubHeading={card.text}
                cardImg={card.image}
                classes={cardLayout[index] ?? ""}
              />
            ),
          )}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
