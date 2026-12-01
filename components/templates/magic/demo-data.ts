import { MagicSchema, type MagicInput } from "./schema";

/**
 * Mohit's original site content, converted to the schema.
 * Use it as the template's preview/thumbnail data and as a test fixture.
 * Images live in /public/templates/magic/demo/.
 */
const A = "/templates/magic/demo";

const input: MagicInput = {
  schemaVersion: 1,
  basics: {
    name: "Mohit Sen",
    headline: "Building systems, shipping ideas, and turning curiosity into code. 🚀",
    summary:
      "Data engineer starting at Tredence, building scalable data pipelines and analytics systems. Final-year undergrad at [NIT Raipur](#education) with strong foundation in Data Structures & Algorithms, [Full-stack Development](#skills) and System Design. Co-Founded [The Logicgen](#work), an agency helping creators and collaborated with 30K+ follower clients, boosting their digital presence. Proven track record in enterprise development, product-focused problem solving, and scaling digital systems.",
    location: "U.P, India",
    avatarUrl: `${A}/mohit.jpg`,
    email: "senmohit9005@gmail.com",
    siteUrl: "https://github.com/immohitsen",
    links: [
      { kind: "github", url: "https://github.com/immohitsen" },
      { kind: "linkedin", url: "https://www.linkedin.com/in/immohitsen/" },
      { kind: "x", url: "https://x.com/immohitsen" },
      { kind: "email", url: "mailto:senmohit9005@gmail.com" },
    ],
  },

  skills: [
    "React.js", "Next.js", "Javascript", "SQL", "Python", "React Native", "Typescript", "Node.js",
    "MongoDB", "PostgreSQL", "Redis", "C++", "Java", "TailwindCSS", "Express.js", "Git",
    "GitHub Actions", "Shadcn UI", "WordPress", "MCP", "LLM Agent",
  ],

  extras: { githubUsername: "immohitsen" },

  work: [
    {
      org: "Klay",
      url: "https://klay.in/",
      role: "Web Designer & Developer",
      location: "Raipur, Chhattisgarh",
      logoUrl: `${A}/klay.png`,
      start: "June 2025",
      end: "Dec 2025",
      description:
        "Designed and developed official website of the Rajsons Pharma Pvt Ltd. bengaluru's Biggest pharmaceutical whole selling company having more than 10,000 customers in karnataka with 1000+ employees with multiple branches in PAN India.",
    },
    {
      org: "The Logicgen",
      url: "https://thelogigen.com/",
      role: "Co-Founder",
      location: "Remote",
      logoUrl: `${A}/tl.png`,
      start: "Jan 2022",
      description:
        "Founded a digital agency helping creators and businesses scale their online presence. Delivered websites, marketing funnels, and automation for clients with 30K+ followers. Managed end-to-end client operations, from ideation to deployment and growth.",
    },
    {
      org: "Super Soldier Flagging",
      url: "https://ssfvt.com/",
      role: "Tech Lead",
      location: "Remote, USA",
      logoUrl: `${A}/ssfvt.png`,
      start: "Mar 2023",
      end: "April 2023",
      description:
        "Led the end-to-end development of ssfvt.com, driving an 80% surge in online engagement through a seamless React + WordPress integration. Enhanced user experience and performance, resulting in a 30% uptick in customer inquiries.",
    },
  ],

  education: [
    {
      school: "National Institute of Technology, Raipur",
      degree: "Bachelor of Technology, Biotechnology Engineering",
      logoUrl: `${A}/nitrr.png`,
      start: "2022",
      end: "2026",
    },
    { school: "St. Thomas School, Kanpur", degree: "12th ISC - 91%", logoUrl: `${A}/school.png`, start: "2021", end: "2022" },
    { school: "St. Thomas School, Kanpur", degree: "10th CISCE - 96.6%", logoUrl: `${A}/school.png`, start: "2019", end: "2020" },
  ],

  projects: [
    {
      title: "Maester AI",
      url: "https://github.com/immohitsen/RAG-Chat",
      dates: "May 2026",
      description:
        "A premium RAG-based AI Assistant built with React and FastAPI. Features efficient document indexing and high-accuracy retrieval-augmented generation using Llama 3.1.",
      tags: ["MongoDB Vector DB", "Langchain", "Next.js", "Llama 3.1", "AWS"],
      imageUrl: `${A}/maester.png`,
    },
    {
      title: "Jeev Veda",
      url: "https://github.com/immohitsen/JeevVeda",
      dates: "March 2026",
      description:
        "JeevVeda is an AI-powered early cancer screening suite with a medical chatbot, blood report analyzer (Gemini API), MRI scan analyzer (ResNet50), and DICOM viewer.",
      tags: ["NextJs", "Tailwind", "Resnet50", "FastAPI", "Gemini API"],
      imageUrl: `${A}/jv.png`,
    },
    {
      title: "Dreamify",
      url: "https://github.com/immohitsen/Dreamify/",
      dates: "June 2025",
      description:
        "A tiny, experimental AI-powered dream interpreter. It doesn't decode your dreams — it plays with them. Built with Next.js and a touch of whimsy.",
      tags: ["Next.js", "Gemini API", "Aceternity UI"],
      imageUrl: `${A}/dreamify.png`,
    },
    {
      title: "Invoice Generator",
      url: "https://github.com/immohitsen/Invoice",
      dates: "June 2025",
      description:
        "A modern invoicing solution for freelancers and small businesses, offering custom templates and seamless PDF export. Built to ensure efficient financial tracking and professional presentation.",
      tags: ["Nextjs", "React-Pdf", "Tailwind"],
      imageUrl: `${A}/invoice.png`,
    },
  ],

  achievements: [
    {
      title: "Border Patrolling UGV",
      date: "March 2023",
      location: "IIT BHU",
      description:
        "Secured First Runner-Up at Technex'23 (IIT BHU). Our project, a surveillance bot built for unmanned operations in high-risk border zones, was remotely controlled from a central hub to protect soldiers'lives. The innovation was also featured at IIT Roorkee and spotlighted on their official platforms.",
      imageUrl: `${A}/technex.png`,
      links: [
        {
          label: "Source",
          kind: "linkedin",
          url: "https://www.linkedin.com/posts/immohitsen_aavartan-startup-nitrr-activity-7033212784867688448-bBz1",
        },
      ],
    },
    {
      title: "Border Patrolling UGV",
      date: "Feb 2023",
      location: "NIT Raipur",
      description:
        "Secured First Position at National Science Exhibition 2023 (NIT Raipur) at Vigyaan — the National Science Exhibition under Aavartan'23, Central India's largest tech fest hosted by NIT Raipur. Our project is a remotely operated surveillance bot built using Arduino, a motor shield, an ultrasound detector, and Bluetooth communication, enabling unmanned deployment in high-risk border zones to protect soldiers' lives.",
      imageUrl: `${A}/aavarten.jpg`,
      links: [
        {
          label: "Source",
          kind: "linkedin",
          url: "https://www.linkedin.com/posts/immohitsen_aavartan-startup-nitrr-activity-7033212784867688448-bBz1",
        },
      ],
    },
    {
      title: "Google Gen AI Exchange Hackathon",
      date: "Nov 2024",
      location: "NIT Raipur",
      description:
        "AI-powered learning platform that uses the Gemini API for personalized, adaptive education. With AI recommendations tailored to each student's learning style, it offers real-time content that evolves with the student.",
      imageUrl: `${A}/genai.jpeg`,
      links: [
        {
          label: "Source",
          kind: "linkedin",
          url: "https://www.linkedin.com/posts/immohitsen_genai-hackathon-aiinnovation-activity-7249514671005724672-ZSZ6",
        },
      ],
    },
  ],

  copy: {
    projects: {
      label: "My Projects",
      title: "Check out my latest work",
      subtitle:
        "I've worked on a variety of projects, from simple websites to complex web applications. Here are a few of my favorites.",
    },
    achievements: {
      label: "Hackathons",
      title: "I like building things",
      subtitle:
        "During my time in college, I attended {count}+ hackathons. People from around the colleges would come together and build incredible things in 2-3 days. It was eye-opening to see the endless possibilities brought to life by a group of motivated and passionate individuals.",
    },
    contact: {
      label: "Contact",
      title: "Get in Touch",
      subtitle:
        "Want to chat? Just shoot me a dm [with a direct question on LinkedIn](https://www.linkedin.com/in/immohitsen/) and I'll respond whenever I can. I will ignore all soliciting.",
    },
  },

  // same order as the original site
  sectionOrder: ["about", "skills", "github", "work", "projects", "achievements", "certifications", "education", "contact"],
};

export const demoData = MagicSchema.parse(input);
