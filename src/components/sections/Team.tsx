import TeamCard from "../atom/TeamCard";
import SectionHeading from "../molecules/SectionHeading";
import { siteContent } from "../../content/siteContent";

const { team } = siteContent;

const Team = () => {
  return (
    <section className="relative py-16 px-4">
      <SectionHeading
        label={team.label}
        heading={team.heading}
        description={team.description}
      />

      <ul className="flex flex-wrap justify-center gap-2 sm:gap-3 max-w-[85rem] mx-auto">
        {team.members.map((member) => (
          <li
            key={member.name}
            className="w-full max-w-[260px] sm:max-w-[280px]"
          >
            <TeamCard
              name={member.name}
              description={member.role}
              image={member.image || undefined}
            />
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Team;
