import { LegalDocument } from "../../components";
import { siteContent } from "../../content/siteContent";
import usePageMeta from "../../utils/usePageMeta";

const { legal } = siteContent;

const Terms = () => {
  usePageMeta("terms");

  return (
    <LegalDocument
      sectionName={legal.label}
      title={legal.terms.heading}
      intro={legal.terms.intro}
      lastUpdated={legal.terms.lastUpdated}
      lastUpdatedLabel={legal.lastUpdatedLabel}
      sections={legal.terms.sections}
    />
  );
};

export default Terms;
