export type ProjectSlug = 'findit' | 'peergear' | 'saathi' | 'shopwise-ai-agent';

export type MockupFrameType = 'desktop' | 'mobile';

export interface ProjectMockupScreen {
  id: string;
  title: string;
  caption: string;
  frame: MockupFrameType;
  screenKey:
    | 'findit-discovery'
    | 'findit-workflow'
    | 'peergear-catalog'
    | 'peergear-handoff'
    | 'saathi-home'
    | 'saathi-voice'
    | 'shopwise-chat'
    | 'shopwise-compare';
}

export interface ProjectCaseStudy {
  slug: ProjectSlug;
  index: string;
  name: string;
  category: string;
  shortDescription: string;
  platformLabel: string;
  statusNote: string;
  heroImage: string;
  heroImageAlt: string;
  heroFrame: MockupFrameType;
  technologyTags: string[];
  overview: string;
  problem: string;
  proposedSolution: string;
  features: string[];
  workflowSteps: {
    step: string;
    title: string;
    detail: string;
  }[];
  challenges: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  supportingMockups: ProjectMockupScreen[];
}

export const projects: ProjectCaseStudy[] = [
  {
    slug: 'findit',
    index: '01',
    name: 'FindIt',
    category: 'Smart Campus Lost & Found Management System',
    shortDescription:
      'A smart campus Lost & Found management platform designed to help students and campus members report lost belongings, discover found items and coordinate their recovery.',
    platformLabel: 'Web Platform',
    statusNote: 'Campus Workflow System · Illustrative UI Mockups',
    heroImage: '/src/assets/images/findit_dashboard_hero_1797408367932.jpg',
    heroImageAlt:
      'Illustrative dark-mode desktop dashboard mockup for FindIt campus lost and found management system',
    heroFrame: 'desktop',
    technologyTags: ['React', 'Node.js', 'MongoDB', 'Role-Based Workflows'],
    overview:
      'FindIt centralizes lost and found reporting across a university campus into one searchable system. Instead of relying on scattered messaging groups or physical notice boards, students and campus coordinators can log items with structured descriptions, filter discoveries by zone, and track recovery steps transparently.',
    problem:
      'On large university campuses, misplaced belongings like ID cards, calculators, keys, or backpacks are often posted across disconnected social chats or left at separate building desks, making matching slow and verification unreliable.',
    proposedSolution:
      'A unified campus management web platform supporting structured lost/found submissions, searchable item discovery, role-based review by campus coordinators, an escalation path for CCTV verification when high-value items remain unclaimed, and guided handoff coordination.',
    features: [
      'Lost and found reporting with item category, campus location, and visual details',
      'Item discovery feed with keyword search and status filtering',
      'Campus-based workflows separating student submissions from coordinator review',
      'Role-based management for campus desks and verification coordinators',
      'CCTV escalation workflow for unresolved or sensitive item reports',
      'Structured item recovery coordination from claim to confirmed return',
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Report Submission',
        detail:
          'Students or staff submit a lost or found entry with category, location zone, date, and identifying notes.',
      },
      {
        step: '02',
        title: 'Discovery & Matching',
        detail:
          'Active reports appear in a filterable campus board so owners can locate potential matches quickly.',
      },
      {
        step: '03',
        title: 'Verification & CCTV Escalation',
        detail:
          'Coordinators review claim ownership details and can route unresolved high-priority cases through a structured CCTV check request.',
      },
      {
        step: '04',
        title: 'Recovery Coordination',
        detail:
          'Once ownership is verified, both parties coordinate handoff at a designated campus desk and mark the record resolved.',
      },
    ],
    challenges: [
      'Designing verification steps that prevent false claims while keeping legitimate recovery simple for students.',
      'Structuring role-based permissions cleanly between regular campus users, desk staff, and escalation reviewers.',
      'Organizing item locations and categories consistently across multiple campus blocks.',
    ],
    githubUrl: 'https://github.com/Pranjul0912/findit',
    supportingMockups: [
      {
        id: 'findit-discovery',
        title: 'Lost & Found Discovery Board',
        caption:
          'Illustrative desktop interface showing search, campus zone filters, and active lost/found item cards.',
        frame: 'desktop',
        screenKey: 'findit-discovery',
      },
      {
        id: 'findit-workflow',
        title: 'Item Reporting & CCTV Escalation Workflow',
        caption:
          'Illustrative desktop view of structured item submission, role-based review status, and escalation checkpoints.',
        frame: 'desktop',
        screenKey: 'findit-workflow',
      },
    ],
  },
  {
    slug: 'peergear',
    index: '02',
    name: 'PeerGear',
    category: 'Student Equipment Rental Platform',
    shortDescription:
      'A student-focused equipment rental platform designed to make sharing and renting useful equipment within a campus community easier and more accessible.',
    platformLabel: 'Web Marketplace',
    statusNote: 'Campus Peer-to-Peer Concept · Illustrative UI Mockups',
    heroImage: '/src/assets/images/peergear_marketplace_hero_1797408368019.jpg',
    heroImageAlt:
      'Illustrative dark-mode web marketplace preview for PeerGear student equipment rental platform',
    heroFrame: 'desktop',
    technologyTags: ['React', 'Node.js', 'PostgreSQL', 'QR & OTP Flow'],
    overview:
      'PeerGear connects students who own specialized academic, creative, or technical equipment with peers who need short-term access for coursework, hackathons, or club events—wrapped in a structured verification and handoff workflow.',
    problem:
      'Students frequently need cameras, microphones, drawing tablets, or electronics kits for short projects, yet buying everything outright is expensive and informal peer lending lacks clear accountability around pickup, condition, and return.',
    proposedSolution:
      'A campus-focused rental platform featuring verified student profiles, transparent equipment listings with availability windows, and a dual QR and OTP confirmation flow for accountable pickup and return.',
    features: [
      'Equipment listings organized by academic, media, and hardware categories',
      'Student rental workflows with clear booking request and approval states',
      'QR and OTP-based pickup and return verification between lender and borrower',
      'Campus user verification before enabling borrowing or listing actions',
      'Rental management tracking active loans, return dates, and item status',
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Student Verification & Listing',
        detail:
          'Verified campus members list idle equipment with condition notes, specs, and available dates.',
      },
      {
        step: '02',
        title: 'Rental Request & Approval',
        detail:
          'Borrowers browse available gear, select rental dates, and send a structured request to the owner.',
      },
      {
        step: '03',
        title: 'QR & OTP Pickup Handoff',
        detail:
          'At meetup, scanning the session QR and confirming a one-time OTP records the exact pickup timestamp.',
      },
      {
        step: '04',
        title: 'Confirmed Return',
        detail:
          'A matching return confirmation closes the rental cycle and resets equipment availability.',
      },
    ],
    challenges: [
      'Designing a lightweight handoff protocol (QR + OTP) that creates mutual trust without requiring complex hardware.',
      'Preventing overlapping rental bookings through clear availability state transitions.',
    ],
    githubUrl: 'https://github.com/Pranjul0912/peargear',
    supportingMockups: [
      {
        id: 'peergear-catalog',
        title: 'Equipment Catalog & Availability',
        caption:
          'Illustrative marketplace view displaying sample student gear cards, availability states, and rental details.',
        frame: 'desktop',
        screenKey: 'peergear-catalog',
      },
      {
        id: 'peergear-handoff',
        title: 'QR & OTP Pickup Verification Flow',
        caption:
          'Illustrative rental management panel showing student verification and QR/OTP handoff confirmation.',
        frame: 'desktop',
        screenKey: 'peergear-handoff',
      },
    ],
  },
  {
    slug: 'saathi',
    index: '03',
    name: 'Saathi',
    category: 'Inclusive Digital Assistance Application',
    shortDescription:
      'An inclusive digital assistance application designed to help people navigate everyday digital tasks through simple guidance, accessible interfaces and conversational interactions.',
    platformLabel: 'Android Application',
    statusNote: 'Inclusive Mobile Product · Illustrative Android Mockups',
    heroImage: '/src/assets/images/saathi_android_hero_1797408368404.jpg',
    heroImageAlt:
      'Illustrative Android smartphone mockup displaying Saathi inclusive digital assistance interface',
    heroFrame: 'mobile',
    technologyTags: ['Kotlin', 'Jetpack Compose', 'Android Studio', 'SQLite'],
    overview:
      'Saathi is an Android-first digital companion designed for users who find conventional mobile apps overwhelming. By organizing actions into clear modes—DO, TEACH, and GET HELP—and supporting voice-assisted, multilingual step-by-step guidance, Saathi lowers barriers to everyday digital independence.',
    problem:
      'Millions of people—including older adults and first-time smartphone users—struggle with dense menus, unfamiliar English-only jargon, and small touch targets when trying to complete routine digital tasks.',
    proposedSolution:
      'An accessible Android interface built with oversized touch controls, high-contrast typography, multilingual language selection, voice-assisted interaction prompts, and guided cards that either walk users through a task or explain how it works.',
    features: [
      'Home screen built around three clear modes: DO, TEACH, and GET HELP',
      'Voice-assisted interactions for users who prefer speaking over typing',
      'Multilingual support allowing users to switch languages comfortably',
      'Guided everyday digital task cards with calm, step-by-step instructions',
      'Accessible user interface featuring large touch targets and clear visual hierarchy',
      'Step-by-step learning assistance that builds user confidence over time',
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Choose Mode (DO / TEACH / GET HELP)',
        detail:
          'The home screen presents three large, unmistakable options instead of cluttered nested menus.',
      },
      {
        step: '02',
        title: 'Select Language or Speak',
        detail:
          'Users can choose a preferred language or tap the microphone control to state what they want to accomplish.',
      },
      {
        step: '03',
        title: 'Follow Guided Cards',
        detail:
          'Tasks unfold one clear step per card with plain-language explanations and optional audio read-aloud.',
      },
    ],
    challenges: [
      'Balancing rich guidance capabilities with an ultra-clean interface that never feels intimidating on small mobile screens.',
      'Designing consistent high-contrast states and generous touch spacing in Jetpack Compose.',
    ],
    githubUrl: 'https://github.com/Pranjul0912/sathii_app',
    supportingMockups: [
      {
        id: 'saathi-home',
        title: 'Accessible Home & Mode Selection',
        caption:
          'Illustrative Android screen showing large DO / TEACH / GET HELP controls and language selection.',
        frame: 'mobile',
        screenKey: 'saathi-home',
      },
      {
        id: 'saathi-voice',
        title: 'Voice-Assisted Step-by-Step Guidance',
        caption:
          'Illustrative Android screen depicting conversational assistance and guided step-by-step cards.',
        frame: 'mobile',
        screenKey: 'saathi-voice',
      },
    ],
  },
  {
    slug: 'shopwise-ai-agent',
    index: '04',
    name: 'ShopWise AI Agent',
    category: 'AI-Powered Shopping Assistant',
    shortDescription:
      'An AI agent project focused on exploring intelligent shopping assistance and making product discovery and shopping-related decisions easier.',
    platformLabel: 'AI Web Concept',
    statusNote: 'Planned & Exploratory Build · Illustrative UI Mockups',
    heroImage: '/src/assets/images/shopwise_agent_hero_1797408369766.jpg',
    heroImageAlt:
      'Illustrative dark-mode desktop interface for ShopWise AI Agent conversational product discovery and comparison',
    heroFrame: 'desktop',
    technologyTags: ['React', 'Node.js', 'AI Workflows', 'Conversational UI'],
    overview:
      'ShopWise AI Agent explores how conversational AI workflows can simplify overwhelming product research. Rather than forcing shoppers to juggle dozens of open tabs and spec sheets, the concept focuses on clarifying user priorities and organizing side-by-side comparisons cleanly.',
    problem:
      'Online product discovery often involves sifting through repetitive specification lists, marketing claims, and scattered reviews, making it difficult to narrow down options that actually fit a buyer’s specific use case.',
    proposedSolution:
      'A planned conversational shopping assistant interface that translates natural-language needs into structured criteria, surfaces relevant product options, and arranges key trade-offs in a calm comparison layout.',
    features: [
      'Planned: AI-powered shopping assistance tailored to natural-language queries',
      'Planned: Structured product discovery grouped by practical use-case criteria',
      'Planned: Conversational interaction for refining requirements step by step',
      'Illustrative: Side-by-side product comparison layout highlighting core attributes',
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Natural-Language Query',
        detail:
          'The user describes what they are looking for and which practical constraints matter most.',
      },
      {
        step: '02',
        title: 'Requirement Clarification',
        detail:
          'The assistant asks focused follow-up questions to narrow down form factor, use case, and trade-offs.',
      },
      {
        step: '03',
        title: 'Structured Comparison',
        detail:
          'Candidate items are presented in an easy-to-scan comparison layout so the user makes the final decision confidently.',
      },
    ],
    challenges: [
      'Keeping conversational responses structured enough to drive clean UI comparison cards without clutter.',
      'Designing transparent decision support that avoids overwhelming users with unverified claims.',
    ],
    githubUrl: 'https://github.com/Pranjul0912/shopwise_agent',
    supportingMockups: [
      {
        id: 'shopwise-chat',
        title: 'Conversational Query & Product Discovery',
        caption:
          'Illustrative desktop interface showing a sample shopping query, follow-up clarification, and candidate cards.',
        frame: 'desktop',
        screenKey: 'shopwise-chat',
      },
      {
        id: 'shopwise-compare',
        title: 'Structured Product Comparison Layout',
        caption:
          'Illustrative side-by-side decision support view comparing attributes using sample demo data only.',
        frame: 'desktop',
        screenKey: 'shopwise-compare',
      },
    ],
  },
];
