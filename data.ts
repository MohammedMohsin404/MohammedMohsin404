import { AiFillLinkedin, AiOutlineGithub } from "react-icons/ai"
import { FaEye, FaRegListAlt, FaRegUser } from "react-icons/fa"
import { FiSend } from "react-icons/fi"
import { MdComputer } from "react-icons/md"
import {
  SiCloudflare,
  SiGoogleanalytics,
  SiShopify,
  SiWordpress,
} from "react-icons/si"
import About from "./components/aboutPage/About"
import Contact from "./components/contactPage/Contact"
import GuestBook from "./components/guestbookPage/GuestBook"
import Resume from "./components/resumePage/Resume"
import Works from "./components/worksPage/Works"
import {
  CertificationData,
  ClientData,
  ExperienceData,
  MenuData,
  PersonalInfo,
  ServiceData,
  SingleWorkData,
  SkillData,
  SocialMedia,
  StatisticsData,
  TestimonialData,
  WorksConnectionData,
} from "./types"

export const personalInfo: PersonalInfo = {
  fullName: "Mohammed Mohsin",
  headline:
    "Digital Operations & Web Executive | Founder, Mohsin Momentum",
  roles: [
    "Digital Operations & Web Executive",
    "Founder, Mohsin Momentum",
    "Website + SEO + Digital Operations",
    "Local SEO & AI Search Visibility",
  ],
  email: "mohammedmohsin0725@gmail.com",
  phone: "+880 1540-118127",
  address: "Narayanganj / Dhaka, Bangladesh · Remote worldwide",
  residence: "Bangladesh",
  availability: "Dhaka on-site · Remote worldwide",
  githubUrl: "https://github.com/MohammedMohsin404",
  linkedInUrl: "https://www.linkedin.com/in/mohammed-mohsin404/",
  portfolioUrl: "https://mohammed-mohsin.vercel.app",
  cvUrl: "/files/Mohammed_Mafiz_Mohsin.pdf",
  avatarUrl: "https://avatars.githubusercontent.com/u/212501288?v=4",
  summary:
    "Mohammed Mohsin is an all-in-one digital professional based in Narayanganj/Dhaka, Bangladesh, combining website management, SEO and digital operations. He works as Digital Operations & Web Executive at Shahida Obayed Group, maintaining sog-bd.com, deshihaat.com and narayanganjvoice.com, and is the founder of Mohsin Momentum, a website design and local SEO service for local service businesses. His work covers fast, mobile-first websites, Google Business Profile and Maps visibility, technical SEO, AEO/GEO, content and enquiry paths such as tap-to-call and WhatsApp.",
}

export const menus: MenuData[] = [
  {
    id: 1,
    label: "about",
    Icon: FaRegUser,
    Component: About,
  },
  {
    id: 2,
    label: "resume",
    Icon: FaRegListAlt,
    Component: Resume,
  },
  {
    id: 3,
    label: "works",
    Icon: FaEye,
    Component: Works,
  },
  {
    id: 6,
    label: "contact",
    Icon: FiSend,
    Component: Contact,
  },
  {
    id: 7,
    label: "guest book",
    Icon: MdComputer,
    Component: GuestBook,
  },
]

export const socialMedia: SocialMedia[] = [
  {
    id: 1,
    Icon: AiOutlineGithub,
    label: "Github",
    logoColor: "#171515",
    mediaUrl: personalInfo.githubUrl,
    info: "View my projects on GitHub",
  },
  {
    id: 2,
    Icon: AiFillLinkedin,
    label: "Linkedin",
    logoColor: "#0072b1",
    mediaUrl: personalInfo.linkedInUrl,
    info: "Connect with me on Linkedin",
  },
]

