import { Link, useLocation } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { Button, CtaButton } from "../../components";
import { siteContent } from "../../content/siteContent";
import usePageMeta from "../../utils/usePageMeta";

const { notFound, settings } = siteContent;

const NotFound = () => {
  const { pathname } = useLocation();
  usePageMeta("notFound");

  // Split the sentence around {path} so the address can be styled.
  const [before, after = ""] = notFound.text.split("{path}");

  return (
    <section className="relative overflow-hidden px-4 py-16 sm:py-24">
      <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
        <p className="rounded-full bg-secondary-300 px-3 py-1 text-sm font-bold text-secondary-darkest">
          {notFound.label}
        </p>

        <h1 className="relative z-[2] mt-4 font-heading leading-none font-extrabold tracking-tight">
          <span className="text-bg-color-hero block text-[9rem] sm:text-[14rem]">
            {notFound.code}{" "}
          </span>
          <span className="block text-3xl uppercase text-gray-900 sm:text-5xl">
            {notFound.heading}
          </span>
        </h1>
        <div className="Shiny-effect-light-heading" aria-hidden="true" />

        <p className="relative z-[2] mt-4 max-w-xl text-gray-600">
          {before}
          <code className="rounded-md bg-primary-200/60 px-1.5 py-0.5 text-sm text-primary-800 break-all">
            {pathname}
          </code>
          {after}
        </p>

        <div className="relative z-[2] mt-8 flex flex-wrap items-center justify-center gap-3">
          <CtaButton value={notFound.homeButtonLabel} to="/" />
          <Button
            value={notFound.contactButtonLabel}
            to={settings.contactUrl}
          />
        </div>

        <ul className="relative z-[2] mt-14 grid w-full gap-3 sm:grid-cols-3">
          {notFound.popularPages.map((page) => (
            <li key={page.url}>
              <Link
                to={page.url}
                className="group flex h-full flex-col items-start rounded-3xl border-2 border-gray-200 bg-white/70 p-5 text-left shadow-xl backdrop-blur transition hover:-translate-y-1 hover:border-primary-400"
              >
                <span className="flex w-full items-center justify-between font-heading text-xl font-extrabold text-gray-900">
                  {page.label}
                  <FiArrowUpRight
                    className="text-primary-600 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-1 text-sm text-gray-600">
                  {page.description}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default NotFound;
