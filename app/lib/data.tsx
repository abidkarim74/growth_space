// ============================================================
// Growth Space Co — Static Content Data
// ============================================================
// Single source of truth for all site content. When a backend
// is added, replace these exports with fetch() / API calls.
// Every object conforms to the interfaces in types.ts.
// ============================================================

import React from "react";
import {
  Brain,
  Target,
  Users,
  Building2,
  Award,
  Sparkles,
  GraduationCap
} from "lucide-react";

import type {
  Service,
  Program,
  Testimonial,
  BlogPost,
  TeamMember,
  FAQ,
  Stat,
  TimelineEvent,
  UpcomingEvent,
} from "./types";

// ── Company Info ────────────────────────────────────────────
export const COMPANY = {
  name: "Growth Space Co",
  tagline: "Unlock Your Potential for Growth",
  phone: "+92 309 4183966",
  phoneLink: "https://wa.me/923094183966",
  email: "hello@growthspaceco.com",
  location: "Lahore, Pakistan",
  founded: "2023",
  social: {
    linkedin: "https://www.linkedin.com/company/growthspaceco",
    instagram: "https://www.instagram.com/growthspaceco",
    facebook: "https://www.facebook.com/growthspaceco",
  },
} as const;

// ── Founder ─────────────────────────────────────────────────
export const FOUNDER: TeamMember = {
  name: "Areeha Rafique",
  role: "Founder & Lead Trainer",
  bio: "Areeha Rafique is an internationally certified NLP & Hypnosis Trainer and Psychologist. She founded Growth Space Co in 2023 to help people unlock their potential across emotional, relational, and financial spaces. With accreditations from ABNLP and ABH, she brings a research-backed, deeply human approach to every session — combining the precision of NLP with the depth of clinical hypnosis.",
  qualifications: [
    "Internationally Certified NLP Trainer",
    "Certified Clinical Hypnosis Practitioner",
    "Licensed Psychologist",
    "ABNLP Accredited",
    "ABH Accredited",
  ],
};

// ── Services ────────────────────────────────────────────────
export const SERVICES: Service[] = [
  {
    id: "therapy",
    title: "Therapy Sessions",
    subtitle: "Heal the root, not just the symptom",
    description:
      "One-on-one therapeutic sessions using NLP and clinical hypnosis to address anxiety, trauma, limiting beliefs, and emotional blocks. Each session is tailored to your unique needs and paced to your comfort.",
    features: [
      "Individual therapy sessions",
      "NLP-based therapeutic interventions",
      "Clinical hypnosis for deep pattern work",
      "Trauma processing and resolution",
      "Anxiety and stress management",
    ],
    icon: <Brain />,
    href: "/services#therapy",
  },
  {
    id: "coaching",
    title: "1-on-1 Coaching",
    subtitle: "Guided growth across your three spaces",
    description:
      "Personal coaching that moves through awareness, reframe, practice, and integration. Work directly with a certified coach to expand your emotional capacity, relational skills, or financial mindset.",
    features: [
      "Emotional Space coaching",
      "Relational Space coaching",
      "Financial Space coaching",
      "Customized growth roadmap",
      "Accountability and integration support",
    ],
    icon: <Target />,
    href: "/services#coaching",
  },
  {
    id: "group",
    title: "Group Sessions",
    subtitle: "Grow together, go further",
    description:
      "Small-group coaching workshops and support circles where shared experience accelerates individual growth. Facilitated environments for learning, practice, and peer accountability.",
    features: [
      "Guided group coaching sessions",
      "Peer support circles",
      "Interactive workshops",
      "Community-based learning",
      "Shared practice and feedback",
    ],
    icon: <Users />,
    href: "/services#group",
  },
  {
    id: "corporate",
    title: "Corporate Training",
    subtitle: "Elevate your team's capacity",
    description:
      "Custom-designed training programs for organizations. Build communication skills, emotional intelligence, leadership presence, and team resilience using proven NLP methodologies.",
    features: [
      "Leadership communication training",
      "Team emotional intelligence workshops",
      "Conflict resolution frameworks",
      "Workplace resilience programs",
      "Custom organizational assessments",
    ],
    icon: <Building2 />,
    href: "/services#corporate",
  },
];

