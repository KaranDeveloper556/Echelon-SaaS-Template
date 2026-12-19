/* =============================================================================
 *  ECHELON — WEBSITE CONTENT
 * -----------------------------------------------------------------------------
 *  Every piece of text, link, price and image on the website lives in this one
 *  object. Edit the values (the text inside quotes) and the site updates.
 *
 *  Tips
 *  • Keep the quotes and commas. It works just like a JSON file.
 *  • Wrap words in **double asterisks** to make them bold/highlighted
 *    (only where a comment says it is supported).
 *  • Links starting with "/" open a page on this site. Full links
 *    ("https://...") open another website.
 *  • To change an image, put the new file in src/assets, import it in
 *    src/assets/index.ts, and use it below.
 *  • Lists ([ ... ]) can grow or shrink: copy one { ... } item to add another.
 * ========================================================================== */

import {
  CTADecorationImg,
  DesktopDashboardImg,
  DesktopPersonalSpace,
  DesktopWorkSpace,
  FeaturesBentoCardImages,
  Logo,
  MarqueLogos,
  MobileDashboardImg,
  TeamMemberImages,
  TrustedUsers,
} from "../assets";

const [
  contextualCommunicationImg,
  lightweightChatImg,
  projectBoardsImg,
  unifiedWorkspaceImg,
  instantOnboardingImg,
  knowledgeCaptureImg,
] = FeaturesBentoCardImages;

// Your main contact email (used on the Contact page and in the legal pages).
const CONTACT_EMAIL = "hello@echelon.com";

