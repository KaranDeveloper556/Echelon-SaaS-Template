import { TeamMemberImages } from "../../assets";

interface TeamCardProps {
  name: string;
  description: string;
  imageIndex?: number;
}

const TeamCard = ({ name = "Admin", description = "JOB", imageIndex = 0 }: TeamCardProps) => {
  return (
    <div
      className="rounded-[15px] overflow-hidden w-full max-w-[260px] sm:max-w-[280px]"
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
            background: "linear-gradient(to bottom, transparent 0%, #1a1a1a 100%)",
          }}
        />
        <img
          src={TeamMemberImages[imageIndex % TeamMemberImages.length]}
          alt={name as string}
          className="w-full h-full object-cover object-top"
        />
      </div>

      {/* Info Area */}
      <div className="px-4 sm:px-5 pt-3 sm:pt-4 pb-4">
        {/* Name */}
        <div className="flex items-center gap-2 mb-1">
          <span className="text-white text-xl sm:text-2xl md:text-[1.6rem] font-semibold leading-tight">
            {name}
          </span>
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