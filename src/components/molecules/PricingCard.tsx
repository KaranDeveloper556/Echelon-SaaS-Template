import { useState } from "react";

interface FeatureItem {
  name: string;
  included: boolean;
}

interface PricingCardProps {
  planName: string;
  price: number;
  currency?: string;
  period?: string;
  subtitle: string;
  features?: FeatureItem[];
  services?: string[];
  buttonText?: string;
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
  onButtonClick?: (planName: string) => void;
}

const PricingCard = ({
  planName,
  price,
  currency = "$",
  period = "month",
  subtitle,
  features = [],
  services = [],
  buttonText = "Get Started",
  gradientFrom = "from-orange-400",
  gradientVia = "via-orange-500",
  gradientTo = "to-amber-600",
  onButtonClick,
}: PricingCardProps) => {
  const [showAll, setShowAll] = useState(false);

  const visibleFeatures = showAll ? features : features.slice(0, 3);

  const handleClick = () => {
    onButtonClick?.(planName);
  };

  return (
    <div
      className={`bg-gradient-to-br ${gradientFrom} ${gradientVia} ${gradientTo} rounded-3xl shadow-2xl p-6 md:p-8 w-full relative overflow-hidden h-full flex flex-col`}
    >
      <h2 className="text-sm md:text-lg font-semibold text-gray-300 mb-2 md:mb-4">
        {planName}
      </h2>

      <div className="mb-3 md:mb-4">
        <span className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
          {currency}
          {price.toLocaleString()}
        </span>
        <span className="text-xl md:text-2xl text-white/95 ml-2">
          /{period}
        </span>
      </div>

      <p className="text-white/60 text-base md:text-md mb-6">
        {subtitle}
      </p>

      <button
        onClick={handleClick}
        className="bg-white/20 hover:bg-white/30 text-white font-semibold px-6 py-3 rounded-xl mb-6 transition-all duration-300 backdrop-blur-sm border border-white/30 w-full"
      >
        {buttonText}
      </button>

      {features.length > 0 && (
        <div className="relative mb-4">
          <div
            className={`space-y-3 transition-all duration-300 ${
              !showAll ? "max-h-[8.5rem] overflow-hidden" : ""
            }`}
          >
            {visibleFeatures.map((feature, index) => (
              <div key={index} className="flex items-center gap-3">
                {feature.included ? (
                  <svg
                    className="w-5 h-5 text-white flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                ) : (
                  <svg
                    className="w-5 h-5 text-white/40 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                )}

                <span
                  className={`text-sm md:text-base ${
                    feature.included
                      ? "text-white/95"
                      : "text-white/40 line-through"
                  }`}
                >
                  {feature.name}
                </span>
              </div>
            ))}
          </div>

          {!showAll && features.length > 3 && (
            <div className="absolute bottom-0 left-0 w-full h-10 pointer-events-none" />
          )}

          {features.length > 3 && (
            <button
              onClick={() => setShowAll(!showAll)}
              className="mt-3 text-sm font-medium text-white/90 hover:text-white underline underline-offset-4 transition"
            >
              {showAll ? "Show less" : "Show more"}
            </button>
          )}
        </div>
      )}

      {services.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-auto">
          {services.map((service, index) => (
            <span
              key={index}
              className="px-3 py-1.5 rounded-full border border-white/40 text-white/95 text-xs font-medium bg-white/10 backdrop-blur-sm"
            >
              {service}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default PricingCard;
