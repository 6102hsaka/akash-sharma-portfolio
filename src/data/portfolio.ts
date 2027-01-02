import type {
    AboutStat,
    Article,
    AzureCertification,
    EarlierRole,
    FullTimeRole,
    NavItem,
    SkillGroup,
    SnowflakeCredential,
    SocialLink,
} from "../types/portfolio";

/**
 * Structured portfolio data.
 * Edit this file to update links, roles, articles, skills, or certifications.
 */
export const profile = {
    name: "Akash Sharma",
    email: "akashsharma15105@gmail.com",
    avatarSrc: "/profile.jpg",
    resumeUrl:
        "https://drive.google.com/file/d/1RIm1JiEtqsKphXtKiJtvbfs-VIm_RExa/view?usp=sharing",
    githubUrl: "https://github.com/6102hsaka",
    linkedInUrl: "https://www.linkedin.com/in/akash-sharma-a09016162/",
    leetcodeUrl: "https://leetcode.com/akashsharma15105/",
} as const;

export const navItems: NavItem[] = [
    { id: "about", label: "About", href: "#about" },
    { id: "experience", label: "Experience", href: "#experience" },
    { id: "writing", label: "Writing", href: "#writing" },
    { id: "skills", label: "Skills", href: "#skills" },
    { id: "certifications", label: "Certs", href: "#certifications" },
    { id: "contact", label: "Contact", href: "#contact", isButton: true },
];

export const socialLinks: SocialLink[] = [
    {
        id: "github",
        label: "GitHub",
        href: profile.githubUrl,
        ariaLabel: "Akash Sharma on GitHub",
        external: true,
    },
    {
        id: "linkedin",
        label: "LinkedIn",
        href: profile.linkedInUrl,
        ariaLabel: "Akash Sharma on LinkedIn",
        external: true,
    },
    {
        id: "leetcode",
        label: "LeetCode",
        href: profile.leetcodeUrl,
        ariaLabel: "Akash Sharma on LeetCode",
        external: true,
    },
    {
        id: "email",
        label: "Email",
        href: `mailto:${profile.email}`,
        ariaLabel: `Send email to ${profile.email}`,
        external: false,
    },
];

export const aboutStats: AboutStat[] = [
    {
        label: "Experience",
        value: "5+ yrs",
        caption: "Full-time engineering",
    },
    {
        label: "Certifications",
        value: "5×",
        caption: "Azure & Snowflake",
    },
];

export const fullTimeExperience: FullTimeRole[] = [
    {
        id: "apple",
        role: "Software Engineer",
        company: "Apple",
        duration: "Feb 2026 – Present",
        isCurrent: true,
        summary: "Focusing on scalable backend engineering and core software systems.",
    },
    {
        id: "powerschool",
        role: "Engineer II",
        company: "PowerSchool",
        duration: "Sep 2023 – Feb 2026",
        highlights: [
            {
                prefix: "•",
                segments: [
                    { text: "Built React " },
                    { text: "Micro Frontends (MFEs)", strong: true },
                    { text: " backed by " },
                    { text: "serverless BFFs", strong: true },
                    { text: " on the " },
                    { text: "AWS Serverless stack", strong: true },
                    {
                        text: " (API Gateway, Step Functions, Lambda, DynamoDB, S3, CDK) alongside legacy Spring services.",
                    },
                ],
            },
            {
                prefix: "•",
                segments: [
                    {
                        text: "Delivered an event-driven bulk ingestion platform (API & parallel uploads) processing ",
                    },
                    { text: "100K+ records in under 5 minutes", strong: true },
                    {
                        text: " using DynamoDB Single-Table Design, GSIs, Streams, and Step Functions Map State.",
                    },
                ],
            },
            {
                prefix: "•",
                segments: [
                    { text: "Set up and optimized " },
                    { text: "AI coding agents with custom AI instructions", strong: true },
                    {
                        text: " to elevate developer workflows; mentored two interns on React and Spring Boot.",
                    },
                ],
            },
        ],
        tags: [
            "React MFEs",
            "AWS Lambda",
            "Step Functions",
            "DynamoDB",
            "AWS CDK",
            "Spring",
            "AI Agents",
        ],
    },
    {
        id: "cognizant",
        role: "Full Stack Engineer",
        company: "Cognizant",
        duration: "Jan 2021 – Sep 2023",
        highlights: [
            {
                prefix: "•",
                segments: [
                    { text: "Built a responsive " },
                    { text: "React SPA", strong: true },
                    { text: " monitoring devices across " },
                    { text: "2,200+ retail stores", strong: true },
                    { text: " with " },
                    { text: "React MSAL", strong: true },
                    { text: " authentication and authorization." },
                ],
            },
            {
                prefix: "•",
                segments: [
                    { text: "Designed " },
                    { text: "RESTful microservices", strong: true },
                    {
                        text: " with optimized SQL queries and server-side caching to speed up API response times.",
                    },
                ],
            },
            {
                prefix: "•",
                segments: [
                    { text: "Achieved a " },
                    { text: "95 Lighthouse performance score", strong: true },
                    { text: " and " },
                    { text: "90.2% unit test coverage", strong: true },
                    { text: " using Jest." },
                ],
            },
        ],
        tags: ["React", "REST Microservices", "Server-Side Caching", "React MSAL", "Jest"],
    },
];

