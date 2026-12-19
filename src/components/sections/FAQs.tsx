import { useState } from "react";
import { FAQTab, SectionHeading } from "../index";

const FAQs = () => {
  const categories = {
    "echelon-saas": "Echelon SAAS",
    pricing: "Pricing Plans",
    features: "Features",
    security: "Security",
  };
  const faqData = {
    "echelon-saas": [
      {
        question: "How is Echelon different from Slack + Trello?",
        answer:
          "Echelon combines real-time communication and project management into one unified workspace. Unlike using separate tools, Echelon keeps chats, tasks, files, and workflows tightly integrated—reducing context switching and boosting team productivity.",
      },
      {
        question: "Is there a free trial available?",
        answer:
          "Yes! Echelon offers a 14-day free trial with full access to all premium features—no credit card required.",
      },
      {
        question: "Can I cancel my subscription anytime?",
        answer:
          "Absolutely. You can upgrade, downgrade, or cancel your subscription at any time from your dashboard—no hidden fees or long-term commitments.",
      },
      {
        question: "Do you offer onboarding or setup support?",
        answer:
          "Yes, we provide guided onboarding sessions for teams, along with personalized workflow setup for larger workspaces.",
      },
      {
        question: "Does Echelon support team collaboration?",
        answer:
          "Echelon is built for collaboration. You can create channels, assign tasks, share files, track progress, and communicate in real-time—all in one place.",
      },
      {
        question: "Is Echelon suitable for small teams and solo founders?",
        answer:
          "Definitely. Echelon is lightweight, easy to use, and helps individuals or small teams stay organized without complexity.",
      },
      {
        question: "Which platforms does Echelon support?",
        answer:
          "Echelon works on web browsers, desktop (Windows/Mac), and mobile devices (iOS & Android), ensuring seamless access from anywhere.",
      },
    ],
    pricing: [
      {
        question: "How much does Echelon cost?",
        answer:
          "Echelon offers flexible pricing with monthly and yearly plans. You can choose from Starter, Pro, and Business tiers based on your team size and workflow needs.",
      },
      {
        question: "Do you offer a free plan?",
        answer:
          "Yes, Echelon provides a free plan with essential features suitable for individuals and small teams just getting started.",
      },
      {
        question: "Is the yearly plan discounted?",
        answer:
          "Yes! Paying yearly gives you up to 25% discount compared to the monthly plan.",
      },
      {
        question: "Do I need a credit card for the free trial?",
        answer:
          "No credit card is required to start the 14-day trial. Upgrade only when you're ready.",
      },
      {
        question: "What payment methods do you accept?",
        answer:
          "We accept all major credit/debit cards, UPI, net banking, and international cards. Enterprise clients can request invoice-based billing.",
      },
    ],
    features: [
      {
        question: "What core features does Echelon offer?",
        answer:
          "Echelon includes real-time messaging, task management, Kanban boards, file sharing, team workspaces, automation, and project timelines all in one platform.",
      },
      {
        question: "Does Echelon support automation?",
        answer:
          "Yes, Echelon offers workflow automation for repetitive tasks like reminders, task assignment, notifications, and routine updates.",
      },
      {
        question: "Can I create custom workflows?",
        answer:
          "Absolutely. Echelon allows you to build customizable workflows, templates, and automated sequences tailored to your team's needs.",
      },
      {
        question: "Does Echelon support file management?",
        answer:
          "Yes, you can upload, organize, share, and comment on files within tasks and conversations.",
      },
      {
        question: "Can I use Echelon for client management?",
        answer:
          "Yes, Echelon supports client workspaces, project boards, and controlled permissions for external collaborators.",
      },
    ],
    security: [
      {
        question: "How secure is Echelon?",
        answer:
          "Echelon uses industry-grade encryption, secure cloud infrastructure, regular audits, and multi-layer authentication to ensure data safety.",
      },
      {
        question: "Is my data encrypted?",
        answer:
          "Yes, all data is encrypted both in transit (HTTPS/SSL) and at rest with modern encryption standards.",
      },
      {
        question: "Where is my data stored?",
        answer:
          "Your data is securely stored in globally trusted cloud servers with redundancy and backup systems to prevent data loss.",
      },
      {
        question: "Do you offer 2FA (Two-Factor Authentication)?",
        answer:
          "Yes, Echelon supports 2FA via authenticator apps or SMS for an extra layer of account protection.",
      },
      {
        question: "How do you handle privacy?",
        answer:
          "We strictly follow GDPR and global privacy laws. Your information is never sold or shared with third parties.",
      },
    ],
  };
  const categoryKeys = Object.keys(categories);
  const [selectedCategory, setSelectedCategory] = useState(categoryKeys[0]);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative w-full overflow-hidden px-4 py-16 sm:px-6 lg:px-8">
      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Header */}
        <SectionHeading
          section_name="FAQ's"
          Main_heading="Clear Answers to Help You Get Started"
          Heading_description="Whether you're exploring our features, comparing plans, or preparing your team to onboard, we’ve compiled the essential answers you need. No jargon, no fluff—just straightforward information for fast decision-making."
        />

        {/* Category Tabs */}
        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {Object.entries(categories).map(([key, label]) => (
            <button
              key={key}
              onClick={() => {
                setSelectedCategory(key);
                setOpenIndex(null);
              }}
              className={
                selectedCategory === key
                  ? "border border-black px-4 py-2 rounded-lg font-medium transition-all duration-300 text-black"
                  : "border border-gray-300 px-4 py-2 rounded-lg font-medium transition-all duration-300 text-gray-700 hover:border-gray-400"
              }
            >
              {label}
            </button>
          ))}
        </div>

        {/* FAQ Items */}
        <div className="space-y-2 md:space-x-2">
          {(faqData[selectedCategory as keyof typeof faqData] || []).map(
            (faq, index) => (
              <FAQTab
                key={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onToggle={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
              />
            )
          )}
        </div>
      </div>
    </section>
  );
};

export default FAQs;
