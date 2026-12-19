import SectionHeading from "../molecules/SectionHeading";

const ContactHeroSection = () => {
  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          section_name={"Contact"}
          Main_heading={"Get in touch"}
          Heading_description={"We’d love to hear from you. Reach out anytime."}
        />

        {/* Contact Cards */}
        <div className="grid gap-10 mt-12 md:grid-cols-3">
          {/* Email */}
          <div className="text-center">
            <div className="inline-flex p-3 rounded-full bg-blue-100 text-blue-600">
              📧
            </div>
            <h3 className="mt-4 text-lg font-medium text-gray-900">Email</h3>
            <p className="mt-2 text-gray-500">Support and queries</p>
            <p className="mt-2 text-blue-600 font-medium">hello@echelon.com</p>
          </div>

          {/* Office */}
          <div className="text-center">
            <div className="inline-flex p-3 rounded-full bg-blue-100 text-blue-600">
              📍
            </div>
            <h3 className="mt-4 text-lg font-medium text-gray-900">Office</h3>
            <p className="mt-2 text-gray-500">Visit our workspace</p>
            <p className="mt-2 text-blue-600 font-medium">New Delhi, India</p>
          </div>

          {/* Phone */}
          <div className="text-center">
            <div className="inline-flex p-3 rounded-full bg-blue-100 text-blue-600">
              📞
            </div>
            <h3 className="mt-4 text-lg font-medium text-gray-900">Phone</h3>
            <p className="mt-2 text-gray-500">Mon–Fri, 9am–6pm</p>
            <p className="mt-2 text-blue-600 font-medium">+91 98765 43210</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactHeroSection;
