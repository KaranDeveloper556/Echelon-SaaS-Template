import { Testimonial_Card } from "..";
import SectionHeading from "../molecules/SectionHeading";

const Testimonial = () => {
  const testimonialsData = [
    {
      id: 1,
      quote:
        "They organized their work and internal management was outstanding. It is game-changing.",
      name: "Jahan Melad",
      position: "Project Manager",
      company: "Buildwave",
      location: "New York City, New York",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
    },
    {
      id: 2,
      quote:
        "Their attention to detail and commitment to excellence exceeded our expectations in every way.",
      name: "Sarah Chen",
      position: "CEO",
      company: "TechVision",
      location: "San Francisco, California",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
    },
    {
      id: 3,
      quote:
        "Working with this team transformed our business. Their innovative approach was game-changing.",
      name: "Marcus Johnson",
      position: "Director of Operations",
      company: "Innovate Labs",
      location: "Austin, Texas",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop",
    },
    {
      id: 4,
      quote:
        "Exceptional quality and professionalism. They delivered beyond what we thought was possible.",
      name: "Emily Rodriguez",
      position: "Product Lead",
      company: "DesignCo",
      location: "Seattle, Washington",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop",
    },
    {
      id: 5,
      quote:
        "The level of expertise and support we received was truly remarkable. Highly recommended!",
      name: "David Park",
      position: "CTO",
      company: "CloudSync",
      location: "Boston, Massachusetts",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop",
    },
    {
      id: 6,
      quote:
        "Their strategic insights helped us scale faster than we ever imagined. Outstanding partnership.",
      name: "Olivia Martinez",
      position: "VP of Marketing",
      company: "GrowthHub",
      location: "Miami, Florida",
      image:
        "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop",
    },
  ];

  return (
    <section className="testimonial-section relative overflow-hidden">
      <div className="mx-auto max-w-[100rem]">
        <SectionHeading
          section_name="Testimonial"
          Main_heading="Why Teams Choose Us Over Anything Else"
          Heading_description="Our users share how they eliminated tool overload, improved team coordination, and built more efficient workflows. Explore real feedback from leaders, founders, and teams who transformed the way they work using our platform."
        />
        {/* Marquee Wrapper - The visible window for the testimonials */}
        <div className="relative overflow-hidden py-12">
          {/* Marquee Inner - This element will animate */}
          <div className="flex gap-5 animate-marquee min-w-full w-max">
            {/* Set 1 of Testimonials */}
            {testimonialsData.map((testimonialCard, index) => (
              <Testimonial_Card
                key={`set1-${index}`}
                id={testimonialCard.id}
                quote={testimonialCard.quote}
                name={testimonialCard.name}
                position={testimonialCard.position}
                company={testimonialCard.company}
                location={testimonialCard.location}
                image={testimonialCard.image}
              />
            ))}
            {/* Set 2 of Testimonials - Essential for the seamless loop */}
            {testimonialsData.map((testimonialCard, index) => (
              <Testimonial_Card
                key={`set2-${index}`}
                id={testimonialCard.id}
                quote={testimonialCard.quote}
                name={testimonialCard.name}
                position={testimonialCard.position}
                company={testimonialCard.company}
                location={testimonialCard.location}
                image={testimonialCard.image}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;