interface SectionHeadingProps {
  label?: string;
  heading: string;
  description?: string;
  /** Use "h1" only for the first heading of a page. */
  level?: "h1" | "h2";
}

const SectionHeading = ({
  label,
  heading,
  description,
  level = "h2",
}: SectionHeadingProps) => {
  const HeadingTag = level;

  return (
    <div className="section-heading relative py-5 my-8 flex justify-between items-center flex-col gap-5">
      {label && (
        <p className="section-name rounded-full bg-secondary-300 px-3 py-1 text-sm font-bold text-secondary-darkest">
          {label}
        </p>
      )}
      <HeadingTag className="main-heading text-bg-color-hero text-3xl md:text-6xl font-heading font-extrabold text-center text-gray-900 max-w-[45rem] uppercase">
        {heading}
      </HeadingTag>
      <div className="Shiny-effect-light-heading" aria-hidden="true" />
      {description && (
        <p className="heading-description max-w-[40rem] text-center text-gray-600 text-md">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
