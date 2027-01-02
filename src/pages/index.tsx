import React from "react";
import type { HeadFC } from "gatsby";
import "../styles/global.css";
import { messages } from "../data/messages";
import { profile } from "../data/portfolio";
import { useTheme } from "../hooks/useTheme";
import { Navbar } from "../components/sections/Navbar";
import { Hero } from "../components/sections/Hero";
import { About } from "../components/sections/About";
import { Experience } from "../components/sections/Experience";
import { Writing } from "../components/sections/Writing";
import { Skills } from "../components/sections/Skills";
import { Certifications } from "../components/sections/Certifications";
import { Contact } from "../components/sections/Contact";
import { Footer } from "../components/sections/Footer";
import * as styles from "./index.module.css";

function HomePage() {
    const { theme, toggleTheme } = useTheme();

    return (
        <>
            <a href="#main" className="skip-link">
                {messages.common.skipToContent}
            </a>
            <Navbar theme={theme} onToggleTheme={toggleTheme} />
            <div className="page-container">
                <main id="main" className={styles.main}>
                    <Hero />
                    <About />
                    <Experience />
                    <Writing />
                    <Skills />
                    <Certifications />
                    <Contact />
                </main>
                <Footer />
            </div>
        </>
    );
}

export default HomePage;

const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: "https://akash-sharma-portfolio.web.app/",
    image: "https://akash-sharma-portfolio.web.app/profile.jpg",
    jobTitle: "Software Engineer",
    worksFor: {
        "@type": "Organization",
        name: "Apple",
    },
    sameAs: [profile.linkedInUrl, profile.githubUrl, profile.leetcodeUrl],
};

export const Head: HeadFC = () => (
    <>
        <title>Akash Sharma — Software Engineer</title>
        <meta
            name="description"
            content="Portfolio of Akash Sharma, a Software Engineer focused on fast web applications, Spring backend services, serverless AWS architectures, and AI-enabled engineering workflows."
        />
        <link rel="canonical" href="https://akash-sharma-portfolio.web.app/" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://akash-sharma-portfolio.web.app/" />
        <meta property="og:title" content="Akash Sharma — Software Engineer" />
        <meta
            property="og:description"
            content="Building fast web apps, Spring backend services, and AI-enabled engineering workflows."
        />
        <meta property="og:image" content="https://akash-sharma-portfolio.web.app/profile.jpg" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Akash Sharma — Software Engineer" />
        <meta
            name="twitter:description"
            content="Building fast web apps, Spring backend services, and AI-enabled engineering workflows."
        />
        <meta name="twitter:image" content="https://akash-sharma-portfolio.web.app/profile.jpg" />
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
    </>
);
