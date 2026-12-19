import { FiCheck, FiX } from "react-icons/fi";
import ActionElement from "../atom/ActionElement";

export interface FeatureItem {
  name: string;
  included: boolean;
}

interface PricingCardProps {
  planName: string;
  price: number;
  currency?: string;
  period?: string;
  /** Small line under the price, e.g. "Billed $144 yearly". */
  billingNote?: string;
  subtitle: string;
  features?: FeatureItem[];
  services?: string[];
  buttonText?: string;
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
  /** Where the plan button goes: an internal path or a full URL. */
  buttonLink?: string;
  /** Marks the plan as recommended (badge + ring). */
  highlight?: boolean;
  highlightLabel?: string;
  /** Shared across cards so every plan expands together. */
  showAllFeatures?: boolean;
  onToggleFeatures?: () => void;
  /** How many feature rows show while collapsed. */
  collapsedCount?: number;
  featuresId?: string;
  showAllLabel?: string;
  showLessLabel?: string;
}

const PricingCard = ({
  planName,
  price,
  currency = "$",
  period = "month",
  billingNote,
  subtitle,
  features = [],
  services = [],
  buttonText = "Get Started",
  gradientFrom = "from-orange-400",
  gradientVia = "via-orange-500",
  gradientTo = "to-amber-600",
  buttonLink,
  highlight = false,
  highlightLabel = "Most popular",
  showAllFeatures = false,
  onToggleFeatures,
  collapsedCount = 4,
  featuresId,
  showAllLabel,
  showLessLabel = "Show fewer features",
}: PricingCardProps) => {
  const canCollapse = features.length > collapsedCount;
  const visibleFeatures =
    showAllFeatures || !canCollapse
      ? features
      : features.slice(0, collapsedCount);

  return (
    <div
      className={`bg-gradient-to-br ${gradientFrom} ${gradientVia} ${gradientTo} rounded-3xl shadow-2xl p-6 md:p-8 w-full relative overflow-hidden h-full flex flex-col transition-transform duration-300 ${
        highlight ? "ring-4 ring-secondary-400 lg:-translate-y-3" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-3 mb-2 md:mb-4">
        <h3 className="text-sm md:text-lg font-semibold text-gray-300">
          {planName}
        </h3>
        {highlight && (
          <span className="shrink-0 rounded-full bg-secondary-400 px-3 py-1 text-xs font-bold uppercase tracking-wide text-secondary-darkest">
            {highlightLabel}
          </span>
        )}
      </div>

      <div className="mb-1">
        <span className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
          {currency}
          {price.toLocaleString()}
        </span>
        <span className="text-xl md:text-2xl text-white/95 ml-2">
          /{period}
        </span>
      </div>
      <p className="mb-3 md:mb-4 min-h-5 text-sm font-semibold text-secondary-300">
        {billingNote}
      </p>

      <p className="text-white/60 text-base md:text-md mb-6">{subtitle}</p>

      <ActionElement
        to={buttonLink}
        className={`block text-center font-semibold px-6 py-3 rounded-xl mb-6 transition-all duration-300 w-full ${
          highlight
            ? "bg-secondary-400 text-secondary-darkest hover:bg-secondary-300"
            : "bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm border border-white/30"
        }`}
      >
        {buttonText}
      </ActionElement>

      {features.length > 0 && (
        <div className="mb-6">
          <ul id={featuresId} className="space-y-3">
            {visibleFeatures.map((feature) => (
              <li key={feature.name} className="flex items-start gap-3">
                {feature.included ? (
                  <FiCheck
                    className="mt-0.5 h-5 w-5 shrink-0 text-white"
                    aria-label="Included"
                  />
                ) : (
                  <FiX
                    className="mt-0.5 h-5 w-5 shrink-0 text-white/40"
                    aria-label="Not included"
                  />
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
              </li>
            ))}
          </ul>

          {canCollapse && onToggleFeatures && (
            <button
              type="button"
              onClick={onToggleFeatures}
              aria-expanded={showAllFeatures}
              aria-controls={featuresId}
              className="mt-4 cursor-pointer text-sm font-medium text-white/90 hover:text-white underline underline-offset-4 transition"
            >
              {showAllFeatures
                ? showLessLabel
                : (showAllLabel ?? `Show all ${features.length} features`)}
            </button>
          )}
        </div>
      )}

      {services.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-auto">
          {services.map((service) => (
            <span
              key={service}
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
