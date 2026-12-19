import { TestimonialCard } from "..";
import SectionHeading from "../molecules/SectionHeading";
import { siteContent } from "../../content/siteContent";

const { testimonials } = siteContent;

const Testimonial = () => {
  return (
    <section className="testimonial-section relative overflow-hidden">
      <div className="mx-auto max-w-[100rem]">
        <SectionHeading
          label={testimonials.label}
          heading={testimonials.heading}
          description={testimonials.description}
        />
        {/* Marquee window. Hover pauses the scroll so quotes can be read. */}
        <div className="relative overflow-hidden py-12">
          <ul className="flex gap-5 animate-marquee hover:[animation-play-state:paused] min-w-full w-max">
            {testimonials.items.map((item, index) => (
              <li key={`set1-${item.name}`}>
                <TestimonialCard id={index + 1} {...item} />
              </li>
            ))}
            {/* Second copy makes the loop seamless; hidden from screen readers. */}
            {testimonials.items.map((item, index) => (
              <li key={`set2-${item.name}`} aria-hidden="true">
                <TestimonialCard
                  id={index + 1 + testimonials.items.length}
                  {...item}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
