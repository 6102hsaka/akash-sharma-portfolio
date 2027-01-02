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
            "Crafting scalable backends with Spring, responsive UIs with React, and practical AI features that ship to production.",
        primaryCta: "View Experience",
        secondaryCta: "Resume",
        connectLabel: "Connect",
        glance: {
            eyebrow: "At a glance",
            yearsValue: (years: number) => `${years}+ yrs`,
            yearsLabel: "Shipping production web, backend & AI systems",
            previouslyLabel: "Previously",
            previouslyValue: "PowerSchool · Cognizant",
            focusLabel: "Focus",
            focusValue: "Full-Stack & AI Engineering",
            exploringLabel: "Exploring",
            exploringValue: "Agentic AI & modern dev tooling",
            avatarAlt: "Akash Sharma profile photo",
        },
    },
    experience: {
        kicker: "Experience",
        heading: "Where I've worked",
        earlierHeading: "Earlier Experience & Internships",
    },
    writing: {
        kicker: "Writing",
        heading: "Technical articles",
        summaryBadge: "GeeksforGeeks · 4 Written · 1 Improved",
        writtenLabel: "Written",
        improvedLabel: "Improved",
        readArticleCta: "Read article",
    },
    skills: {
        kicker: "Skills",
        heading: "Technical toolkit",
    },
    certifications: {
        kicker: "Certifications",
        heading: "Verified credentials",
        snowflakeHeading: "Snowflake Hands-On Essentials",
        verifyCredly: "Verify on Credly",
        verifyCredential: "Verify credential",
        snowflakeSubtitle: "Snowflake · Hands-On Essentials",
    },
    contact: {
        kicker: "Contact",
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
