/**
 * Centralized UI copy, labels, headings, CTAs, and accessibility strings.
 * Edit this file to update any user-facing message without touching components.
 */
export const messages = {
    common: {
        skipToContent: "Skip to main content",
        externalLinkSrOnly: "(opens in a new tab)",
        brandMonogram: "AS",
        brandFullName: "Akash Sharma",
        brandHomeAriaLabel: "Akash Sharma — Back to top",
    },
    nav: {
        primaryAriaLabel: "Primary navigation",
        mobileAriaLabel: "Mobile navigation",
        openMenuAriaLabel: "Open navigation menu",
        closeMenuAriaLabel: "Close navigation menu",
        menuLabel: "Menu",
        switchToLight: "Switch to light mode",
        switchToDark: "Switch to dark mode",
    },
    hero: {
        statusPrefix: "Software Engineer at",
        statusCompany: "Apple",
        heading: "Akash Sharma",
        tagline:
            "Building fast web apps, Spring backend services, and AI-enabled engineering workflows.",
        primaryCta: "View Experience",
        secondaryCta: "Resume",
        connectLabel: "Connect",
        glance: {
            eyebrow: "At a glance",
            yearsValue: "5+ yrs",
            yearsLabel: "Shipping production web, backend & AI systems",
            previouslyLabel: "Previously",
            previouslyValue: "PowerSchool · Cognizant",
            focusLabel: "Focus",
            focusValue: "Full-Stack & AI Engineering",
            avatarAlt: "Akash Sharma profile photo",
        },
    },
    about: {
        kicker: "01 / About",
        heading: "Engineering clarity across the stack",
        fileLabel: "bio.md",
        toneLabel: "Craft & Storytelling",
        paragraphs: [
            "I pair frontend craft with Spring Boot backend engineering, prior serverless AWS work, and pragmatic AI adoption — building React MFEs at PowerSchool and a store device monitoring and management application at Cognizant.",
            "From optimizing AI coding agents and mentoring interns to writing on GeeksforGeeks, I simplify complex systems for users and teams.",
        ],
        exploring: {
            label: "Currently Exploring",
            badge: "Always learning",
            text: "New tech, agentic AI workflows, and modern developer tooling.",
        },
    },
    experience: {
        kicker: "02 / Experience",
        heading: "Where I've worked",
        earlierHeading: "Earlier Experience & Internships",
    },
    writing: {
        kicker: "03 / Writing",
        heading: "Technical articles",
        summaryBadge: "GeeksforGeeks · 4 Written · 1 Improved",
        writtenLabel: "Written",
        improvedLabel: "Improved",
        sourceLabel: "GeeksforGeeks",
        readArticleCta: "Read article",
    },
    skills: {
        kicker: "04 / Skills",
        heading: "Technical toolkit",
    },
    certifications: {
        kicker: "05 / Certifications",
        heading: "Verified credentials",
        snowflakeHeading: "Snowflake Hands-On Essentials",
        verifyCredly: "Verify on Credly",
        verifyCredential: "Verify credential",
        snowflakeSubtitle: "Snowflake · Hands-On Essentials",
    },
    contact: {
        kicker: "06 / Contact",
        heading: "Let's connect",
        description:
            "Open to thoughtful conversations on software engineering, architecture, and interesting technical problems.",
        copyEmailCta: "Copy Email",
        sendMessageCta: "Send Message",
        copiedFeedback: (email: string) => `Copied ${email} to clipboard`,
        copyFallbackFeedback: (email: string) => `Email: ${email}`,
    },
    footer: {
        copyright: (year: number) => `© ${year} Akash Sharma`,
    },
} as const;
