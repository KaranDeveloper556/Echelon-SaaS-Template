import { Pricing_Card, SectionHeading } from "../index";

const PricingSection = () => {
  const pricingPlansData = [
    {
      id: 1,
      planName: "Starter",
      price: 0,
      currency: "$",
      period: "month",
      subtitle:
        "Ideal for individuals and small teams getting started with organized communication and task management.",
      features: [
        { name: "Unlimited personal tasks", included: true },
        { name: "Basic team chat", included: true },
        { name: "1 project board", included: true },
        { name: "Up to 3 team members", included: true },
        { name: "100MB file storage", included: true },
        { name: "Task due dates", included: true },
        { name: "Email notifications", included: true },
        { name: "Mobile & web access", included: true },
        { name: "Recurring tasks", included: false },
        { name: "Team chat channels", included: false },
        { name: "File sharing", included: false },
        { name: "Advanced permissions", included: false },
        { name: "Integrations (Slack, Drive, Notion)", included: false },
        { name: "Automation workflows", included: false },
        { name: "Admin dashboard", included: false },
        { name: "Analytics & reporting", included: false },
        { name: "Priority support", included: false },
      ],
      services: [
        "Task Management",
        "Basic Chat",
        "Kanban Board",
        "Light Notifications",
        "Mobile App Support",
      ],
      buttonText: "Start Free",
      gradientFrom: "from-primary-400",
      gradientVia: "via-black",
      gradientTo: "to-primary-400",
    },

    {
      id: 2,
      planName: "Team",
      price: 15,
      currency: "$",
      period: "month",
      subtitle:
        "Built for small teams that want clarity and speed without switching between multiple apps.",
      features: [
        { name: "Unlimited personal tasks", included: true },
        { name: "Basic team chat", included: true },
        { name: "1 project board", included: true },
        { name: "Up to 3 team members", included: true },
        { name: "100MB file storage", included: true },
        { name: "Task due dates", included: true },
        { name: "Email notifications", included: true },
        { name: "Mobile & web access", included: true },
        { name: "Recurring tasks", included: true },
        { name: "Team chat channels", included: true },
        { name: "File sharing", included: true },
        { name: "Advanced permissions", included: true },
        { name: "Integrations (Slack, Drive, Notion)", included: true },
        { name: "Automation workflows", included: false },
        { name: "Admin dashboard", included: false },
        { name: "Analytics & reporting", included: false },
        { name: "Priority support", included: false },
      ],
      services: [
        "Team Collaboration",
        "Chat Channels",
        "File Sharing",
        "Daily Workflows",
        "Calendar Sync",
        "Project Reporting",
        "Light Integrations",
      ],
      buttonText: "Get Started",
      gradientFrom: "from-secondary-600",
      gradientVia: "via-black",
      gradientTo: "to-secondary-600",
    },

    {
      id: 3,
      planName: "Growth",
      price: 39,
      currency: "$",
      period: "month",
      subtitle:
        "For fast-moving teams and startups that need a centralized hub for all communication and task operations.",
      features: [
        { name: "Unlimited personal tasks", included: true },
        { name: "Basic team chat", included: true },
        { name: "1 project board", included: true },
        { name: "Up to 3 team members", included: true },
        { name: "100MB file storage", included: true },
        { name: "Task due dates", included: true },
        { name: "Email notifications", included: true },
        { name: "Mobile & web access", included: true },
        { name: "Recurring tasks", included: true },
        { name: "Team chat channels", included: true },
        { name: "File sharing", included: true },
        { name: "Advanced permissions", included: true },
        { name: "Integrations (Slack, Drive, Notion)", included: true },
        { name: "Automation workflows", included: true },
        { name: "Admin dashboard", included: true },
        { name: "Analytics & reporting", included: true },
        { name: "Priority support", included: true },
      ],
      services: [
        "Workflow Automations",
        "Full Integrations",
        "Team Insights",
        "Admin Controls",
        "Knowledge Hub",
        "Advanced Chat",
        "Smart Notifications",
        "AI Summaries",
      ],
      buttonText: "Upgrade to Growth",
      gradientFrom: "from-primary-400",
      gradientVia: "via-black",
      gradientTo: "to-primary-400",
    },
  ];

  return (
    <section className="pricing-section p-4 md:p-8">
      <div className="pricing-inner-wapper max-w-7xl mx-auto">
        {/* Pricing - Heading Block */}
        <SectionHeading
          section_name="Pricing"
          Main_heading="Smart Plans That Keep Your Team Aligned"
          Heading_description="Upgrade to a unified workspace that removes the chaos of scattered tools. Whether you're a small startup or a fast-moving team, our pricing is built to give you clarity, scalability, and everything you need to stay focused and organized."
        />
        {/* Pricing - Subscription models */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {pricingPlansData.map((plan) => (
            <Pricing_Card key={plan.id} {...plan} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
