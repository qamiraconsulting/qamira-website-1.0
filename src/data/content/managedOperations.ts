// /managed-operations -- the Managed Operations practice: outsourced
// back-office work and customer support, run by dedicated executives.
// The third practice, with the same weight as advisory and technology.
//
// Copy rules for this page (on top of the site's usual ones):
// - Customer support is email and chat for every market. Phone (voice)
//   support is offered for businesses in India only: never offer it for
//   other markets, and keep headset or call imagery off the page.
// - No prices: the fee is a fixed monthly amount per executive, quoted
//   after a short call.
// - Be plain that the team is in India and works the client's hours.

export const MANAGED_OPERATIONS_PATH = "/managed-operations";

// Every call to action on the page opens the contact form with this
// service already chosen (see the service select in pages/Contact.tsx).
export const managedOperationsContactLink = "/contact?service=managed-operations";

export const managedOperationsSeo = {
  title: "Managed back-office and customer support | Qamira Consulting",
  description:
    "Dedicated, trained people running your back-office and customer support, working your hours inside your systems, with daily quality checks and weekly reporting. Start with a 60-day trial.",
};

export const moHero = {
  eyebrow: "Managed Operations",
  title: "Your back office, run properly.",
  lede: "We run back-office work and customer support for growing businesses. You get dedicated, trained people working your hours, inside your systems, with a supervisor and weekly reporting on every account.",
  primaryCta: { label: "Start a 60-day trial", to: managedOperationsContactLink },
  secondaryCta: { label: "See how it works", href: "#how-we-run-it" },
};

export const moPainPoints = {
  heading: "Sound familiar?",
  items: [
    "Your best people spend their days on admin instead of growing the business.",
    "Customer emails wait too long for a reply when things get busy.",
    "Hiring takes months, and when someone leaves you start again.",
    "One person off sick and the work piles up.",
    "You've tried freelancers, but managing them became another job.",
  ],
};

export type MoIconKey =
  | "orders"
  | "listings"
  | "returns"
  | "support"
  | "documents"
  | "reporting"
  | "people"
  | "quality"
  | "performance"
  | "workforce"
  | "process"
  | "benefit";

export type MoItem = { title: string; body: string; icon: MoIconKey };

export const moWork: { heading: string; intro: string; items: MoItem[] } = {
  heading: "What we take on",
  intro: "We work in the tools you already use: your store, your helpdesk, your CRM and your spreadsheets.",
  items: [
    {
      title: "Order processing",
      body: "New orders, fulfilment updates and order queries, handled every day.",
      icon: "orders",
    },
    {
      title: "Listings and catalogue",
      body: "New products, price and stock updates, and keeping product data clean.",
      icon: "listings",
    },
    {
      title: "Returns and refunds",
      body: "Logging returns, processing refunds and keeping customers updated.",
      icon: "returns",
    },
    {
      title: "Customer support",
      body: "Email and chat replies in your tone, within agreed response times. For businesses in India, phone support too.",
      icon: "support",
    },
    {
      title: "Data and documents",
      body: "Data entry and cleaning, invoices and document processing.",
      icon: "documents",
    },
    {
      title: "CRM and reporting",
      body: "Keeping records up to date and producing the reports you need.",
      icon: "reporting",
    },
  ],
};

export const moHowWeRunIt: { heading: string; intro: string; items: MoItem[] } = {
  heading: "How we run it",
  intro: "Outsourcing works when it's managed well. This is what every account gets.",
  items: [
    {
      title: "Dedicated people",
      body: "Executives who work only on your account. We recruit them, train them on your processes and manage them day to day, and we document everything as we go, so knowledge stays with your account.",
      icon: "people",
    },
    {
      title: "Daily quality checks",
      body: "A supervisor checks the work every day for accuracy, response time and volume.",
      icon: "quality",
    },
    {
      title: "Performance management",
      body: "We agree targets with you before we start, track them, and report against them every week.",
      icon: "performance",
    },
    {
      title: "Workforce management",
      body: "Cover for leave, sickness and seasonal peaks, so the work never stops.",
      icon: "workforce",
    },
    {
      title: "Process optimisation",
      body: "In the first weeks we map how the work is really done and remove wasted steps before we scale it.",
      icon: "process",
    },
    {
      title: "Benefit realisation",
      body: "We agree upfront what success looks like (hours saved, faster responses, fewer errors), then measure it and report it.",
      icon: "benefit",
    },
  ],
};

export const moExperience =
  "Our leadership has 10+ years running BPO operations: call centres, workforce management, performance management, process optimisation and benefit realisation.";

export const moData = {
  heading: "Your systems, your data, your control",
  body: "Our team works inside your own tools, each person under a named login you control. We sign an NDA and we don't download your data. You can see who did what, and switch off access at any time.",
};

export const moTrial = {
  heading: "Start with a 60-day trial",
  intro: "Outsourcing feels like a big decision, so we make it a small one.",
  steps: [
    { title: "Agree", body: "We agree the work, the hours and the targets with you." },
    {
      title: "Set up",
      body: "We map your process, set up access and train your dedicated executive. Work starts about 10 working days after you sign.",
    },
    { title: "Run and report", body: "We run the work with a supervisor from day one and report every week." },
  ],
  closing:
    "At the end of 60 days you'll have real numbers on quality, speed and time saved. If it's working, we grow at your pace. If it isn't, you walk away.",
  cta: { label: "Start a 60-day trial", to: managedOperationsContactLink },
};

export const moWhoFor = {
  heading: "Who we work with",
  body: "Online stores, service businesses and growing companies in India, the Middle East, the US, the UK and Australia. Our team is based in India and works during your business hours.",
};

export const moFaq = [
  {
    question: "How much does it cost?",
    answer:
      "It's a fixed monthly fee for each dedicated executive, and it depends on the work and the hours. We'll give you a clear quote after a short call.",
  },
  {
    question: "How quickly can you start?",
    answer:
      "Usually about 10 working days after you sign. That gives us time to map your process, set up access and train your executive.",
  },
  {
    question: "What kind of customer support do you cover?",
    answer:
      "Email and chat for every client, written in your tone and answered within the response times we agree with you. For businesses in India we also run phone support: answering customer calls and making follow-up calls.",
  },
  {
    question: "Is my data safe?",
    answer:
      "We work inside your own systems under named logins you control. We sign an NDA, we don't download your data, and you can switch off access at any time.",
  },
  {
    question: "What happens if it doesn't work out?",
    answer: "That's what the 60-day trial is for. If it isn't working, you walk away.",
  },
  {
    question: "Which tools do you work in?",
    answer:
      "The ones you already use, including your store platform, helpdesk, CRM and spreadsheets. We don't ask you to change anything.",
  },
];

export const moFinalCta = {
  heading: "What would you hand over first?",
  body: "Tell us about the work that's slowing your team down. We'll show you how we'd run it.",
  cta: { label: "Start a 60-day trial", to: managedOperationsContactLink },
};
