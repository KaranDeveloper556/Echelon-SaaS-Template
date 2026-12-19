import type { IconType } from "react-icons";
import { FiClock, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import SectionHeading from "../molecules/SectionHeading";
import ContactForm from "../molecules/ContactForm";
import { siteContent } from "../../content/siteContent";

interface ContactMethod {
  icon: IconType;
  title: string;
  description: string;
  value: string;
  href?: string;
}

const { contact, contactPage } = siteContent;

const contactMethods: ContactMethod[] = [
  {
    icon: FiMail,
    title: contactPage.emailCard.title,
    description: contactPage.emailCard.description,
    value: contact.email,
    href: `mailto:${contact.email}`,
  },
  {
    icon: FiPhone,
    title: contactPage.phoneCard.title,
    description: contact.phoneHours,
    value: contact.phone,
    href: `tel:${contact.phone.replace(/[^\d+]/g, "")}`,
  },
  {
    icon: FiMapPin,
    title: contactPage.officeCard.title,
    description: contactPage.officeCard.description,
    value: contact.office,
  },
];

const ContactHeroSection = () => {
  return (
    <section className="px-4 py-16 sm:px-6">
      <SectionHeading
        level="h1"
        label={contactPage.label}
        heading={contactPage.heading}
        description={contactPage.description}
      />

      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1fr_1.6fr]">
        {/* Contact details */}
        <div className="flex flex-col gap-4">
          {contactMethods.map((method) => {
            const Icon = method.icon;
            const value = method.href ? (
              <a
                href={method.href}
                className="font-heading text-lg font-bold text-primary-700 underline-offset-4 hover:underline"
              >
                {method.value}
              </a>
            ) : (
              <p className="font-heading text-lg font-bold text-primary-700">
                {method.value}
              </p>
            );

            return (
              <div
                key={method.title}
                className="flex items-start gap-4 rounded-3xl border-2 border-gray-200 bg-white/70 p-5 shadow-xl backdrop-blur"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-black text-secondary-400">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h2 className="font-heading text-xl font-extrabold text-gray-900">
                    {method.title}
                  </h2>
                  <p className="text-sm text-gray-500">{method.description}</p>
                  <div className="mt-1 break-words">{value}</div>
                </div>
              </div>
            );
          })}

          <div className="flex items-center gap-3 rounded-3xl bg-black p-5 text-white shadow-xl">
            <FiClock
              className="shrink-0 text-secondary-400"
              size={22}
              aria-hidden="true"
            />
            <p className="font-semibold">{contact.responseTime}.</p>
          </div>
        </div>

        {/* Contact form */}
        <div className="rounded-3xl border-2 border-gray-200 bg-white/70 p-6 shadow-xl backdrop-blur sm:p-8">
          <h2 className="mb-6 font-heading text-2xl font-extrabold text-gray-900 sm:text-3xl">
            {contactPage.form.heading}
          </h2>
          <ContactForm />
        </div>
      </div>
    </section>
  );
};

export default ContactHeroSection;
