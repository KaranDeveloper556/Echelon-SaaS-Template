import SectionHeading from "./SectionHeading";

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

interface LegalDocumentProps {
  sectionName: string;
  title: string;
  intro: string;
  lastUpdated: string;
  lastUpdatedLabel?: string;
  sections: LegalSection[];
}

const LegalDocument = ({
  sectionName,
  title,
  intro,
  lastUpdated,
  lastUpdatedLabel = "Last updated:",
  sections,
}: LegalDocumentProps) => {
  return (
    <section className="legal-document px-4 py-16">
      <SectionHeading
        level="h1"
        label={sectionName}
        heading={title}
        description={intro}
      />

      <article className="mx-auto max-w-3xl rounded-3xl border-2 border-gray-200 bg-white/70 p-6 shadow-xl backdrop-blur sm:p-10">
        <p className="text-sm font-semibold text-primary-600">
          {lastUpdatedLabel} {lastUpdated}
        </p>

        <div className="mt-8 flex flex-col gap-10">
          {sections.map((section, index) => (
            <div key={section.heading}>
              <h2 className="font-heading text-2xl font-extrabold text-gray-900 sm:text-3xl">
                {index + 1}. {section.heading}
              </h2>
              <div className="mt-3 flex flex-col gap-3 leading-relaxed text-gray-600">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
};

export default LegalDocument;