export const services: ServiceData[] = [
  {
    id: 1,
    title: "Website Design & Development",
    Icon: SiWordpress,
    description:
      "Fast, mobile-first websites for local service businesses, designed around trust, clear services, tap-to-call, WhatsApp contact and simple booking paths that turn visitors into enquiries.",
  },
  {
    id: 2,
    title: "Local SEO",
    Icon: SiGoogleanalytics,
    description:
      "Google Business Profile, Google Maps and local service-page optimization that helps nearby customers find your business, understand your offer and contact you with confidence.",
  },
  {
    id: 3,
    title: "Technical SEO & Performance",
    Icon: SiCloudflare,
    description:
      "Technical SEO, schema markup, indexing, sitemaps, Core Web Vitals, performance fixes and AEO/GEO content that help search engines and AI tools crawl, understand and surface your website.",
  },
  {
    id: 4,
    title: "Digital Operations & Content",
    Icon: SiShopify,
    description:
      "Day-to-day website and digital operations: content updates, Google Business Profile and Search Console care, social page publishing, enquiry-path checks and user support across web systems.",
  },
]

export const clients: ClientData[] = [
  {
    id: 1,
    linkLocation: "https://www.linkedin.com/company/mohsinmomentum",
    imgLocation: "/images/lin.png",
  },
  {
    id: 2,
    linkLocation: "https://mohsin-momentum.vercel.app",
    imgLocation: "/images/freelancer.png",
  },
  {
    id: 3,
    linkLocation: personalInfo.portfolioUrl,
    imgLocation: "/images/upwork.png",
  },
  {
    id: 4,
    linkLocation: personalInfo.githubUrl,
    imgLocation: "/images/envato.png",
  },
]

export const quoteData: TestimonialData = {
  id: "quote",
  quote:
    "Fast websites. More local customers. A clear website, strong local SEO and AI-search visibility help local service businesses get found, trusted and contacted.",
  userName: personalInfo.fullName,
  userProfession: "Founder, Mohsin Momentum",
  userImage: { url: personalInfo.avatarUrl },
}

export const resumeData: ExperienceData[] = [
  {
    id: "exp-mohsin-momentum",
    badge: "Dec 2026 - Present",
    desc:
      "Founder of Mohsin Momentum, helping local service businesses get more calls and bookings with fast websites, local SEO, technical SEO, AEO and GEO. For Holy Dwelling Limited, delivered an audit and 90-day plan, then implemented a live WhatsApp and site-visit enquiry path, SEO/AEO/GEO improvements, three keyword hub pages, Search Console and Google Business Profile cleanup, and Facebook job-circular publishing.",
    experience: true,
    subTitle: "Founder, Mohsin Momentum",
    title: "Mohsin Momentum",
    logo: { url: "/images/lin.png" },
  },
  {
    id: "exp-sog",
    badge: "March 2025 - Present",
    desc:
      "Digital Operations & Web Executive at Shahida Obayed Group, maintaining and improving sog-bd.com, deshihaat.com and narayanganjvoice.com — website content and functionality, SEO/AEO/GEO, Google Business Profile and Search Console, Facebook publishing and digital user support. Also support Holy Dwelling Limited digital work across its website enquiry path, Google profiles and Facebook Page, with GitHub and Jira collaboration.",
    experience: true,
    subTitle: "Digital Operations & Web Executive",
    title: "Shahida Obayed Group (SOG)",
    logo: { url: "/images/freelancer.png" },
  },
  {
    id: "edu-bsc",
    badge: "2022 - 2026",
    desc: "Bachelor of Science in Computer Science and Engineering.",
    experience: false,
    subTitle: "BSc in CSE",
    title: "Northern University Bangladesh",
    logo: { url: "/images/freelancer.png" },
  },
  {
    id: "edu-diploma",
    badge: "2017 - 2021",
    desc: "Diploma in Engineering in Computer Technology.",
    experience: false,
    subTitle: "Diploma in Engineering",
    title: "Munshiganj Polytechnic Institute",
    logo: { url: "/images/envato.png" },
  },
]

