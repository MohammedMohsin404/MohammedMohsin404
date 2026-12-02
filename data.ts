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
    "Founder, Mohsin Momentum | Web Developer & SEO Specialist",
  roles: [
    "Founder, Mohsin Momentum",
    "Web Developer & SEO Specialist",
    "Website Design & Local SEO",
    "Technical SEO & AI Search Visibility",
  ],
  email: "mohsinmomentum@gmail.com",
  phone: "+880 1540-118127",
  address: "Bangladesh · Remote worldwide",
  residence: "Bangladesh",
  availability: "Remote · Worldwide",
  githubUrl: "https://github.com/MohammedMohsin404",
  linkedInUrl: "https://www.linkedin.com/in/mohammed-mohsin404/",
  portfolioUrl: "https://mohammed-mohsin.vercel.app",
  cvUrl: "/files/Mohammed_Mafiz_Mohsin.pdf",
  avatarUrl: "https://avatars.githubusercontent.com/u/212501288?v=4",
  summary:
    "Mohammed Mohsin is the founder of Mohsin Momentum, a website design and local SEO service for local service businesses. Based in Bangladesh and working remotely worldwide, he builds fast, mobile-first websites and helps businesses become easier to find on Google, Google Maps and AI search. His work combines web development, technical SEO, local SEO, performance optimization and clear WhatsApp contact paths that turn searches into calls and bookings.",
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
      "Fast, mobile-first websites for local service businesses, built around trust, tap-to-call, WhatsApp contact and clear booking paths.",
  },
  {
    id: 2,
    title: "Local SEO",
    Icon: SiGoogleanalytics,
    description:
      "Google Business Profile, Google Maps and near-me search visibility that helps nearby customers find and contact local businesses.",
  },
  {
    id: 3,
    title: "Technical SEO & Performance",
    Icon: SiCloudflare,
    description:
      "Metadata, schema markup, sitemaps, indexing, Core Web Vitals, image optimization and technical fixes that support search visibility.",
  },
  {
    id: 4,
    title: "AEO & GEO / AI Search",
    Icon: SiShopify,
    description:
      "Clear entity facts, structured data, answer-focused content and consistent profiles that help AI assistants understand and cite a business.",
  },
]