export const earlierExperience: EarlierRole[] = [
    {
        id: "gfg-intern",
        role: "Technical Content Writer Intern",
        company: "GeeksforGeeks",
        duration: "Aug 2019 – Dec 2020",
    },
    {
        id: "cognizant-intern",
        role: "Full Stack Intern",
        company: "Cognizant",
        duration: "Jan 2020 – May 2020",
    },
    {
        id: "tcs-intern",
        role: "Summer Intern",
        company: "Tata Consultancy Services",
        duration: "Jun 2019 – Aug 2019",
    },
];

export const writtenArticles: Article[] = [
    {
        id: "completablefuture-java",
        title: "CompletableFuture in Java",
        url: "https://www.geeksforgeeks.org/completablefuture-in-java/",
        topic: "Java · Concurrency",
        kind: "written",
        summary:
            "Guide to asynchronous programming in Java using CompletableFuture pipelines and composition.",
    },
    {
        id: "max-sum-k-deletions",
        title: "Maximum Sum After K Consecutive Deletions",
        url: "https://www.geeksforgeeks.org/maximum-sum-after-k-consecutive-deletions/",
        topic: "Algorithms · Arrays",
        kind: "written",
        summary:
            "Sliding-window optimization approach for maximizing subarray sums after removing k consecutive elements.",
    },
    {
        id: "increasing-subsequences",
        title: "Print All Increasing Subsequences of a List",
        url: "https://www.geeksforgeeks.org/print-all-increasing-subsequence-of-a-list/",
        topic: "Algorithms · Recursion",
        kind: "written",
        summary:
            "Recursive exploration and backtracking strategy to enumerate all strictly increasing subsequences.",
    },
    {
        id: "hamming-code-java",
        title: "Hamming Code Implementation in Java",
        url: "https://www.geeksforgeeks.org/hamming-code-implementation-in-java/",
        topic: "Java · CS Fundamentals",
        kind: "written",
        summary: "Error-detection and single-bit correction encoding implemented from scratch in Java.",
    },
];

export const improvedArticles: Article[] = [
    {
        id: "postgres-limit-offset",
        title: "PostgreSQL — LIMIT with OFFSET Clause",
        url: "https://www.geeksforgeeks.org/postgresql-limit-with-offset-clause/",
        topic: "PostgreSQL · SQL",
        kind: "improved",
    },
];

export const skillGroups: SkillGroup[] = [
    {
        id: "frontend",
        title: "Frontend & Performance",
        skills: ["React", "Micro Frontends", "JavaScript", "Redux / Saga", "Performance Tuning"],
    },
    {
        id: "backend",
        title: "Backend & Cloud",
        skills: [
            "Java",
            "Spring Boot",
            "REST APIs",
            "AWS Lambda",
            "API Gateway",
            "Step Functions",
            "DynamoDB",
            "S3",
            "AWS CDK",
        ],
    },
    {
        id: "ai",
        title: "AI Engineering & Adoption",
        badge: "Focus",
        skills: [
            "RAG",
            "SDD",
            "Software Factory",
            "AI Coding Agents",
            "Custom AI Instructions",
            "AI-Assisted Workflows",
        ],
    },
    {
        id: "data-testing",
        title: "Data, Auth & Testing",
        skills: ["PostgreSQL", "Server-Side Caching", "React MSAL", "Jest", "Git"],
    },
];

export const azureCertifications: AzureCertification[] = [
    {
        id: "dp-203",
        code: "DP-203",
        title: "Azure Data Engineer Associate",
        issuer: "Microsoft",
        url: "https://www.credly.com/badges/e3df02bf-c1e4-4cc2-9b15-8cbbf8436a07",
        badgeSrc: "/dp203.webp",
        badgeAlt: "Microsoft Certified Azure Data Engineer Associate badge",
    },
    {
        id: "dp-900",
        code: "DP-900",
        title: "Azure Data Fundamentals",
        issuer: "Microsoft",
        url: "https://www.credly.com/badges/8ba2be47-923b-4d56-b614-abe92910a2a1/public_url",
        badgeSrc: "/dp900.webp",
        badgeAlt: "Microsoft Certified Azure Data Fundamentals badge",
    },
    {
        id: "az-900",
        code: "AZ-900",
        title: "Azure Fundamentals",
        issuer: "Microsoft",
        url: "https://www.credly.com/badges/15c7186c-10eb-46dc-9673-6aa6dc1f447e",
        badgeSrc: "/az900.webp",
        badgeAlt: "Microsoft Certified Azure Fundamentals badge",
    },
];

export const snowflakeCredentials: SnowflakeCredential[] = [
    {
        id: "snowflake-dabw",
        title: "Data Application Builders Workshop",
        issuer: "Snowflake",
        issued: "Jul 2025",
        credentialId: "d4f0c9dc-ebd9-4eb9-b15c-cf2cb9466e09#acc.zjrGPxVf",
        url: "https://achieve.snowflake.com/d4f0c9dc-ebd9-4eb9-b15c-cf2cb9466e09",
    },
    {
        id: "snowflake-dww",
        title: "Data Warehousing Workshop",
        issuer: "Snowflake",
        issued: "Jul 2025",
        credentialId: "48afb386-0940-42b0-839a-f8ce07e9005a#acc.jwHcGlgr",
        url: "https://achieve.snowflake.com/48afb386-0940-42b0-839a-f8ce07e9005a",
    },
];
