export type ThemeMode = "dark" | "light";

export type NavSectionId =
    | "experience"
    | "skills"
    | "writing"
    | "certifications"
    | "contact";

export interface NavItem {
    id: NavSectionId;
    label: string;
    href: `#${NavSectionId}`;
    isButton?: boolean;
}

export interface SocialLink {
    id: "github" | "linkedin" | "leetcode" | "email";
    label: string;
    href: string;
    ariaLabel: string;
    external: boolean;
}

export interface ExperienceHighlight {
    prefix: string;
    segments: Array<{ text: string; strong?: boolean }>;
}

export interface FullTimeRole {
    id: string;
    role: string;
    company: string;
    duration: string;
    isCurrent?: boolean;
    summary?: string;
    highlights?: ExperienceHighlight[];
    tags?: string[];
}

export interface EarlierRole {
    id: string;
    role: string;
    company: string;
    duration: string;
}

export interface Article {
    id: string;
    title: string;
    url: string;
    topic: string;
    kind: "written" | "improved";
}

export interface SkillGroup {
    id: string;
    title: string;
    badge?: string;
    skills: string[];
}

export interface AzureCertification {
    id: string;
    code: string;
    title: string;
    issuer: string;
    url: string;
    badgeSrc: string;
    badgeAlt: string;
}

export interface SnowflakeCredential {
    id: string;
    title: string;
    issuer: string;
    issued: string;
    credentialId: string;
    url: string;
}