export const skillsData: SkillData[] = [
  {
    id: "skills-agency",
    knowledge: [
      "Website Design & Development",
      "Local SEO & Google Business Profile",
      "Technical SEO & Schema Markup",
      "AEO, GEO & AI Search Visibility",
      "Google Search Console & GA4",
      "Next.js, React.js & TypeScript",
      "WordPress & WooCommerce",
      "Core Web Vitals & Performance",
      "Digital Operations & Content Management",
      "Git, GitHub & Vercel Deployment",
    ],
    backEnd: [
      { id: "be-local-seo", field: "Local SEO" },
      { id: "be-technical-seo", field: "Technical SEO" },
      { id: "be-schema", field: "Schema Markup" },
      { id: "be-aeo-geo", field: "AEO & GEO" },
      { id: "be-search-console", field: "Search Console" },
      { id: "be-analytics", field: "GA4 Analytics" },
      { id: "be-digital-ops", field: "Digital Operations" },
    ],
    frontEnd: [
      { id: "fe-nextjs", field: "Next.js" },
      { id: "fe-react", field: "React.js" },
      { id: "fe-typescript", field: "TypeScript" },
      { id: "fe-wordpress", field: "WordPress" },
      { id: "fe-responsive", field: "Responsive Web Design" },
      { id: "fe-whatsapp", field: "WhatsApp Enquiry Paths" },
    ],
    languages: [
      { id: "pro-bangla", field: "Bangla (Native)" },
      { id: "pro-english", field: "English (Professional)" },
      { id: "pro-hindi", field: "Hindi/Urdu (Conversational)" },
      { id: "pro-arabic", field: "Arabic (Basic)" },
      { id: "pro-thai", field: "Thai (Basic)" },
    ],
  },
]

export const certificationsData: CertificationData[] = [
  {
    id: "cert-jira",
    title: "Jira Fundamentals",
    issuer: "Atlassian",
  },
  {
    id: "cert-web-development",
    title: "Complete Web Development Course",
    issuer: "Programming Hero",
  },
  {
    id: "cert-graphic-design",
    title: "Graphic Design Course",
    issuer: "NYDASA",
  },
]

export const fallbackWorkTabs = [
  { tab: "All" },
  { tab: "Websites" },
  { tab: "SEO" },
  { tab: "AEO/GEO" },
  { tab: "Audits" },
  { tab: "Development" },
]

