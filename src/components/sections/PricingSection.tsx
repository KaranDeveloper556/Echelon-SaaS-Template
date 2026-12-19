import { useState } from "react";
import { PricingCard, SectionHeading } from "../index";
import type { FeatureItem } from "../molecules/PricingCard";
import { siteContent } from "../../content/siteContent";
import { fill, withQueryParam } from "../../utils/content";

type Billing = "monthly" | "yearly";

const { pricing, settings } = siteContent;

// Card colors you can pick per plan in siteContent.pricing.plans[].color.
const planColors: Record<string, { from: string; via: string; to: string }> = {
  purple: { from: "from-primary-400", via: "via-black", to: "to-primary-400" },
  lime: {
    from: "from-secondary-600",
    via: "via-black",
    to: "to-secondary-600",
  },
};

type FeatureRow = (typeof pricing.features)[number];

// Turns the shared feature rows into the list for one plan.
const featuresForPlan = (planId: string): FeatureItem[] =>
  pricing.features.map((row: FeatureRow) => {
    if ("text" in row && row.text) {
      const name = (row.text as Record<string, string>)[planId];
      return { name: name ?? "", included: Boolean(name) };
    }
    const { name, plans } = row as { name: string; plans: string[] };
    return { name, included: plans.includes(planId) };
  });

const formatMoney = (amount: number) =>
  `${pricing.currency}${amount.toLocaleString()}`;

const PricingSection = () => {
  const [billing, setBilling] = useState<Billing>("monthly");
  const [showAllFeatures, setShowAllFeatures] = useState(false);

  const discountPercent = Math.round(pricing.yearlyDiscount * 100);
  const billingOptions: { value: Billing; label: string }[] = [
    { value: "monthly", label: pricing.monthlyLabel },
    { value: "yearly", label: pricing.yearlyLabel },
  ];

  return (
    <section className="pricing-section p-4 md:p-8">
      <div className="pricing-inner-wapper max-w-7xl mx-auto">
        {/* Pricing - Heading Block */}
        <SectionHeading
          label={pricing.label}
          heading={pricing.heading}
          description={pricing.description}
        />

        {/* Pricing - Billing toggle */}
        <div className="mb-10 flex justify-center lg:mb-14">
          <div
            role="group"
            aria-label="Billing period"
            className="relative inline-flex rounded-full border-2 border-gray-200 bg-white/70 p-1 shadow-lg backdrop-blur"
          >
            <span
              aria-hidden="true"
              className={`absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-black transition-transform duration-300 ease-out ${
                billing === "yearly" ? "translate-x-full" : ""
              }`}
            />
            {billingOptions.map((option) => {
              const active = billing === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setBilling(option.value)}
                  className={`relative z-10 flex w-36 cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-2 font-heading text-sm font-bold transition-colors sm:w-44 sm:text-base ${
                    active ? "text-white" : "text-gray-700 hover:text-black"
                  }`}
                >
                  {option.label}
                  {option.value === "yearly" && discountPercent > 0 && (
                    <span className="rounded-full bg-secondary-400 px-2 py-0.5 text-[0.7rem] text-secondary-darkest">
                      -{discountPercent}%
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Pricing - Subscription models */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {pricing.plans.map((plan) => {
            const yearlyMonthlyPrice = Math.round(
              plan.monthlyPrice * (1 - pricing.yearlyDiscount),
            );
            const price =
              billing === "yearly" ? yearlyMonthlyPrice : plan.monthlyPrice;
            const billingNote =
              plan.monthlyPrice === 0
                ? pricing.freeText
                : billing === "yearly"
                  ? fill(pricing.billedYearlyText, {
                      amount: formatMoney(yearlyMonthlyPrice * 12),
                    })
                  : pricing.billedMonthlyText;
            const color = planColors[plan.color] ?? planColors.purple;
            const features = featuresForPlan(plan.id);

            return (
              <PricingCard
                key={plan.id}
                planName={plan.name}
                price={price}
                currency={pricing.currency}
                period={pricing.period}
                billingNote={billingNote}
                subtitle={plan.subtitle}
                services={plan.tags}
                buttonText={plan.buttonLabel}
                gradientFrom={color.from}
                gradientVia={color.via}
                gradientTo={color.to}
                highlight={plan.highlight}
                highlightLabel={pricing.popularLabel}
                features={features}
                collapsedCount={pricing.collapsedFeatureCount}
                showAllFeatures={showAllFeatures}
                onToggleFeatures={() => setShowAllFeatures((open) => !open)}
                showAllLabel={fill(pricing.showAllLabel, {
                  count: features.length,
                })}
                showLessLabel={pricing.showLessLabel}
                featuresId={`pricing-features-${plan.id}`}
                buttonLink={withQueryParam(settings.signupUrl, "plan", plan.id)}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
