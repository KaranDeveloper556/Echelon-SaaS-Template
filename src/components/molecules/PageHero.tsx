interface PageHeroProps {
  heading: string;
  accent?: string;
}

const PageHero = ({ heading, accent }: PageHeroProps) => (
  <div className="bg-[radial-gradient(circle,_var(--color-primary-500)_40%,_var(--color-primary-darkest)_100%)] px-5 py-20 text-center mx-auto max-w-[100rem] rounded-2xl sm:px-10 md:px-16 md:py-32">
    <h1 className="text-4xl mx-auto md:text-7xl font-heading font-extrabold text-center text-white uppercase text-bg-color max-w-[65rem]">
      {heading}
      {accent && (
        <>
          {" - "}
          <span className="text-secondary-300">{accent}</span>
        </>
      )}
    </h1>
  </div>
);

export default PageHero;
