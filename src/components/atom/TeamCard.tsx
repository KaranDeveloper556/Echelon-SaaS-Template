interface TeamCardProps {
  name: string;
  description: string;
  image?: string;
}

const getInitials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

const TeamCard = ({ name, description, image }: TeamCardProps) => {
  return (
    <div
      className="rounded-[15px] overflow-hidden w-full"
      style={{ background: "#1a1a1a" }}
    >
      {/* Photo Area */}
      <div
        className="w-full h-[260px] sm:h-[300px] md:h-[320px] relative overflow-hidden"
        style={{ background: "#d4e87a" }}
      >
        <div
          className="absolute bottom-0 left-0 w-full h-36 sm:h-40 z-10"
          style={{
            background:
              "linear-gradient(to bottom, transparent 0%, #1a1a1a 100%)",
          }}
        />
        {image ? (
          <img
            src={image}
            alt={name}
            loading="lazy"
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div
            role="img"
            aria-label={name}
            className="flex h-full w-full items-center justify-center pb-16 font-heading text-7xl sm:text-8xl font-extrabold text-secondary-darkest/80 select-none"
          >
            {getInitials(name)}
          </div>
        )}
      </div>

      {/* Info Area */}
      <div className="px-4 sm:px-5 pt-3 sm:pt-4 pb-4">
        {/* Name */}
        <div className="flex items-center gap-2 mb-1">
          <h3 className="text-white text-xl sm:text-2xl md:text-[1.6rem] font-semibold leading-tight">
            {name}
          </h3>
        </div>

        {/* Role */}
        <p className="text-[#a0a0a0] text-sm sm:text-base md:text-lg leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};

export default TeamCard;