export const siteContent = {
  /* ------------------------------------------------------------------ BRAND */
  brand: {
    name: "Echelon",
    logo: Logo,
    logoAlt: "Echelon logo",
  },

  /* ------------------------------------------------------- SITE SETTINGS --- */
  settings: {
    // Your live website address (no trailing slash). Used for SEO tags.
    siteUrl: "https://echelon-kdevs.netlify.app",

    // Hero "Get Started" button and the closing "Join Now" banner.
    getStartedUrl: "/pricing",

    // Where the pricing plan buttons go, e.g. "https://app.yourdomain.com/signup".
    // The chosen plan is added as ?plan=starter|team|growth.
    signupUrl: "/contact",

    // Navbar "Get in touch" button.
    contactUrl: "/contact",

    // "Watch Demo" video: a YouTube/Vimeo embed link
    // (e.g. "https://www.youtube.com/embed/VIDEO_ID") or a direct .mp4 link.
    // Leave empty ("") to show the screenshot tour (see `demo` below).
    demoVideoUrl: "",

    // Contact form: a form service address that accepts JSON
    // (e.g. Formspree "https://formspree.io/f/your-id").
    // Leave empty and the form only shows a success message (demo mode).
    contactFormEndpoint: "",

    // Newsletter form in the footer: same idea as above. Leave empty for demo mode.
    newsletterEndpoint: "",
  },

  /* ------------------------------------------------------------------- SEO */
  // Browser tab title and Google description for each page.
  seo: {
    titleSuffix: " | Echelon",
    pages: {
      home: {
        title: "Echelon - Centralize Your Team's Chat & Projects",
        description:
          "Echelon combines lightweight team chat, simple project boards and task management in one workspace, so small teams stay aligned and ship faster.",
      },
      about: {
        title: "About",
        description:
          "Meet the team behind Echelon and learn why we built one calm workspace for team chat and project management.",
      },
      features: {
        title: "Features",
        description:
          "Contextual chat, simple project boards, a unified workspace, instant onboarding and searchable knowledge — see everything Echelon can do.",
      },
      pricing: {
        title: "Pricing",
        description:
          "Simple plans for every team size. Start free, then upgrade to Team or Growth. Save 20% when you pay yearly.",
      },
      contact: {
        title: "Contact",
        description:
          "Questions about plans, a demo for your team, or help getting set up? Get in touch with the Echelon team.",
      },
      privacy: {
        title: "Privacy Policy",
        description:
          "How Echelon collects, uses and protects your information.",
      },
      terms: {
        title: "Terms & Conditions",
        description: "The rules for using Echelon.",
      },
      notFound: {
        title: "Page not found",
        description: "The page you were looking for could not be found.",
      },
    },
  },

  /* --------------------------------------------------------------- CONTACT */
  contact: {
    email: CONTACT_EMAIL,
    phone: "+91 98765 43210",
    phoneHours: "Mon–Fri, 9am–6pm IST",
    office: "New Delhi, India",
    responseTime: "We reply within 1 business day",
  },

  /* ---------------------------------------------------------------- NAVBAR */
  navbar: {
    links: [
      { label: "About", url: "/about" },
      { label: "Features", url: "/features" },
      { label: "Pricing", url: "/pricing" },
      { label: "Contact", url: "/contact" },
    ],
    ctaLabel: "Get in touch",
    openMenuLabel: "Open menu",
    closeMenuLabel: "Close menu",
  },

  /* ------------------------------------------------------------ HOME: HERO */
  hero: {
    announcement: {
      text: "🚀 | Introducing AI-Powered Task Suggestions",
      url: "/features",
    },
    trustedBy: {
      text: "Trusted by 10,000+ teams",
      avatars: TrustedUsers,
    },
    headingLines: ["Centralize Your Team's Chat", "And Projects in One Place"],
    // Supports **bold** highlights.
    description:
      "Echelon helps small teams and startups stay productive by combining **lightweight chat**, **task management**, and **team collaboration** tools into a single platform.",
    primaryButtonLabel: "Get Started",
    secondaryButtonLabel: "Watch Demo",
    desktopImage: DesktopDashboardImg,
    mobileImage: MobileDashboardImg,
    imageAlt:
      "Echelon dashboard showing team chat, workspaces and a meeting card",
  },

  /* ------------------------------------------- "WATCH DEMO" SCREENSHOT TOUR */
  demo: {
    dialogLabel: "Echelon product demo",
    tourLabel: "Product tour",
    slides: [
      {
        image: DesktopDashboardImg,
        title: "Chat in context",
        caption:
          "Every conversation sits next to the project it belongs to, with meetings, files and threads in one view.",
      },
      {
        image: DesktopWorkSpace,
        title: "Workspaces for every team",
        caption:
          "Group design, marketing, ops and engineering into workspaces, each with its own channels and unread counts.",
      },
      {
        image: DesktopPersonalSpace,
        title: "Direct messages",
        caption:
          "Quick 1:1 chats for everything that doesn't need a whole channel.",
      },
    ],
  },

  /* ---------------------------------------------------- CUSTOMER LOGO STRIP */
  logos: {
    label: "Companies using Echelon",
    images: MarqueLogos,
  },

  /* ---------------------------------------------- HOME: FEATURES BENTO GRID */
  // Exactly 6 cards: 3 small, 1 wide, 2 medium (the layout expects this order).
  featuresGrid: [
    {
      title: ["Contextual", "Communication"],
      text: "Every message is tied to a specific task or project. No more endless threads—the what and why of every conversation is always clear.",
      image: contextualCommunicationImg,
    },
    {
      title: ["Lightweight", "Chat"],
      text: "Get instant answers without the distraction of heavy messaging apps. Direct and group chat built for focused teamwork.",
      image: lightweightChatImg,
    },
    {
      title: ["Simple Project", "Boards"],
      text: "Drag-and-drop task management that anyone can use. Visualize progress without the complexity of enterprise tools.",
      image: projectBoardsImg,
    },
    {
      title: ["Unified Workspace"],
      text: "Stop platform-hopping. Bring your chat, tasks, and project updates into one single, intuitive interface.",
      image: unifiedWorkspaceImg,
    },
    {
      title: ["Instant", "Onboarding"],
      text: "Designed for speed. Start collaborating in minutes—zero training required. Invite your team with a single link, pick a starter board, and everyone knows where to begin from day one.",
      image: instantOnboardingImg,
    },
    {
      title: ["Knowledge", "Capture"],
      text: "All past discussions, files, and decisions are automatically archived and searchable. New teammates catch up in minutes, and the answer to “why did we do this?” is always one search away.",
      image: knowledgeCaptureImg,
    },
  ],

  /* ---------------------------------------------------------- HOW IT WORKS */
  howItWorks: {
    label: "How it works",
    heading: "From sign-up to shipped in four steps",
    description:
      "Echelon is built to be picked up in minutes. No long onboarding, no complex setup: just a clear path from your first board to a team that moves in sync.",
    stepLabel: "Step",
    // icon: one of "workspace", "invite", "board", "chat", "rocket", "check"
    steps: [
      {
        icon: "workspace",
        title: "Create your workspace",
        description:
          "Sign up with your work email and name your workspace. Echelon sets up a home for your team in seconds.",
        points: ["No credit card needed", "Ready-made starter boards"],
        time: "1 min",
      },
      {
        icon: "invite",
        title: "Invite your team",
        description:
          "Share an invite link or add teammates by email. Everyone lands in the same place with the right access.",
        points: ["Roles and permissions", "Guest access for clients"],
        time: "2 min",
      },
      {
        icon: "board",
        title: "Organize your work",
        description:
          "Turn plans into boards and tasks. Drag cards across stages, set owners and due dates, and see progress at a glance.",
        points: ["Drag-and-drop boards", "Owners, due dates, priorities"],
        time: "5 min",
      },
      {
        icon: "chat",
        title: "Chat in context and ship",
        description:
          "Discuss each task right where the work lives. Decisions, files and updates stay attached, so nothing gets lost.",
        points: ["Threads on every task", "Searchable history"],
        time: "Every day",
      },
    ],
  },

  /* --------------------------------------------------------------- PRICING */
  pricing: {
    label: "Pricing",
    heading: "Smart Plans That Keep Your Team Aligned",
    description:
      "Upgrade to a unified workspace that removes the chaos of scattered tools. Whether you're a small startup or a fast-moving team, our pricing is built to give you clarity, scalability, and everything you need to stay focused and organized.",
    currency: "$",
    period: "month",
    // Yearly discount: 0.2 = 20% off.
    yearlyDiscount: 0.2,
    monthlyLabel: "Monthly",
    yearlyLabel: "Yearly",
    billedMonthlyText: "Billed monthly",
    // {amount} is replaced with the yearly total.
    billedYearlyText: "Billed {amount} yearly",
    freeText: "Free forever",
    popularLabel: "Most popular",
    // Feature rows shown before "Show all features" is clicked.
    collapsedFeatureCount: 4,
    showAllLabel: "Show all {count} features",
    showLessLabel: "Show fewer features",
    // color: "purple" or "lime". highlight: true marks the recommended plan.
    plans: [
      {
        id: "starter",
        name: "Starter",
        monthlyPrice: 0,
        subtitle:
          "Ideal for individuals and small teams getting started with organized communication and task management.",
        buttonLabel: "Start Free",
        color: "purple",
        highlight: false,
        tags: [
          "Task Management",
          "Basic Chat",
          "Kanban Board",
          "Light Notifications",
          "Mobile App Support",
        ],
      },
      {
        id: "team",
        name: "Team",
        monthlyPrice: 15,
        subtitle:
          "Built for small teams that want clarity and speed without switching between multiple apps.",
        buttonLabel: "Get Started",
        color: "lime",
        highlight: true,
        tags: [
          "Team Collaboration",
          "Chat Channels",
          "File Sharing",
          "Daily Workflows",
          "Calendar Sync",
          "Project Reporting",
          "Light Integrations",
        ],
      },
      {
        id: "growth",
        name: "Growth",
        monthlyPrice: 39,
        subtitle:
          "For fast-moving teams and startups that need a centralized hub for all communication and task operations.",
        buttonLabel: "Upgrade to Growth",
        color: "purple",
        highlight: false,
        tags: [
          "Workflow Automations",
          "Full Integrations",
          "Team Insights",
          "Admin Controls",
          "Knowledge Hub",
          "Advanced Chat",
          "Smart Notifications",
          "AI Summaries",
        ],
      },
    ],
    // Same rows for every plan, in the same order, so the cards line up.
    // Use `text` when the wording differs per plan (keys = plan ids above),
    // or `name` + `plans` for a yes/no feature.
    features: [
      {
        text: {
          starter: "Up to 3 team members",
          team: "Up to 15 team members",
          growth: "Unlimited team members",
        },
      },
      {
        text: {
          starter: "1 project board",
          team: "Unlimited project boards",
          growth: "Unlimited project boards",
        },
      },
      {
        text: {
          starter: "100 MB file storage",
          team: "10 GB file storage",
          growth: "100 GB file storage",
        },
      },
      {
        text: {
          starter: "Basic team chat",
          team: "Team chat channels",
          growth: "Channels, threads & guests",
        },
      },
      {
        name: "Unlimited personal tasks",
        plans: ["starter", "team", "growth"],
      },
      {
        name: "Task due dates & reminders",
        plans: ["starter", "team", "growth"],
      },
      { name: "Mobile & web apps", plans: ["starter", "team", "growth"] },
      { name: "Email notifications", plans: ["starter", "team", "growth"] },
      { name: "Recurring tasks", plans: ["team", "growth"] },
      { name: "File sharing", plans: ["team", "growth"] },
      {
        name: "Integrations (Slack, Drive, Notion)",
        plans: ["team", "growth"],
      },
      { name: "Advanced permissions", plans: ["team", "growth"] },
      { name: "Automation workflows", plans: ["growth"] },
      { name: "Admin dashboard", plans: ["growth"] },
      { name: "Analytics & reporting", plans: ["growth"] },
      { name: "Priority support", plans: ["growth"] },
    ],
  },

  /* ---------------------------------------------------------- TESTIMONIALS */
  testimonials: {
    label: "Testimonials",
    heading: "Why Teams Choose Us Over Anything Else",
    description:
      "Our users share how they eliminated tool overload, improved team coordination, and built more efficient workflows. Explore real feedback from leaders, founders, and teams who transformed the way they work using our platform.",
    // Photos can be a link or an imported image.
    items: [
      {
        quote:
          "We replaced three tools with Echelon. Our standups are shorter because everything is already on the board.",
        name: "Jahan Melad",
        position: "Project Manager",
        company: "Buildwave",
        location: "New York City, New York",
        image:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
      },
      {
        quote:
          "Onboarding took one afternoon. The whole company was chatting inside projects by the end of the day.",
        name: "Sarah Chen",
        position: "CEO",
        company: "TechVision",
        location: "San Francisco, California",
        image:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
      },
      {
        quote:
          "Decisions don't get lost in DMs anymore. Every discussion lives next to the task it's about.",
        name: "Marcus Johnson",
        position: "Director of Operations",
        company: "Innovate Labs",
        location: "Austin, Texas",
        image:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop",
      },
      {
        quote:
          "Simple enough for our designers, powerful enough for our engineers. That balance is rare.",
        name: "Emily Rodriguez",
        position: "Product Lead",
        company: "DesignCo",
        location: "Seattle, Washington",
        image:
          "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop",
      },
      {
        quote:
          "Search across chats and files saves my team hours every week. New hires find answers on their own.",
        name: "David Park",
        position: "CTO",
        company: "CloudSync",
        location: "Boston, Massachusetts",
        image:
          "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop",
      },
      {
        quote:
          "Our campaigns ship faster because briefs, feedback and approvals finally live in one place.",
        name: "Olivia Martinez",
        position: "VP of Marketing",
        company: "GrowthHub",
        location: "Miami, Florida",
        image:
          "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop",
      },
    ],
  },

  /* ------------------------------------------------------------------ FAQS */
  faqs: {
    label: "FAQs",
    heading: "Clear Answers to Help You Get Started",
    description:
      "Whether you're exploring our features, comparing plans, or preparing your team to onboard, we've compiled the essential answers you need. No jargon, no fluff—just straightforward information for fast decision-making.",
    categories: [
      {
        label: "Echelon",
        items: [
          {
            question: "How is Echelon different from Slack + Trello?",
            answer:
              "Echelon combines real-time communication and project management into one unified workspace. Unlike using separate tools, Echelon keeps chats, tasks, files, and workflows tightly integrated—reducing context switching and boosting team productivity.",
          },
          {
            question: "Is there a free trial available?",
            answer:
              "Yes! The Starter plan is free forever, and the Team and Growth plans come with a 14-day free trial with full access—no credit card required.",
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
      },
      {
        label: "Pricing Plans",
        items: [
          {
            question: "How much does Echelon cost?",
            answer:
              "Echelon offers three plans: Starter (free), Team ($15 per month) and Growth ($39 per month). Pick the one that fits your team size and workflow.",
          },
          {
            question: "Do you offer a free plan?",
            answer:
              "Yes, the Starter plan is free forever and includes the essentials for individuals and small teams just getting started.",
          },
          {
            question: "Is the yearly plan discounted?",
            answer:
              "Yes! Paying yearly saves you 20% compared to paying monthly.",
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
      },
      {
        label: "Features",
        items: [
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
      },
      {
        label: "Security",
        items: [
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
      },
    ],
  },

  /* ------------------------------------------------ CLOSING "JOIN NOW" BANNER */
  cta: {
    headingLines: ["Work Smarter.", "Grow Faster."],
    description:
      "Join 10,000+ teams using Echelon to simplify communication, manage tasks efficiently, and boost productivity — all in one platform.",
    buttonLabel: "Join Now with Echelon",
    decorationImage: CTADecorationImg,
  },

  /* ---------------------------------------------------------------- FOOTER */
  footer: {
    newsletter: {
      heading: "Stay updated with Echelon",
      text: "Product updates, new features and tips for running a calmer, faster team. No spam, unsubscribe anytime.",
      placeholder: "Your Email Address",
      inputLabel: "Email address",
      buttonLabel: "Subscribe",
      successMessage: "Thanks for subscribing! Check your inbox to confirm.",
      errorMessage: "Something went wrong. Please try again.",
    },
    linkGroups: [
      {
        heading: "Product",
        links: [
          { label: "Features", url: "/features" },
          { label: "Pricing", url: "/pricing" },
        ],
      },
      {
        heading: "Company",
        links: [
          { label: "About", url: "/about" },
          { label: "Contact", url: "/contact" },
        ],
      },
      {
        heading: "Legal",
        links: [
          { label: "Privacy Policy", url: "/privacy" },
          { label: "Terms", url: "/terms" },
        ],
      },
    ],
    // {year} is replaced with the current year.
    copyright: "© {year} Echelon. All rights reserved",
    legalLinks: [
      { label: "Privacy Policy", url: "/privacy" },
      { label: "Terms & conditions", url: "/terms" },
    ],
    // Designer credit. Set to null to hide it.
    credit: {
      label: "❤️Website Made by KaranDeveloper556",
      url: "https://www.linkedin.com/in/karan-bohra-34a0152a8/",
    } as { label: string; url: string } | null,
  },

  /* ------------------------------------------------------------ ABOUT PAGE */
  about: {
    // The last word(s) after the dash are shown in the accent color.
    heading: "Unified communication and task management for teams",
    headingAccent: "Echelon",
    intro:
      "is built for modern teams who are tired of juggling multiple tools for communication and task management. By combining real-time chat with a simple, intuitive project board, Echelon creates a centralized workspace where ideas flow, tasks stay organized, and teams move faster together. Whether you're a startup or a growing business, Echelon helps you reduce chaos, improve transparency, and get more done — without the complexity.",
    stats: [
      { value: "10K+", label: "Active Teams" },
      { value: "50K+", label: "Tasks Managed Weekly" },
      { value: "99.9%", label: "Uptime Reliability" },
      { value: "2x", label: "Faster Collaboration" },
    ],
  },

  /* ------------------------------------------------------------------ TEAM */
  team: {
    label: "Team",
    heading: "Echelon Team Members",
    description:
      "We are a passionate group of builders, designers, and thinkers working together to create something extraordinary.",
    // Leave `image` out (or set it to "") to show the person's initials instead.
    members: [
      { name: "Sarah Mitchell", role: "Co-Founder & CEO", image: "" },
      { name: "James Okafor", role: "CTO & Lead Engineer", image: "" },
      { name: "Priya Sharma", role: "Head of Product", image: "" },
      {
        name: "Leo Fernandez",
        role: "UI/UX Designer",
        image: TeamMemberImages[0],
      },
      { name: "Nadia Kowalski", role: "Marketing Director", image: "" },
      { name: "Chen Wei", role: "Backend Architect", image: "" },
      {
        name: "Luca Romano",
        role: "Mobile Developer",
        image: TeamMemberImages[1],
      },
      { name: "Yuna Takahashi", role: "Brand Strategist", image: "" },
    ],
  },

  /* --------------------------------------------------------- FEATURES PAGE */
  featuresPage: {
    label: "Features",
    heading: "Work smarter with a truly unified workspace",
    description:
      "Bring your team, tasks, and communication into one seamless platform designed for clarity and speed. Eliminate distractions, stay aligned in real time, and turn everyday work into measurable progress—without the complexity of traditional tools.",
    items: [
      {
        title: "Contextual Communication",
        description:
          "Turn every conversation into meaningful progress. Messages are directly tied to tasks and projects, so your team always understands the context, purpose, and next steps—without digging through endless threads.",
        points: [
          "Connect chats directly with tasks and workflows",
          "Keep every discussion structured and actionable",
          "Eliminate confusion from scattered conversations",
          "Collaborate with clarity across teams",
        ],
        image: contextualCommunicationImg,
      },
      {
        title: "Lightweight Chat",
        description:
          "Experience communication that stays out of your way. A fast, minimal, and distraction-free chat system designed to keep teams focused while still being instantly responsive.",
        points: [
          "Real-time messaging without unnecessary clutter",
          "Focused 1:1 and group conversations",
          "No noise—just what matters",
          "Built for speed and simplicity",
        ],
        image: lightweightChatImg,
      },
      {
        title: "Simple Project Boards",
        description:
          "Manage projects with clarity and ease using intuitive visual boards. Designed for everyone—from beginners to power users—without the complexity of traditional project management tools.",
        points: [
          "Drag-and-drop tasks with zero friction",
          "Visualize progress at a glance",
          "Organize work without complexity",
          "Scale from small teams to large workflows",
        ],
        image: projectBoardsImg,
      },
      {
        title: "Unified Workspace",
        description:
          "Bring everything together in one powerful workspace. Chat, tasks, files, and updates—all unified into a single, seamless experience that keeps your team aligned and productive.",
        points: [
          "All-in-one hub for communication and execution",
          "Eliminate constant switching between tools",
          "Keep your entire workflow in one place",
          "Boost productivity with a connected system",
        ],
        image: unifiedWorkspaceImg,
      },
      {
        title: "Instant Onboarding",
        description:
          "Start fast and scale effortlessly. Designed for instant adoption so your team can jump in and collaborate without long onboarding sessions or complex setup.",
        points: [
          "Get started in minutes, not days",
          "No training required for new users",
          "Clean and intuitive user experience",
          "Seamless team adoption from day one",
        ],
        image: instantOnboardingImg,
      },
      {
        title: "Knowledge Capture",
        description:
          "Turn everyday work into a lasting knowledge base. Automatically capture conversations, decisions, and files so your team never loses important information again.",
        points: [
          "Auto-archive conversations and files",
          "Powerful search across all content",
          "Build a living knowledge base effortlessly",
          "Access past decisions anytime",
        ],
        image: knowledgeCaptureImg,
      },
    ],
  },

  /* ---------------------------------------------------------- PRICING PAGE */
  pricingPage: {
    heading: "Invest in clarity, speed, and team performance",
    headingAccent: "Echelon",
  },

  /* ---------------------------------------------------------- CONTACT PAGE */
  contactPage: {
    label: "Contact",
    heading: "Get in touch",
    description:
      "Questions about plans, a demo for your team, or help getting set up? Send us a message and a real person will get back to you.",
    emailCard: {
      title: "Email",
      description: "Sales, support and general questions",
    },
    phoneCard: { title: "Phone" },
    officeCard: { title: "Office", description: "Visit our workspace" },
    form: {
      heading: "Send us a message",
      nameLabel: "Full name",
      namePlaceholder: "Jane Cooper",
      emailLabel: "Work email",
      emailPlaceholder: "jane@company.com",
      companyLabel: "Company",
      companyPlaceholder: "Acme Inc.",
      teamSizeLabel: "Team size",
      teamSizePlaceholder: "Select team size",
      teamSizes: ["1–10", "11–50", "51–200", "200+"],
      planLabel: "Plan you're interested in",
      planNotSure: "Not sure yet",
      // {plan} is replaced with the plan name.
      planPickedText: "You picked the {plan} plan",
      messageLabel: "How can we help?",
      messagePlaceholder:
        "Tell us about your team and what you're looking for.",
      submitLabel: "Send message",
      sendingLabel: "Sending…",
      errors: {
        nameRequired: "Please enter your name.",
        emailRequired: "Please enter your email.",
        emailInvalid: "That email doesn't look right.",
        messageTooShort: "Tell us a little more (at least 10 characters).",
        sendFailed: "Something went wrong. Please try again, or email us at",
      },
      // {name} is replaced with the sender's first name.
      successTitle: "Thanks, {name}!",
      successText: "Your message is on its way.",
      sendAnotherLabel: "Send another message",
    },
  },

  /* ------------------------------------------------------------ LEGAL PAGES */
  // Sample text: replace with policies reviewed for your business.
  legal: {
    label: "Legal",
    lastUpdatedLabel: "Last updated:",
    privacy: {
      heading: "Privacy Policy",
      intro: "How Echelon collects, uses and protects your information.",
      lastUpdated: "January 1, 2026",
      sections: [
        {
          heading: "Information we collect",
          paragraphs: [
            "When you create an Echelon account we collect your name, email address and workspace details. When you use the product we store the messages, tasks, files and boards you and your team create.",
            "We also collect basic usage data, such as device type, browser and pages visited, to keep the service reliable and improve it.",
          ],
        },
        {
          heading: "How we use your information",
          paragraphs: [
            "We use your information to provide and maintain Echelon, secure your account, send product and billing emails, and respond to support requests.",
            "We never sell your personal data, and we do not use your workspace content to advertise to you.",
          ],
        },
        {
          heading: "Sharing and third parties",
          paragraphs: [
            "We share data only with service providers that help us run Echelon (for example hosting, payment processing and email delivery), and only as needed for them to perform those services.",
            "We may disclose information if required by law or to protect the rights and safety of our users.",
          ],
        },
        {
          heading: "Data retention and security",
          paragraphs: [
            "We keep your data for as long as your account is active. When you delete your workspace, we remove its content from our systems within 30 days, except where we must keep records for legal reasons.",
            "Data is encrypted in transit and at rest, and access is limited to team members who need it to operate the service.",
          ],
        },
        {
          heading: "Your rights",
          paragraphs: [
            "You can access, export, correct or delete your personal data at any time from your account settings, or by contacting us.",
          ],
        },
        {
          heading: "Contact us",
          paragraphs: [
            `Questions about this policy? Reach us at ${CONTACT_EMAIL}.`,
          ],
        },
      ],
    },
    terms: {
      heading: "Terms & Conditions",
      intro: "The rules for using Echelon, written to be read.",
      lastUpdated: "January 1, 2026",
      sections: [
        {
          heading: "Using Echelon",
          paragraphs: [
            "By creating an account or using Echelon you agree to these terms. If you use Echelon on behalf of an organization, you confirm you are allowed to accept them for that organization.",
          ],
        },
        {
          heading: "Your account",
          paragraphs: [
            "You are responsible for keeping your login details safe and for all activity in your workspace. Let us know straight away if you suspect unauthorized access.",
          ],
        },
        {
          heading: "Your content",
          paragraphs: [
            "You own the messages, tasks and files you add to Echelon. You give us permission to store and process that content only so we can provide the service to you.",
          ],
        },
        {
          heading: "Plans and billing",
          paragraphs: [
            "Paid plans are billed in advance each month or year. You can upgrade, downgrade or cancel at any time; cancellations take effect at the end of the current billing period.",
          ],
        },
        {
          heading: "Acceptable use",
          paragraphs: [
            "Do not use Echelon to break the law, send spam, distribute malware, or interfere with the service or other users.",
            "We may suspend accounts that violate these rules.",
          ],
        },
        {
          heading: "Changes to these terms",
          paragraphs: [
            "We may update these terms from time to time. If a change is significant, we will notify you by email or in the app before it takes effect.",
          ],
        },
        {
          heading: "Contact us",
          paragraphs: [
            `Questions about these terms? Reach us at ${CONTACT_EMAIL}.`,
          ],
        },
      ],
    },
  },

  /* --------------------------------------------------------------- 404 PAGE */
  notFound: {
    label: "Error 404",
    code: "404",
    heading: "This page went off-board",
    // {path} is replaced with the address the visitor tried.
    text: "We couldn't find {path}. It may have moved, or the link might be mistyped.",
    homeButtonLabel: "Back to home",
    contactButtonLabel: "Contact us",
    popularPages: [
      {
        label: "Features",
        url: "/features",
        description: "See what Echelon can do",
      },
      {
        label: "Pricing",
        url: "/pricing",
        description: "Plans for every team size",
      },
      {
        label: "About",
        url: "/about",
        description: "Meet the team behind Echelon",
      },
    ],
  },
};

export type SiteContent = typeof siteContent;
