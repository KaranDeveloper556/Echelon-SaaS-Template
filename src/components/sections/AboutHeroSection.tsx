const AboutHeroSection = () => {
  return (
    <section className="relative w-full p-4 overflow-hidden">
      {/* About Hero Section - Main Heading */}
      <div className="aboutHeroWapper bg-[radial-gradient(circle,_var(--color-primary-500)_40%,_var(--color-primary-darkest)_100%)] py-[8rem] px-[4rem] text-center mx-auto max-w-[100rem] rounded-2xl">
        <div className="text-4xl mx-auto md:text-7xl font-heading font-extrabold text-center text-white uppercase text-bg-color max-w-[65rem]">
          <p>
            Unified communication and task management for teams -{" "}
            <span className="text-secondary-300">Echelon</span>
          </p>
        </div>
      </div>

      {/* About Hero Section - Text & Stats */}
      <div className="aboutPara relative w-full pt-[5rem] px-[4rem] text-justify mx-auto max-w-[90rem]">
        <p className="text-2xl md:text-5xl leading-[3.8rem]">
          <span className="pl-[45rem]">Echelon</span> is built for modern teams
          who are tired of juggling multiple tools for communication and task
          management. By combining real-time chat with a simple, intuitive
          project board, Echelon creates a centralized workspace where ideas
          flow, tasks stay organized, and teams move faster together. Whether
          you're a startup or a growing business, Echelon helps you reduce
          chaos, improve transparency, and get more done — without the
          complexity.
        </p>

        <div className="aboutStats relative">
          <div className="aboutStats mt-20 grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
            <div className="flex flex-col gap-2">
              <h3 className="text-4xl md:text-7xl font-bold">5K+</h3>
              <p className="text-sm md:text-base text-gray-400">Active Teams</p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-4xl md:text-7xl font-bold">50K+</h3>
              <p className="text-sm md:text-base text-gray-400">
                Tasks Managed Weekly
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-4xl md:text-7xl font-bold">99.9%</h3>
              <p className="text-sm md:text-base text-gray-400">
                Uptime Reliability
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-4xl md:text-7xl font-bold">2x</h3>
              <p className="text-sm md:text-base text-gray-400">
                Faster Collaboration
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHeroSection;