export const fallbackSingleWorks: SingleWorkData[] = [
  {
    id: "work-mohsin-momentum",
    title: "Mohsin Momentum Website",
    description:
      "Agency website for Mohsin Momentum, built around fast websites, local SEO, WhatsApp-first contact and a free website audit offer for local service businesses.",
    workUrl: "https://mohsin-momentum.vercel.app",
    githubUrl: "",
    clientName: "Mohsin Momentum",
    ownerName: personalInfo.fullName,
    techStack: ["Website Design", "Local SEO", "Technical SEO", "AEO", "GEO", "WhatsApp"],
    userActions: [
      "Built a WhatsApp-first enquiry path for local service businesses",
      "Added service pages for website design, local SEO and free audits",
      "Implemented canonical metadata, schema markup, sitemap and robots rules",
      "Added llms.txt and answer-focused content for AI search visibility",
      "Connected the agency identity across website, LinkedIn and Gmail",
      "Kept prices private, with quotes provided after the free audit",
    ],
    images: [
      {
        url: "/images/work-mohsin-momentum.svg",
      },
    ],
    date: new Date("2026-12-02"),
  },
  {
    id: "work-holy-dwelling-audit",
    title: "Holy Dwelling Limited — Website, SEO & Enquiry Path",
    description:
      "Real-estate proof project: audit and 90-day plan followed by live WhatsApp/site-visit enquiries, SEO/AEO/GEO implementation, three keyword hub pages, Search Console and Google Business Profile cleanup, and Facebook publishing support.",
    workUrl: "https://sog-bd.com/hdl/",
    githubUrl: "",
    clientName: "Holy Dwelling Limited",
    ownerName: personalInfo.fullName,
    techStack: ["Website Audit", "Local SEO", "Google Business Profile", "Facebook", "WhatsApp", "AEO/GEO"],
    userActions: [
      "Delivered an evidence-based audit and 90-day plan, then implemented live WhatsApp and site-visit enquiry paths across six project cards with standardised Chashara spelling and no published prices",
      "Implemented SEO/AEO/GEO metadata, structured data, FAQ content, internal linking, robots.txt, sitemap.xml, llms.txt, security and cache rules",
      "Published three live keyword hub pages for ready flats, ongoing projects and flats in Chashara, Narayanganj, and requested indexing in Search Console",
      "Verified Search Console with a successful sitemap and indexed HDL page; cleaned a duplicate Google Business Profile and secured manager access to two verified profiles, with corporate-profile video verification still pending",
      "Verified Facebook Page access and published four HDL job circulars; full Facebook rebuild remains in progress",
    ],
    images: [
      {
        url: "/images/work-holy-dwelling.svg",
      },
    ],
    date: new Date("2026-12-03"),
  },
  {
    id: "work-startedge",
    title: "Startedge — Agency Website from Figma, with SEO Foundations",
    description:
      "Client project: digital agency website built from the client's Figma design with Next.js, TypeScript and Tailwind CSS, with SEO/AEO/GEO foundations, dedicated service, pricing and blog pages, sitemap and llms.txt.",
    workUrl: "https://startedge-agency.vercel.app",
    githubUrl: "",
    clientName: "Startedge (client project)",
    ownerName: personalInfo.fullName,
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Technical SEO", "AEO/GEO", "Figma to Code"],
    userActions: [
      "Built the agency website from the client's Figma design, page by page",
      "Added dedicated service, pricing and blog pages beyond the original design",
      "Implemented SEO/AEO/GEO foundations: metadata, structured data, sitemap.xml and llms.txt",
      "Deployed and verified the live site on Vercel",
    ],
    images: [
      {
        url: "/images/work-startedge.svg",
      },
    ],
    date: new Date("2026-12-12"),
  },
  {
    id: "work-doctor-tracker",
    title: "Care Guide BD — Doctor Tracker (Take-home Project)",
    description:
      "Take-home project built for Care Guide BD: a doctor and patient tracking web app with an admin dashboard, statistics and charts, doctor search and filters, and patient management.",
    workUrl: "https://doctor-tracker-frontend-virid.vercel.app",
    githubUrl: "https://github.com/MohammedMohsin404/doctor-tracker-frontend",
    clientName: "Care Guide BD (take-home project)",
    ownerName: personalInfo.fullName,
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Express", "MongoDB", "JWT Auth"],
    userActions: [
      "Built the frontend with Next.js and Tailwind CSS and the backend API with Express and MongoDB",
      "Added protected admin access with JWT authentication and user approval",
      "Built dashboard statistics and charts, doctor list/detail with search, filters and server pagination",
      "Added patient create, edit and delete flows with seeded demo data",
      "Deployed the frontend and backend on Vercel and verified the live app",
    ],
    images: [
      {
        url: "/images/work-doctor-tracker.svg",
      },
    ],
    date: new Date("2026-12-16"),
  },
  {
    id: "work-20-takar-billboard",
    title: "20 Takar Billboard — Live Billboard & Occasion Cards",
    description:
      "Fun side project: a live online billboard anyone can take over, plus birthday, sorry and proposal occasion cards with shareable images, built Narayanganj-first with Bangla and English support.",
    workUrl: "https://20-takar-billboard.vercel.app",
    githubUrl: "",
    clientName: "Personal side project",
    ownerName: personalInfo.fullName,
    techStack: ["Next.js", "TypeScript", "Vercel", "SEO", "Bangla UI", "Payments Flow"],
    userActions: [
      "Built the live billboard stage with takeover, dethrone challenge, reign timer and ticker",
      "Added occasion-card templates with a sponsor slot on every downloaded or shared image",
      "Implemented manual bKash payment with transaction-ID approval and duplicate checks",
      "Added admin edit, hide and delete controls that update the public site immediately",
      "Set up SEO basics: sitemap, robots, llms.txt, FAQ structured data and Search Console",
    ],
    images: [
      {
        url: "/images/work-20-takar-billboard.svg",
      },
    ],
    date: new Date("2026-12-21"),
  },
  {
    id: "work-freelancers-dashboard",
    title: "Freelancers Dashboard",
    description:
      "Responsive dashboard application for freelancers to manage projects and workflows efficiently, built with Next.js, TypeScript and Tailwind CSS.",
    workUrl: "",
    githubUrl: "https://github.com/MohammedMohsin404/Freelancers-Dashboard",
    clientName: "Personal Project",
    ownerName: personalInfo.fullName,
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Dashboard UI", "Responsive Design"],
    userActions: [
      "Built a responsive dashboard interface for freelancer workflows",
      "Organized project information into clear, scannable sections",
      "Used TypeScript for safer component and data handling",
      "Applied Tailwind CSS for consistent spacing and layout",
      "Published the project source code on GitHub",
    ],
    images: [
      {
        url: "/images/work-freelancers-dashboard.svg",
      },
    ],
    date: new Date("2025-01-01"),
  },
  {
    id: "work-ai-resume-analyzer",
    title: "AI Resume Analyzer",
    description:
      "AI-based web application that analyzes resumes and provides smart improvement suggestions, built with React.js, TypeScript and Tailwind CSS.",
    workUrl: "",
    githubUrl: "https://github.com/MohammedMohsin404/AI-Resume-Analyzer",
    clientName: "Personal Project",
    ownerName: personalInfo.fullName,
    techStack: ["React.js", "TypeScript", "Tailwind CSS", "AI", "Resume Analysis"],
    userActions: [
      "Built an AI-assisted resume analysis experience",
      "Presented improvement suggestions in a clear user flow",
      "Used React components for reusable interface sections",
      "Applied TypeScript and Tailwind CSS for maintainable UI",
      "Published the project source code on GitHub",
    ],
    images: [
      {
        url: "/images/work-ai-resume-analyzer.svg",
      },
    ],
    date: new Date("2025-01-01"),
  },
]

