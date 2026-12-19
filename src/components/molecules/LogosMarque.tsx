import { siteContent } from "../../content/siteContent";

const { logos } = siteContent;

const LogoRow = ({
  images,
  reverse = false,
}: {
  images: string[];
  reverse?: boolean;
}) => (
  <div className="flex whitespace-nowrap overflow-hidden">
    <div
      className={`${
        reverse ? "animate-marquee-reverse" : "animate-marquee"
      } flex gap-2 sm:gap-6 md:gap-10 min-w-max`}
    >
      {[...images, ...images, ...images].map((logo, i) => (
        <img
          key={`${logo}-${i}`}
          src={logo}
          alt=""
          loading="lazy"
          decoding="async"
          height={88}
          className="h-10 sm:h-14 md:h-18 lg:h-22 w-auto bg-secondary-darkest rounded-md"
        />
      ))}
    </div>
  </div>
);

const LogosMarque = () => {
  const logosRow1 = [...logos.images];
  const logosRow2 = [...logos.images].reverse();

  return (
    <section
      aria-label={logos.label}
      className="relative w-full my-16 sm:my-20 py-3 sm:py-5 overflow-hidden"
    >
      <div
        className="relative max-w-[95rem] mx-auto space-y-4"
        aria-hidden="true"
      >
        {/* LEFT FADE */}
        <div
          className="pointer-events-none absolute left-0 top-0 z-10 h-full
          w-12 sm:w-20 md:w-28 lg:w-36
          bg-gradient-to-r from-[#F0E8FF] to-transparent"
        />

        {/* RIGHT FADE */}
        <div
          className="pointer-events-none absolute right-0 top-0 z-10 h-full
          w-12 sm:w-20 md:w-28 lg:w-36
          bg-gradient-to-l from-[#F0E8FF] to-transparent"
        />

        <LogoRow images={logosRow1} />
        <LogoRow images={logosRow2} reverse />
      </div>
      <p className="sr-only">{logos.label}</p>
    </section>
  );
};

export default LogosMarque;
