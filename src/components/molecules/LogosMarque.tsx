import { MarqueLogos } from "../../assets";

const LogosMarque = () => {
  const logosRow1 = [...MarqueLogos];
  const logosRow2 = [...MarqueLogos].reverse();

  return (
    <section className="relative w-full my-16 sm:my-20 py-3 sm:py-5 overflow-hidden">
      <div className="relative max-w-[95rem] mx-auto space-y-4">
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

        {/* ROW 1 */}
        <div className="flex whitespace-nowrap overflow-hidden">
          <div className="animate-marquee flex gap-2 sm:gap-6 md:gap-10 min-w-max">
            {[...logosRow1, ...logosRow1, ...logosRow1].map((logo, i) => (
              <img
                key={i}
                src={logo}
                alt={`logo-${i}`}
                className="h-10 sm:h-14 md:h-18 lg:h-22 
                  w-auto bg-secondary-darkest rounded-md"
              />
            ))}
          </div>
        </div>

        {/* ROW 2 */}
        <div className="flex whitespace-nowrap overflow-hidden">
          <div className="animate-marquee-reverse flex gap-2 sm:gap-6 md:gap-10 min-w-max">
            {[...logosRow2, ...logosRow2, ...logosRow2].map((logo, i) => (
              <img
                key={i}
                src={logo}
                alt={`logo-${i}`}
                className="h-10 sm:h-14 md:h-18 lg:h-22 
                  w-auto bg-secondary-darkest rounded-md"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LogosMarque;