export const clients: ClientData[] = [
  {
    id: 1,
    linkLocation: personalInfo.linkedInUrl,
    imgLocation: "/images/lin.png",
  },
  {
    id: 2,
    linkLocation: personalInfo.githubUrl,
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
    "Exceptional digital platforms combine robust infrastructure, lightning-fast performance, high search visibility, and seamless user experiences to drive measurable business growth.",
  userName: personalInfo.fullName,
  userProfession: "Founder, Mohsin Momentum",
  userImage: { url: personalInfo.avatarUrl },
}

export const resumeData: ExperienceData[] = [
  {
    id: "exp-mohsin-momentum",
    badge: "Dec 2026 - Present",
    desc:
      "Founded Mohsin Momentum to help local service businesses get more calls and bookings with fast websites, local SEO, technical SEO and AI-search visibility. Every project starts with a free website audit and a clear, private fixed quote.",
    experience: true,
    subTitle: "Founder",
    title: "Mohsin Momentum",
    logo: { url: "/images/lin.png" },
  },
  {
    id: "exp-sog",
    badge: "March 2025 - Present",
    desc:
      "Develop and maintain responsive web applications and corporate websites, support APIs and databases, improve application performance, and collaborate with technical and marketing teams using GitHub and Jira.",
    experience: true,
    subTitle: "Software & Technical Executive",
    title: "Shahida Obayed Group (SOG)",
    logo: { url: "/images/freelancer.png" },
  },
  {
    id: "edu-bsc",
    badge: "Graduated 2025",
    desc: "Bachelor of Science in Computer Science and Engineering.",
    experience: false,
    subTitle: "BSc in CSE",
    title: "Northern University Bangladesh",
    logo: { url: "/images/freelancer.png" },
  },
  {
    id: "edu-diploma",
    badge: "Graduated 2021",
    desc: "Diploma in Engineering, Computer Technology.",
    experience: false,
    subTitle: "Diploma in Engineering",
    title: "Munshiganj Polytechnic Institute",
    logo: { url: "/images/envato.png" },
  },
]

export const skillsData: SkillData[] = [
  {
    id: "skills-mohammed-mohsin",
    knowledge: [
      "Website Design & Development",
      "Local SEO & Google Business Profile",
      "Technical SEO & Schema Markup",
      "AEO, GEO & AI Search Visibility",
      "Google Search Console & GA4",
      "Next.js, React.js & TypeScript",
      "WordPress & WooCommerce",
      "Core Web Vitals & Performance",
      "Git, GitHub & Vercel Deployment",
    ],
    backEnd: [
      { id: "be-node", field: "Node.js & Express.js" },
      { id: "be-api", field: "REST API Integration" },
      { id: "be-db", field: "MongoDB & MySQL" },
      { id: "be-hosting", field: "Domain, Hosting & SSL" },
      { id: "be-seo", field: "Sitemaps, Robots & Indexing" },
      { id: "be-analytics", field: "Search Console & GA4" },
    ],
    frontEnd: [
      { id: "fe-next", field: "Next.js" },
      { id: "fe-react", field: "React.js" },
      { id: "fe-ts", field: "TypeScript & JavaScript" },
      { id: "fe-tailwind", field: "Tailwind CSS" },
      { id: "fe-wordpress", field: "WordPress" },
      { id: "fe-responsive", field: "Responsive Web Design" },
    ],
    languages: [
      { id: "pro-bangla", field: "Bangla (Native)" },
      { id: "pro-english", field: "English (Professional)" },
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
  { tab: "Next.js" },
  { tab: "React" },
]

export const fallbackSingleWorks: SingleWorkData[] = [
  {
    id: "work-mohsin-momentum",
    title: "Mohsin Momentum Website",
    description:
      "Official website for Mohsin Momentum, Mohammed Mohsin's website design and local SEO service for local service businesses.",
    workUrl: "https://mohsin-momentum.vercel.app",
    githubUrl: "",
    clientName: "Mohsin Momentum",
    ownerName: personalInfo.fullName,
    techStack: ["Website Design", "Local SEO", "Technical SEO", "Schema Markup", "AI Search"],
    userActions: [
      "Built a WhatsApp-first conversion path for local service businesses",
      "Added dedicated website design, local SEO, audit and clinic pages",
      "Implemented canonical metadata, schema, sitemap, robots and llms.txt",
      "Verified the site in Google Search Console and submitted the sitemap",
    ],
    images: [{ url: "/images/pic4.png" }],
    date: new Date("2026-12-02"),
  },
  {
    id: "work-holy-dwelling-audit",
    title: "Holy Dwelling Limited Website Audit",
    description:
      "A detailed website, Google and Facebook audit with a phased 90-day improvement plan for a real-estate business.",
    workUrl: "",
    githubUrl: "",
    clientName: "Holy Dwelling Limited",
    ownerName: personalInfo.fullName,
    techStack: ["Website Audit", "Local SEO", "Google Visibility", "Conversion Review"],
    userActions: [
      "Reviewed website, Google and Facebook visibility from live evidence",
      "Identified enquiry-path, WhatsApp and project-page gaps",
      "Built a phased 90-day website and local SEO improvement plan",
    ],
    images: [{ url: "/images/g-9.jpg" }],
    date: new Date("2026-12-02"),
  },
  {
    id: "work-freelancers-dashboard",
    title: "Freelancers Dashboard",
    description:
      "Responsive dashboard application for freelancers to manage projects and workflows efficiently.",
    workUrl: "",
    githubUrl: "https://github.com/MohammedMohsin404/Freelancers-Dashboard",
    clientName: "Personal Project",
    ownerName: personalInfo.fullName,
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    userActions: [
      "Built reusable dashboard UI components",
      "Created organized navigation and project workflow features",
      "Designed a responsive interface for desktop and mobile",
    ],
    images: [{ url: "/images/avocado.jpg" }],
    date: new Date("2025-01-01"),
  },
  {
    id: "work-ai-resume-analyzer",
    title: "AI Resume Analyzer",
    description:
      "AI-based web application that analyzes resumes and provides smart improvement suggestions.",
    workUrl: "",
    githubUrl: "https://github.com/MohammedMohsin404/AI-Resume-Analyzer",
    clientName: "Personal Project",
    ownerName: personalInfo.fullName,
    techStack: ["React.js", "TypeScript", "Tailwind CSS"],
    userActions: [
      "Built resume upload and analysis workflows",
      "Created automated improvement feedback",
      "Designed a responsive, user-friendly interface",
    ],
    images: [{ url: "/images/g-7.jpg" }],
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
        ],
      },
    },
    {
      node: {
        id: "work-holy-dwelling-audit",
        title: "Holy Dwelling Limited Website Audit",
        images: fallbackSingleWorks[1].images,
        workTabs: [
          { tab: "All" },
          { tab: "Websites" },
          { tab: "SEO" },
        ],
      },
    },
    {
      node: {
        id: "work-freelancers-dashboard",
        title: "Freelancers Dashboard",
        images: fallbackSingleWorks[2].images,
        workTabs: [
          { tab: "All" },
          { tab: "WordPress" },
          { tab: "E-commerce" },
          { tab: "SEO" },
        ],
      },
    },
    {
      node: {
        id: "work-ai-resume-analyzer",
        title: "AI Resume Analyzer",
        images: fallbackSingleWorks[3].images,
        workTabs: [
          { tab: "All" },
          { tab: "React" },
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
    externalLink: "https://mohsin-momentum.vercel.app",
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