// ── Programs ────────────────────────────────────────────────
export const PROGRAMS: Program[] = [
  {
    id: "nlp-practitioner",
    title: "NLP Practitioner Certification",
    subtitle: "Master the language of the mind",
    description:
      "A comprehensive certification program accredited by ABNLP. Learn the foundational tools of Neuro-Linguistic Programming — rapport building, anchoring, reframing, meta-model, Milton model, and more. Graduate as a globally recognized NLP Practitioner.",
    modules: [
      {
        title: "Foundations of NLP",
        description:
          "Presuppositions, representational systems, sensory acuity, and the communication model.",
      },
      {
        title: "Rapport & Influence",
        description:
          "Matching, mirroring, pacing, leading, and the art of calibrated communication.",
      },
      {
        title: "Patterns of Change",
        description:
          "Anchoring, swish pattern, reframing, timeline techniques, and belief change.",
      },
      {
        title: "Language Mastery",
        description:
          "Meta-model, Milton model, sleight of mouth, and human language styles (predicates).",
      },
      {
        title: "Integration & Practice",
        description:
          "Live supervised practice sessions, case studies, and final assessment.",
      },
    ],
    duration: "8 weeks (2 modules)",
    certification: "ABNLP Certified NLP Practitioner",
    icon: <Award />,
    href: "/programs#nlp-practitioner",
  },
  {
    id: "hypnosis",
    title: "Clinical Hypnosis Training",
    subtitle: "Access the subconscious with precision",
    description:
      "Learn clinical hypnosis techniques accredited by ABH. This program covers inductions, deepening techniques, suggestion therapy, regression, and parts therapy — equipping you to facilitate transformative sessions.",
    modules: [
      {
        title: "Hypnosis Foundations",
        description:
          "History of hypnosis, myths vs. science, the trance state, and suggestibility.",
      },
      {
        title: "Induction & Deepening",
        description:
          "Progressive relaxation, rapid inductions, Ericksonian methods, and depth testing.",
      },
      {
        title: "Therapeutic Applications",
        description:
          "Suggestion therapy, regression, parts therapy, and pain management.",
      },
      {
        title: "Advanced Techniques",
        description:
          "Metaphor construction, age regression, timeline therapy under hypnosis.",
      },
    ],
    duration: "6 weeks",
    certification: "ABH Certified Hypnosis Practitioner",
    icon: <Sparkles />,
    href: "/programs#hypnosis",
  },
  {
    id: "masterclass",
    title: "Weekly Masterclasses",
    subtitle: "Live learning, every week",
    description:
      "Free and paid live webinars on focused topics — human language styles, the art of detachment, emotional regulation, money mindset, and more. Join on Zoom and grow with the community.",
    modules: [
      {
        title: "Human Language Styles",
        description:
          "Identify and adapt to different language patterns for deeper rapport.",
      },
      {
        title: "The Art of Detachment",
        description:
          "Understand grief after ending relationships and work through it with NLP & Hypnosis.",
      },
      {
        title: "Emotional Regulation",
        description:
          "Practical tools to shift from reactive to responsive in real time.",
      },
      {
        title: "Money Mindset Reset",
        description:
          "Uncover and rewrite the subconscious beliefs keeping your income capped.",
      },
    ],
    duration: "1–2 hours per session",
    certification: "Certificate of Attendance",
    icon: <GraduationCap />,
    href: "/programs#masterclass",
  },
];

// ── Testimonials ────────────────────────────────────────────
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    quote:
      "I came in for the money mindset work and left understanding why I kept ending every relationship the same way. Growth Space Co helped me see the connection between spaces I never thought were linked.",
    author: "Program Graduate",
    role: "Financial & Relational Space",
    program: "1-on-1 Coaching",
  },
  {
    id: "t2",
    quote:
      "The NLP Practitioner course changed everything — not just my career, but how I show up in every conversation. Areeha doesn't just teach techniques, she models them.",
    author: "NLP Practitioner Graduate",
    role: "Certification Student",
    program: "NLP Practitioner Certification",
  },
  {
    id: "t3",
    quote:
      "I was skeptical about hypnosis until my first session. Within three sessions, the anxiety pattern I'd carried for years simply stopped running. I finally feel like I'm responding instead of reacting.",
    author: "Therapy Client",
    role: "Emotional Space",
    program: "Therapy Sessions",
  },
  {
    id: "t4",
    quote:
      "The weekly webinars alone have given me more practical tools than years of reading self-help books. The community here is real, supportive, and genuinely growing.",
    author: "Community Member",
    role: "Masterclass Attendee",
    program: "Weekly Masterclasses",
  },
  {
    id: "t5",
    quote:
      "Setting boundaries used to feel impossible. After working through the relational space program, I can hold a boundary without guilt and stay connected at the same time.",
    author: "Coaching Client",
    role: "Relational Space",
    program: "1-on-1 Coaching",
  },
];

