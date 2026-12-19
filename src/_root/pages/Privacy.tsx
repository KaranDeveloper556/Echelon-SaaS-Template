import { LegalDocument } from "../../components";
import { siteContent } from "../../content/siteContent";
import usePageMeta from "../../utils/usePageMeta";

const { legal } = siteContent;

const Privacy = () => {
  usePageMeta("privacy");

  return (
    <LegalDocument
      sectionName={legal.label}
      title={legal.privacy.heading}
      intro={legal.privacy.intro}
      lastUpdated={legal.privacy.lastUpdated}
      lastUpdatedLabel={legal.lastUpdatedLabel}
      sections={legal.privacy.sections}
    />
  );
};

export default Privacy;
