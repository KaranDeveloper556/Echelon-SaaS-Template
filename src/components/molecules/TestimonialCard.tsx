import { siteContent } from "../../content/siteContent";

interface TestimonialProps {
  id: number;
  quote: string;
  name: string;
  position: string;
  company: string;
  location: string;
  image?: string;
}

const TestimonialCard = ({
  id,
  quote,
  name,
  position,
  company,
  location,
  image,
}: TestimonialProps) => {
  return (
    <figure
      className="testimonial-card relative w-full px-1"
      id={`testimonial-card-${id}`}
    >
      <div className="bg-primary-200 rounded-3xl shadow-md px-4 py-8 md:px-6 md:py-12 min-w-[19rem] max-w-[19rem] sm:min-w-md sm:max-w-md w-full">
        {/* Profile and Company */}
        <div className="flex items-center justify-between mb-8 md:mb-12 gap-4">
          <div className="w-14 h-14 md:w-20 md:h-20 rounded-full overflow-hidden flex-shrink-0 bg-primary-300">
            {image && (
              <img
                src={image}
                alt={name}
                loading="lazy"
                decoding="async"
                width={80}
                height={80}
                className="w-full h-full object-cover"
              />
            )}
          </div>

          <div className="border border-primary-400 rounded-full px-4 py-2 md:px-6 md:py-3 flex justify-center items-center gap-2">
            <img
              className="w-5 h-5 md:w-6 md:h-6 object-contain"
              src={siteContent.brand.logo}
              alt=""
              loading="lazy"
            />
            <span className="text-gray-700 font-semibold text-xs md:text-base whitespace-nowrap">
              {company}
            </span>
          </div>
        </div>

        {/* Quote Icon */}
        <div className="mb-2" aria-hidden="true">
          <svg
            className="w-10 h-10 md:w-12 md:h-12 text-blue-200"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z" />
          </svg>
        </div>

        {/* Testimonial Text */}
        <blockquote className="mb-8 md:mb-12 font-heading font-semibold">
          <p className="text-xl sm:text-2xl md:text-3xl text-gray-900 leading-tight whitespace-normal">
            {quote}
          </p>
        </blockquote>

        {/* Author Info */}
        <figcaption className="border-l-4 border-gray-300 pl-4 md:pl-6">
          <p className="text-lg md:text-xl font-semibold text-gray-900 mb-1">
            {name}
          </p>
          <p className="text-gray-600 text-xs md:text-sm">
            {position}, {company}
          </p>
          <p className="text-gray-600 text-xs md:text-sm">{location}</p>
        </figcaption>
      </div>
    </figure>
  );
};

export default TestimonialCard;