// ── Stats ───────────────────────────────────────────────────
export const STATS: Stat[] = [
  { value: "458+", label: "Community Members", numericValue: 458, suffix: "+" },
  { value: "3", label: "Global Accreditations", numericValue: 3 },
  { value: "12+", label: "Countries Reached", numericValue: 12, suffix: "+" },
  { value: "50+", label: "Weekly Webinars Hosted", numericValue: 50, suffix: "+" },
];

// ── Blog Posts ──────────────────────────────────────────────
export const BLOG_POSTS: BlogPost[] = [
  {
    id: "b1",
    slug: "how-to-widen-your-emotional-space",
    title: "How to Widen Your Emotional Space",
    excerpt:
      "Simple practices to notice what is happening beneath your reactions — and build the self-awareness to respond instead of repeat.",
    category: "Emotional Space",
    date: "2025-11-20",
    readTime: "5 min read",
    featured: true,
  },
  {
    id: "b2",
    slug: "setting-a-boundary-that-actually-holds",
    title: "Setting a Boundary That Actually Holds",
    excerpt:
      "A practical guide to staying clear while staying connected. Boundaries aren't walls — they're doorways with a frame.",
    category: "Relational Space",
    date: "2025-11-05",
    readTime: "4 min read",
  },
  {
    id: "b3",
    slug: "money-mindset-the-beliefs-you-didnt-choose",
    title: "Money Mindset: The Beliefs You Didn't Choose",
    excerpt:
      "Most of your financial decisions are running on autopilot scripts from childhood. Here's how to find them and rewrite them.",
    category: "Financial Space",
    date: "2025-10-22",
    readTime: "6 min read",
  },
  {
    id: "b4",
    slug: "what-is-nlp-and-how-does-it-work",
    title: "What Is NLP and How Does It Actually Work?",
    excerpt:
      "Neuro-Linguistic Programming isn't mind control or magic — it's a practical toolkit for understanding how your brain codes experience.",
    category: "NLP",
    date: "2025-10-10",
    readTime: "7 min read",
    featured: true,
  },
  {
    id: "b5",
    slug: "the-science-behind-clinical-hypnosis",
    title: "The Science Behind Clinical Hypnosis",
    excerpt:
      "Far from stage tricks, clinical hypnosis is a research-backed therapeutic tool. Here's what actually happens in your brain during trance.",
    category: "Hypnosis",
    date: "2025-09-28",
    readTime: "6 min read",
  },
  {
    id: "b6",
    slug: "why-growth-rarely-stays-in-one-room",
    title: "Why Growth Rarely Stays in One Room",
    excerpt:
      "When you work on your emotional patterns, your relationships shift. When your relationships shift, your finances follow. Growth is interconnected.",
    category: "Growth Mindset",
    date: "2025-09-15",
    readTime: "5 min read",
  },
];

// ── FAQs ────────────────────────────────────────────────────
export const FAQS: FAQ[] = [
  {
    question: "What is NLP and how can it help me?",
    answer:
      "Neuro-Linguistic Programming (NLP) is a practical methodology for understanding how the brain processes language and experience. It helps you identify and change unconscious patterns that drive your behaviour — from anxiety and limiting beliefs to communication blocks and relationship cycles.",
  },
  {
    question: "What happens in a therapy session?",
    answer:
      "Each session begins with understanding your current challenge. Using a combination of NLP techniques and clinical hypnosis, we work directly with the patterns driving the issue — at the subconscious level. Sessions typically last 60–90 minutes and are conducted online or in-person in Lahore.",
  },
  {
    question: "Is clinical hypnosis safe?",
    answer:
      "Absolutely. Clinical hypnosis is a well-researched therapeutic tool recognized by medical and psychological associations worldwide. You remain fully aware and in control throughout the session. It's simply a focused state of relaxation that allows deeper access to your thought patterns.",
  },
  {
    question: "Do I need to be in Lahore for sessions?",
    answer:
      "No. Most of our therapy sessions, coaching, and training programs are conducted online via Zoom. We've worked with clients across 12+ countries. In-person sessions are available in Lahore by appointment.",
  },
  {
    question: "How many sessions will I need?",
    answer:
      "This varies by individual and concern. Many clients experience significant shifts within 3–4 sessions. Your first session will include an assessment, and we'll recommend a personalized path forward.",
  },
  {
    question: "Are the certifications internationally recognized?",
    answer:
      "Yes. Our NLP Practitioner certification is accredited by ABNLP (American Board of Neuro-Linguistic Programming) and our Hypnosis certification by ABH (American Board of Hypnotherapy). These are globally recognized credentials.",
  },
  {
    question: "What's the difference between coaching and therapy?",
    answer:
      "Therapy focuses on healing — processing past experiences, resolving trauma, and addressing clinical concerns. Coaching is forward-focused — building skills, expanding capacity, and achieving specific goals across emotional, relational, or financial spaces. We offer both.",
  },
  {
    question: "How do I book a session?",
    answer:
      "You can book directly through our website, or reach out via WhatsApp at +92 309 4183966. We'll start with a brief discovery conversation to understand your needs and match you with the right service.",
  },
];

