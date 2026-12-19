import { FeaturesBentoCardImages } from "../../assets";
import { CTA, SectionHeading, LargeFeatureCard } from "../../components";

const Features = () => {
  const featuresExplain = [
    {
      title: ["Contextual", "Communication"],
      description:
        "Turn every conversation into meaningful progress. Messages are directly tied to tasks and projects, so your team always understands the context, purpose, and next steps—without digging through endless threads.",
      points: [
        "Connect chats directly with tasks and workflows",
        "Keep every discussion structured and actionable",
        "Eliminate confusion from scattered conversations",
        "Collaborate with clarity across teams",
      ],
      image: FeaturesBentoCardImages[0],
      className: "lg:col-span-2 lg:row-span-2",
    },

    {
      title: ["Lightweight", "Chat"],
      description:
        "Experience communication that stays out of your way. A fast, minimal, and distraction-free chat system designed to keep teams focused while still being instantly responsive.",
      points: [
        "Real-time messaging without unnecessary clutter",
        "Focused 1:1 and group conversations",
        "No noise—just what matters",
        "Built for speed and simplicity",
      ],
      image: FeaturesBentoCardImages[1],
      className: "lg:col-span-2 lg:row-span-2",
    },

    {
      title: ["Simple Project", "Boards"],
      description:
        "Manage projects with clarity and ease using intuitive visual boards. Designed for everyone—from beginners to power users—without the complexity of traditional project management tools.",
      points: [
        "Drag-and-drop tasks with zero friction",
        "Visualize progress at a glance",
        "Organize work without complexity",
        "Scale from small teams to large workflows",
      ],
      image: FeaturesBentoCardImages[2],
      className: "lg:col-span-2 lg:row-span-2",
    },

    {
      title: ["Unified Workspace"],
      description:
        "Bring everything together in one powerful workspace. Chat, tasks, files, and updates—all unified into a single, seamless experience that keeps your team aligned and productive.",
      points: [
        "All-in-one hub for communication and execution",
        "Eliminate constant switching between tools",
        "Keep your entire workflow in one place",
        "Boost productivity with a connected system",
      ],
      image: FeaturesBentoCardImages[3],
      className: "lg:col-span-6 lg:row-span-2",
      highlight: true,
    },

    {
      title: ["Instant", "Onboarding"],
      description:
        "Start fast and scale effortlessly. Designed for instant adoption so your team can jump in and collaborate without long onboarding sessions or complex setup.",
      points: [
        "Get started in minutes, not days",
        "No training required for new users",
        "Clean and intuitive user experience",
        "Seamless team adoption from day one",
      ],
      image: FeaturesBentoCardImages[4],
      className: "lg:col-span-3 lg:row-span-2",
    },

    {
      title: ["Knowledge", "Capture"],
      description:
        "Turn everyday work into a lasting knowledge base. Automatically capture conversations, decisions, and files so your team never loses important information again.",
      points: [
        "Auto-archive conversations and files",
        "Powerful search across all content",
        "Build a living knowledge base effortlessly",
        "Access past decisions anytime",
      ],
      image: FeaturesBentoCardImages[5],
      className: "lg:col-span-3 lg:row-span-2",
    },
  ];

  return (
    <>
      {/* Featers Section */}
      <section className="Features-section flex flex-col gap-16 py-16">
        <SectionHeading
          section_name={"Features"}
          Main_heading={"Work smarter with a truly unified workspace"}
          Heading_description={
            "Bring your team, tasks, and communication into one seamless platform designed for clarity and speed. Eliminate distractions, stay aligned in real time, and turn everyday work into measurable progress—without the complexity of traditional tools."
          }
        />

        {/* Sections */}
        <div className="mx-auto max-w-6xl flex flex-col gap-20 px-4">
          {featuresExplain.map((item, index) => (
            <LargeFeatureCard
              key={
                Array.isArray(item.title) ? item.title.join(" ") : item.title
              }
              title={
                Array.isArray(item.title) ? item.title.join(" ") : item.title
              }
              description={item.description}
              features={item.points}
              image={item.image}
              reverse={index % 2 !== 0} // auto alternate layout
            />
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
};

export default Features;
