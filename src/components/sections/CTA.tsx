import { CTAImages, Logo } from "../../assets";
import { Button } from "../index";

const CTA = () => {
  return (
    <section className="relative w-full px-3 sm:px-6 md:px-10 py-8">
      <div className="relative mx-auto max-w-[90rem] rounded-3xl bg-radial from-primary-200 to-primary-dark overflow-hidden text-center py-10 sm:py-12 md:py-16">

        {/* CTA - Images  */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src={CTAImages[1]}
            alt=""
            className="absolute -top-20 -left-20 h-36 sm:h-52 lg:h-64 rotate-[-30deg]"
          />
          <img
            src={CTAImages[1]}
            alt=""
            className="absolute top-6 -right-20 h-36 sm:h-52 lg:h-64 rotate-[30deg]"
          />
          <img
            src={CTAImages[1]}
            alt=""
            className="absolute -bottom-20 left-8 h-36 sm:h-52 lg:h-64 rotate-[30deg]"
          />
          <img
            src={CTAImages[1]}
            alt=""
            className="absolute -bottom-20 -right-20 h-36 sm:h-52 lg:h-64 rotate-[-30deg]"
          />
        </div>

        {/* CTA - Content  */}
        <div className="relative z-10 flex flex-col items-center gap-4 px-4">
          <div className="inline-flex items-center gap-4 bg-white rounded-xl px-4  py-2">
            <img
              src={Logo}
              className="h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 object-contain"
              alt="logo"
            />
            <p className="font-extrabold text-2xl sm:text-3xl">Echelon</p>
          </div>

          <div className="font-heading font-extrabold leading-[0.95]">
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[6.5rem]">
              Work Smarter.
            </h1>
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[6.5rem]">
              Grow Faster.
            </h1>
          </div>

          <p className="text-sm sm:text-base md:text-lg opacity-80 max-w-xl sm:max-w-2xl">
            Join 10,000+ teams using Echelon to simplify communication, manage
            tasks efficiently, and boost productivity — all in one platform.
          </p>

          <div className="pt-2">
            <Button value="Join Now with Echelon" />
          </div>
        </div>

      </div>
    </section>
  );
};

export default CTA;
