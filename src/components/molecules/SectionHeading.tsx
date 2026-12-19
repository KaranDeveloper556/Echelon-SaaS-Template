interface SectionHeadingProps {
  section_name?: String;
  Main_heading: String;
  Heading_description?: String;
}

const SectionHeading = ({
  section_name,
  Main_heading,
  Heading_description,
}: SectionHeadingProps) => {
  return (
    <div className="section-heading relative py-5 my-8 flex justify-between items-center flex-col gap-5">
      <p className="section-name text-secondary-700">[ {section_name} ]</p>
      <h1 className="mian-heading text-bg-color-hero text-3xl md:text-6xl font-heading font-extrabold text-center text-gray-900 max-w-[45rem] uppercase">
        {Main_heading}
      </h1>
      <div className="Shiny-effect-light-heading" />
      <p className="heading-description max-w-[40rem] text-center text-gray-600 text-md">
        {Heading_description}
      </p>
    </div>
  );
};

export default SectionHeading;
