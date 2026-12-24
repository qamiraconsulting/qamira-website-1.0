// Open roles, rendered by src/pages/JobDetail.tsx at /careers/<slug> and
// listed on /careers. Each role's apply form posts to api/apply.ts.
//
// Brand-only, like every public Qamira asset: no founder name, and the
// client a role serves is described ("an Australian client"), never named,
// until the client agrees to be named.
//
// `open: false` takes a role off the careers list and drops it from the
// prerender/sitemap without deleting the copy, so a filled role can be
// reopened later by flipping one flag.

export type JobSection = {
  heading: string;
  /** Plain paragraphs, rendered before any bullets. */
  paragraphs?: string[];
  bullets?: string[];
  /** A closing line, rendered after the bullets. */
  note?: string;
};

/**
 * Which questions a role's apply form asks. Anything left out of a role's
 * form is not shown, not required by api/apply.ts, and stored as NULL.
 * Mirrored (required-ness and question text) in the ROLES map in
 * api/apply.ts -- keep the two in step.
 */
export type JobForm = {
  /** Label and options for the "total experience" select. */
  experienceLabel: string;
  experienceOptions: string[];
  /** Sales-style "international voice / telesales" select. Omit to hide it. */
  voiceExperience?: { label: string; options: string[] };
  /** Placeholder for "current or last role". */
  currentRolePlaceholder: string;
  /** A required yes/no shift question, word for word. Omit to hide it. */
  shiftQuestion?: string;
  /** The "reliable broadband and a quiet place" tick-box. */
  askSetup?: boolean;
  /** Replaces the tick-box's default wording. */
  setupLabel?: string;
  /**
   * How the salary boxes ask: "lpa" (lakh per year, the default) or
   * "monthly" (rupees per month, for entry-level roles where candidates
   * think in monthly pay). Mirrored as salaryUnit in api/apply.ts.
   */
  salaryUnit?: "lpa" | "monthly";
  /** Placeholder and help line for "Where do you live now?". Defaults to the Pune wording. */
  location?: { placeholder: string; hint?: string };
  /** Role-specific written questions, all required. `id` is stored with the answer. */
  questions?: { id: string; label: string; hint?: string }[];
  /** Placeholder for the optional free-text note. */
  notePlaceholder: string;
  /** Replaces the default line under "Apply for this role". */
  applyIntro?: string;
};

export type Job = {
  slug: string;
  open: boolean;
  title: string;
  /** Shown on the careers list and as the page's meta description. */
  summary: string;
  /** One-line facts under the title on the careers list. */
  listLine: string;
  /** Key facts, rendered as a label/value strip under the hero. */
  facts: { label: string; value: string }[];
  sections: JobSection[];
  form: JobForm;
  schema: {
    datePosted: string;
    validThrough: string;
    employmentType: "FULL_TIME" | "PART_TIME" | "CONTRACTOR";
    addressLocality: string;
    addressRegion: string;
    addressCountry: string;
    minMonthsExperience: number;
    /** Remote anywhere in the country: listed as TELECOMMUTE, not as a Pune job. */
    remote?: boolean;
    /** Monthly pay ceiling, for the JobPosting baseSalary. */
    maxMonthlySalaryInr?: number;
  };
};

