interface BentoGridPattern1Props {
  cardHeading: string[];
  cardSubHeading: string;
  cardImg: string;
  classes?: string;
  imgClasses?: string;
}

const BentoGridPattern1 = ({
  cardHeading,
  cardSubHeading,
  cardImg,
  classes = "",
  imgClasses = "",
}: BentoGridPattern1Props) => {
  return (
    <div
      className={`relative bg-primary-100 shadow-xl border-[2px] border-gray-200 min-h-[18rem] sm:min-h-[22rem] lg:min-h-[26rem] rounded-3xl p-5 sm:p-6 md:p-8 overflow-hidden flex flex-col justify-end ${classes}`}
    >
      <img
        src={cardImg}
        alt=""
        loading="lazy"
        decoding="async"
        className={`absolute inset-0 w-full h-[60%] object-contain ${imgClasses}`}
      />

      <div
        className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10">
        <h2 className="text-xl sm:text-2xl md:text-4xl font-extrabold text-gray-900 leading-tight">
          {cardHeading.map((line) => (
            <span key={line} className="block">
              {line}{" "}
            </span>
          ))}
        </h2>

        <p className="mt-3 text-xs sm:text-sm md:text-base text-gray-700">
          {cardSubHeading}
        </p>
      </div>
    </div>
  );
};

export default BentoGridPattern1;