export const fallbackWorksConnection: WorksConnectionData = {
  edges: [
    {
      node: {
        id: "work-mohsin-momentum",
        title: "Mohsin Momentum Website",
        images: fallbackSingleWorks[0].images,
        workTabs: [
          { tab: "All" },
          { tab: "Websites" },
          { tab: "SEO" },
          { tab: "AEO/GEO" },
        ],
      },
    },
    {
      node: {
        id: "work-holy-dwelling-audit",
        title: "Holy Dwelling Limited — Website, SEO & Enquiry Path",
        images: fallbackSingleWorks[1].images,
        workTabs: [
          { tab: "All" },
          { tab: "SEO" },
          { tab: "AEO/GEO" },
          { tab: "Audits" },
        ],
      },
    },
    {
      node: {
        id: "work-startedge",
        title: "Startedge — Agency Website from Figma, with SEO Foundations",
        images: fallbackSingleWorks[2].images,
        workTabs: [
          { tab: "All" },
          { tab: "Websites" },
          { tab: "SEO" },
          { tab: "AEO/GEO" },
          { tab: "Development" },
        ],
      },
    },
    {
      node: {
        id: "work-doctor-tracker",
        title: "Care Guide BD — Doctor Tracker (Take-home Project)",
        images: fallbackSingleWorks[3].images,
        workTabs: [
          { tab: "All" },
          { tab: "Websites" },
          { tab: "Development" },
        ],
      },
    },
    {
      node: {
        id: "work-20-takar-billboard",
        title: "20 Takar Billboard — Live Billboard & Occasion Cards",
        images: fallbackSingleWorks[4].images,
        workTabs: [
          { tab: "All" },
          { tab: "Websites" },
          { tab: "SEO" },
          { tab: "Development" },
        ],
      },
    },
    {
      node: {
        id: "work-freelancers-dashboard",
        title: "Freelancers Dashboard",
        images: fallbackSingleWorks[5].images,
        workTabs: [
          { tab: "All" },
          { tab: "Websites" },
          { tab: "Development" },
        ],
      },
    },
    {
      node: {
        id: "work-ai-resume-analyzer",
        title: "AI Resume Analyzer",
        images: fallbackSingleWorks[6].images,
        workTabs: [
          { tab: "All" },
          { tab: "Websites" },
          { tab: "Development" },
          { tab: "AEO/GEO" },
        ],
      },
    },
  ],
  pageInfo: {
    hasNextPage: false,
    endCursor: "",
  },
}

export const statisticsData: StatisticsData[] = [
  {
    title: "founder",
    info: "Mohsin Momentum",
  },
  {
    title: "based in",
    info: "Bangladesh",
  },
  {
    title: "working",
    info: "Remote worldwide",
    externalLink: personalInfo.portfolioUrl,
  },
]
