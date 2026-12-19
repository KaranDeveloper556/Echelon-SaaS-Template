import { FeaturesBentoCardImages } from "../../assets";
import { BentoGridPattern1 } from "../../components";

const FeaturesSection = () => {
  return (
    <section className="p-4 sm:p-6 md:p-10">
      <div className="max-w-[90rem] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 auto-rows-[minmax(18rem,auto)] gap-1">
          <BentoGridPattern1
            cardHeading={["Contextual", "Communication"]}
            cardSubHeading="Every message is tied to a specific task or project. No more endless threads—the what and why of every conversation is always clear."
            cardImg={FeaturesBentoCardImages[0]}
            classes="lg:col-span-2 lg:row-span-2"
          />

          <BentoGridPattern1
            cardHeading={["Lightweight", "Chat"]}
            cardSubHeading="Get instant answers without the distraction of heavy messaging apps. Direct and group chat built for focused teamwork."
            cardImg={FeaturesBentoCardImages[1]}
            classes="lg:col-span-2 lg:row-span-2"
          />

          <BentoGridPattern1
            cardHeading={["Simple Project", "Boards"]}
            cardSubHeading="Drag-and-drop task management that anyone can use. Visualize progress without the complexity of enterprise tools."
            cardImg={FeaturesBentoCardImages[2]}
            classes="lg:col-span-2 lg:row-span-2"
          />

          <div className="relative lg:col-span-6 lg:row-span-2 rounded-3xl overflow-hidden bg-primary-100 shadow-xl border-[2px] border-gray-200">
            <img
              src={FeaturesBentoCardImages[3]}
              alt="workspace"
              className="absolute inset-0 w-full h-full object-cover opacity-80"
            />
            <div className="relative z-10 p-6 sm:p-10 max-w-4xl">
              <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold text-gray-900">
                Unified Workspace
              </h2>
              <p className="mt-4 text-sm sm:text-base md:text-lg text-gray-700 max-w-2xl">
                Stop platform-hopping. Bring your chat, tasks, and project
                updates into one single, intuitive interface.
              </p>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent" />
          </div>

          <BentoGridPattern1
            cardHeading={["Instant", "Onboarding"]}
            cardSubHeading="Designed for speed. Start collaborating in minutes—zero training required. Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam ipsum doloremque ea neque debitis nisi blanditiis, provident veritatis eum? Provident praesentium aperiam, excepturi delectus veritatis sapiente incidunt a dolorem assumenda?"
            cardImg={FeaturesBentoCardImages[4]}
            classes="lg:col-span-3 lg:row-span-2"
          />

          <BentoGridPattern1
            cardHeading={["Knowledge", "Capture"]}
            cardSubHeading="All past discussions, files, and decisions are automatically archived and searchable. Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam ipsum doloremque ea neque debitis nisi blanditiis, provident veritatis eum? Provident praesentium aperiam, excepturi delectus veritatis sapiente incidunt a dolorem assumenda?"
            cardImg={FeaturesBentoCardImages[5]}
            classes="lg:col-span-3 lg:row-span-2"
          />
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
