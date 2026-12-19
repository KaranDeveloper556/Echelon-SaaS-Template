import TeamCard from "../atom/TeamCard";
import SectionHeading from "../molecules/SectionHeading";

const teamMembers = [
  { name: "Sarah Mitchell", description: "Co-Founder & CEO", imageIndex: 0 },
  { name: "James Okafor", description: "CTO & Lead Engineer", imageIndex: 1 },
  { name: "Priya Sharma", description: "Head of Product", imageIndex: 2 },
  { name: "Leo Fernandez", description: "UI/UX Designer", imageIndex: 3 },
  { name: "Nadia Kowalski", description: "Marketing Director", imageIndex: 4 },
  { name: "Chen Wei", description: "Backend Architect", imageIndex: 5 },
  { name: "Arjun Mehta", description: "DevOps Engineer", imageIndex: 6 },
  { name: "Zoe Hartmann", description: "Product Designer", imageIndex: 7 },
  { name: "Marcus Bell", description: "Growth Hacker", imageIndex: 8 },
  { name: "Fatima Al-Amin", description: "Data Scientist", imageIndex: 9 },
  { name: "Luca Romano", description: "Mobile Developer", imageIndex: 10 },
  { name: "Yuna Takahashi", description: "Brand Strategist", imageIndex: 11 },
];

const Team = () => {
  return (
    <section className="relative py-16 px-4">
      <SectionHeading
        section_name="Team"
        Main_heading="Echelon Team Members"
        Heading_description="We are a passionate group of builders, designers, and thinkers working together to create something extraordinary."
      />

      <div className="flex flex-wrap justify-center gap-2 sm:gap-3 max-w-[85rem] mx-auto">
        {teamMembers.map((member) => (
          <TeamCard
            key={member.imageIndex}
            name={member.name}
            description={member.description}
            imageIndex={member.imageIndex}
          />
        ))}
      </div>
    </section>
  );
};

export default Team;
