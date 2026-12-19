import { useId, useState } from "react";
import { FAQTab, SectionHeading } from "../index";
import { siteContent } from "../../content/siteContent";

const { faqs } = siteContent;

const FAQs = () => {
  const baseId = useId();
  const [selectedCategory, setSelectedCategory] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const items = faqs.categories[selectedCategory]?.items ?? [];

  return (
    <section className="relative w-full overflow-hidden px-4 py-16 sm:px-6 lg:px-8">
      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Header */}
        <SectionHeading
          label={faqs.label}
          heading={faqs.heading}
          description={faqs.description}
        />

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label={faqs.label}
          className="mb-12 flex flex-wrap justify-center gap-3"
        >
          {faqs.categories.map((category, index) => {
            const active = selectedCategory === index;
            return (
              <button
                key={category.label}
                type="button"
                role="tab"
                id={`${baseId}-tab-${index}`}
                aria-selected={active}
                aria-controls={`${baseId}-panel`}
                onClick={() => {
                  setSelectedCategory(index);
                  setOpenIndex(null);
                }}
                className={`cursor-pointer border px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                  active
                    ? "border-black text-black bg-white/60"
                    : "border-gray-300 text-gray-700 hover:border-gray-400"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* FAQ Items */}
        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${selectedCategory}`}
          className="space-y-2"
        >
          {items.map((faq, index) => (
            <FAQTab
              key={faq.question}
              id={`${baseId}-faq-${selectedCategory}-${index}`}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQs;