export const jobs: Job[] = [
  {
    slug: "sales-executive-australia",
    open: false,
    title: "Sales Executive (Australian Market)",
    summary:
      "Work from home in Pune on an Australian client's account: call every new enquiry, quote it clearly and turn it into a booking. Early-morning shift that ends by 1:30pm IST.",
    listLine: "Pune, work from home  ·  Full-time  ·  1-3 years  ·  Melbourne hours (early morning IST)",
    facts: [
      { label: "Location", value: "Pune, work from home" },
      { label: "Type", value: "Full-time" },
      { label: "Experience", value: "1-3 years" },
      { label: "Shift", value: "Melbourne hours (early morning IST)" },
    ],
    sections: [
      {
        heading: "About us",
        paragraphs: [
          "Qamira Consulting helps businesses grow through consulting, process optimisation, automation, IT and software services, and digital marketing. Team Qamira brings years of expertise in performance excellence and process optimisation.",
          "You will join our team and work full-time on the account of an Australian client, an established company in Melbourne.",
        ],
      },
      {
        heading: "About the role",
        paragraphs: [
          "You will be the first voice our client's customers hear after they request a quote or a callback on its website or other channels. You call them, understand their request, give them a clear quote and confirm the booking. When website enquiries are slow, you find and win work on other official platforms.",
          "You are employed by Qamira Consulting, work from home in Pune, and work Melbourne business hours.",
        ],
      },
      {
        heading: "What you'll do",
        bullets: [
          "Call every new quote request and callback request quickly, ideally within 10 minutes during your shift, and keep following up by phone, SMS, WhatsApp and email until you reach them.",
          "Find out what the customer needs.",
          "Turn that into an accurate quote using the client's rate card, pricing template and instant-quote tool, and explain clearly what is included.",
          "Handle questions and objections on price, timing, insurance and trust, and close the booking without hard selling.",
          "Follow up on every open quote until it is booked or closed out.",
          "Win jobs on relevant platforms (part of your training) through the client's accounts: write clear offers, answer customer questions and convert them to bookings, following each platform's rules.",
          "Pass every booked job to the client's operations team with complete details, so the team is prepared for it.",
          "Log every call, outcome and next step in our CRM or lead tracker the same day.",
          "Send a short daily report and tell us which objections and questions keep coming up.",
        ],
      },
      {
        heading: "How success is measured",
        bullets: [
          "Speed to first call on new enquiries",
          "Share of enquiries you reach",
          "Quote-to-booking conversion rate",
          "Number of completed bookings each month, from the website and from platforms",
          "Accuracy of quotes and booking details, measured by changes needed on the day of the move",
        ],
      },
      {
        heading: "What we're looking for",
        bullets: [
          "1-3 years in telesales, inside sales or an international voice process, ideally with customers in Australia, the UK or the US.",
          "Excellent spoken and written English. You speak clearly, follow Australian accents and phrasing with ease, and write clean, friendly, professional messages.",
          "A record of meeting call, conversion or booking targets.",
          "Confidence on the phone: you build rapport fast, ask good questions and ask for the booking.",
          "Comfort with a CRM, spreadsheets, email, SMS and WhatsApp, and online marketplaces.",
          "Organised and reliable, with honest, accurate records.",
          "Based in Pune, or willing to relocate to Pune before joining, and able to work Melbourne business hours consistently, which means an early-morning shift in India.",
        ],
      },
      {
        heading: "Good to have",
        bullets: [
          "Experience selling logistics, home services or real estate.",
          "Experience quoting or bidding on online platforms.",
          "Familiarity with Melbourne suburbs, or a willingness to learn them quickly.",
        ],
      },
      {
        heading: "Shift and location",
        bullets: [
          "Location: work from home in Pune. If you live elsewhere, you need to relocate to Pune before joining.",
          "Employer: Qamira Consulting, working on an Australian client account",
          "Shift: 9:00am to 6:00pm Melbourne time",
          "Shift in India time: 3:30am to 12:30pm IST from October to early April (Melbourne daylight saving); 4:30am to 1:30pm IST for the rest of the year",
          "Working days: 6 days a week, with one weekly off that rotates and can fall on any day",
          "Equipment: we provide a laptop, headset, CRM and platform access. You need reliable broadband and a quiet place to work.",
        ],
        note: "We will train you on our client's services and pricing, Melbourne geography and the platforms you will use.",
      },
    ],
    form: {
      experienceLabel: "Total work experience",
      experienceOptions: ["Less than 1 year", "1 year", "2 years", "3 years", "4+ years"],
      voiceExperience: {
        label: "International voice / telesales",
        options: ["None", "Less than 1 year", "1-2 years", "2-3 years", "3+ years"],
      },
      currentRolePlaceholder: "Company, process and market, e.g. Telesales, AU telecom process",
      shiftQuestion:
        "Can you work 3:30am to 12:30pm IST (October to early April) and 4:30am to 1:30pm IST (rest of the year), 6 days a week with one rotating weekly off?",
      askSetup: true,
      notePlaceholder: "A best month you've had on targets, a market you've sold into, a question for us.",
    },
    schema: {
      datePosted: "2026-10-18",
      validThrough: "2026-12-31",
      employmentType: "FULL_TIME",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
      minMonthsExperience: 12,
    },
  },
  {
    slug: "business-development-executive",
    open: true,
    title: "Business Development Executive",
    summary:
      "Find Indian businesses that need what we build, open the conversation and win them as clients, for our technology solutions and, where it fits, our consulting services. Full-time and fully remote, anywhere in India.",
    listLine: "Remote, India  ·  Full-time  ·  0-2 years  ·  Up to ₹20,000/month + incentive",
    facts: [
      { label: "Location", value: "Remote, anywhere in India" },
      { label: "Employment", value: "Full-time" },
      { label: "Experience", value: "0-2 years. Confident freshers are welcome." },
      { label: "Salary", value: "Up to ₹20,000 a month, plus a monthly performance incentive" },
      { label: "Market", value: "Businesses across India" },
    ],
    sections: [
      {
        heading: "About Qamira",
        paragraphs: [
          "Qamira Consulting helps owner-led and growing businesses run better. We work through two practices. Advisory covers business assessments using our QBPES™ framework, operating model, process, pricing and growth planning. Technology covers websites and online stores, SEO and GEO, AI chatbots, AI voice receptionists, CRM, HRM and reporting. We advise on what to change, and build the systems that change it.",
        ],
      },
      {
        heading: "About the role",
        paragraphs: [
          "We're looking for a Business Development Executive to grow our client base across India. You'll find the right businesses, understand what they need, and make the case for how we can help, whether that's a CRM, an AI receptionist, a new website or a consulting engagement.",
          "This role suits someone who enjoys talking to people, isn't put off by a \"no\", and follows up until there's a clear answer. We care more about confidence, curiosity and the ability to convert than about years of experience.",
        ],
      },
      {
        heading: "What you will do",
        bullets: [
          "Research industries and companies across India to find businesses that fit our services.",
          "Build and maintain target lists with the right decision-makers.",
          "Open conversations through calls, email, WhatsApp and LinkedIn.",
          "Run discovery conversations to understand a prospect's business, challenges and budget.",
          "Match each need to the right service: custom IT solutions (CRM, HRM, AI chatbots, AI voice receptionist, websites, SEO) and, where relevant, our consulting services.",
          "Pitch our services and packages clearly over phone and video calls, and handle objections.",
          "Prepare simple proposals and quotes with support from the team.",
          "Follow up consistently and take smaller deals through to a signed contract.",
          "Spot larger consulting or multi-service opportunities and bring them to our senior team with the groundwork done.",
          "Keep every lead, conversation and next step up to date in our CRM.",
          "Share a weekly update on pipeline, conversions and what you're hearing from the market.",
        ],
      },
      {
        heading: "What we are looking for",
        bullets: [
          "0-2 years in sales, business development, inside sales or another client-facing role; confident freshers are welcome.",
          "Clear, confident spoken and written English and Hindi.",
          "Comfort speaking with business owners and senior managers, on calls and in meetings.",
          "A real interest in technology and how businesses work. You don't need to be technical, but you should be able to explain in plain words what a CRM or an AI chatbot does for a business.",
          "Good research habits: you can look at a company and judge whether it's a fit.",
          "Discipline with follow-ups and a habit of tracking your own work.",
          "Self-driven and target-oriented, and comfortable working remotely in a small team.",
          "A graduate in any discipline; a BBA, MBA or tech background is a plus.",
          "Familiarity with LinkedIn, Google Sheets and any CRM is helpful.",
          "Your own laptop, a reliable internet connection and a quiet place to take calls.",
        ],
        note: "We will judge you on a short piece of real work and a live conversation, not only on your CV.",
      },
      {
        heading: "What you get",
        bullets: [
          "Salary of up to ₹20,000 per month to start, plus a monthly performance-based incentive.",
          "Salary reviews based on performance, with clear room to grow.",
          "Training on our services, the QBPES™ framework and our sales process.",
          "Hands-on exposure to both consulting and technology sales early in your career.",
          "Close work with our senior team and a real say in how we grow.",
        ],
      },
    ],
    form: {
      experienceLabel: "Experience in sales or a client-facing role",
      experienceOptions: ["Fresher", "Less than 1 year", "1 year", "2 years", "3+ years"],
      currentRolePlaceholder: "Company and role, or your course if you're a fresher",
      askSetup: true,
      salaryUnit: "monthly",
      setupLabel: "I have my own laptop, a reliable internet connection and a quiet place to take calls.",
      location: { placeholder: "Your city" },
      questions: [
        {
          id: "business-pick",
          label:
            "Name one Indian business that would benefit from our services. What did you notice about it, and which of our services would you pitch?",
          hint: "Name the business, and say what you noticed about it.",
        },
        {
          id: "cold-opener",
          label: "In five lines, what would you say to that business's owner to get a twenty-minute call?",
        },
      ],
      notePlaceholder: "Anything else we should know, or a question for us.",
      applyIntro:
        "Attach your CV and answer the two short questions. We read the answers closely, so give yourself about ten minutes. Prefer email? Send your CV and answers to careers@qamiraconsulting.com.",
    },
    schema: {
      datePosted: "2026-12-23",
      validThrough: "2027-02-28",
      employmentType: "FULL_TIME",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
      minMonthsExperience: 0,
      remote: true,
      maxMonthlySalaryInr: 20000,
    },
  },
];

export const openJobs = jobs.filter((job) => job.open);

export function findOpenJob(slug: string | undefined): Job | undefined {
  return openJobs.find((job) => job.slug === slug);
}