// ── Timeline ────────────────────────────────────────────────
export const TIMELINE: TimelineEvent[] = [
  {
    year: "2023",
    title: "Growth Space Co Founded",
    description:
      "Areeha Rafique launched Growth Space Co with a vision to make internationally accredited NLP and hypnosis training accessible from Pakistan.",
  },
  {
    year: "2024",
    title: "First NLP Practitioner Cohort",
    description:
      "Graduated the first batch of ABNLP-certified NLP Practitioners. Began weekly webinars and expanded into therapy services.",
  },
  {
    year: "2025",
    title: "458+ Community & Global Reach",
    description:
      "Grew the community to 458+ members across 12+ countries. Launched Clinical Hypnosis certification and corporate training programs.",
  },
];

// ── Upcoming Events ─────────────────────────────────────────
export const UPCOMING_EVENTS: UpcomingEvent[] = [
  {
    title: "Live Masterclass: Human Language Styles",
    description:
      "Learn how to identify and adapt to different language patterns — and elevate your communication, leadership, and influence skills.",
    date: "Every Saturday",
    time: "8:00 PM PKT",
    type: "webinar",
    registrationLink: "https://wa.me/923094183966?text=I'd%20like%20to%20register%20for%20the%20next%20masterclass",
  },
];

// ── Three Spaces (used across homepage and services) ────────
export const THREE_SPACES = [
  {
    label: "Emotional Space",
    mark: "01",
    description:
      "Understand the patterns running underneath your reactions, and build the self-awareness to respond instead of repeat.",
    thread: "Awareness, regulation, self-trust",
    longDescription:
      "Your emotional space is the foundation. It's where your triggers live, your default reactions are stored, and your sense of self either expands or contracts. Working in this space means learning to notice what's happening beneath the surface — and building the capacity to choose your response.",
  },
  {
    label: "Relational Space",
    mark: "02",
    description:
      "Communicate what you actually mean, set boundaries that hold, and rebuild connection where it's gone quiet.",
    thread: "Communication, boundaries, repair",
    longDescription:
      "Your relational space determines how you connect, communicate, and set limits. It's where you learn to say what you mean without losing the relationship — and where you rebuild trust after it's been damaged. Growth here changes every interaction you have.",
  },
  {
    label: "Financial Space",
    mark: "03",
    description:
      "Replace money anxiety with a plan you trust, and unlearn the beliefs that keep your income capped.",
    thread: "Mindset, habits, decision-making",
    longDescription:
      "Your financial space isn't just about money — it's about the subconscious beliefs driving every financial decision you make. Most of these beliefs were inherited, not chosen. Working here means rewriting the scripts that keep your income, savings, and opportunities capped.",
  },
];

// ── Approach Steps ──────────────────────────────────────────
export const APPROACH_STEPS = [
  {
    number: "01",
    title: "Awareness",
    description:
      "Name the pattern that's actually running the show — not the one you assumed.",
  },
  {
    number: "02",
    title: "Reframe",
    description:
      "Use NLP to change what the pattern means to you, at the root, not the surface.",
  },
  {
    number: "03",
    title: "Practice",
    description:
      "Rehearse the new response in session, guided, until it feels natural.",
  },
  {
    number: "04",
    title: "Integration",
    description:
      "Carry it into daily life with a coach checking your footing along the way.",
  },
];
