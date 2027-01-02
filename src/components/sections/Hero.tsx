import React, { useEffect, useState } from "react";
import { FiArrowRight, FiArrowUpRight, FiMail } from "react-icons/fi";
import { SiGithub, SiLeetcode, SiLinkedin } from "react-icons/si";
import { messages } from "../../data/messages";
import { profile, socialLinks } from "../../data/portfolio";
import type { SocialLink } from "../../types/portfolio";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { IconLink } from "../ui/IconLink";
import * as styles from "./Hero.module.css";

function calculateYearsSince(startYear: number, startMonth: number, now = new Date()): number {
    const totalMonths =
        (now.getFullYear() - startYear) * 12 + (now.getMonth() + 1 - startMonth);
    return Math.max(1, Math.floor(totalMonths / 12));
}

function renderSocialIcon(id: SocialLink["id"]) {
    switch (id) {
        case "github":
            return <SiGithub size={17} aria-hidden="true" />;
        case "linkedin":
            return <SiLinkedin size={17} aria-hidden="true" />;
        case "leetcode":
            return <SiLeetcode size={17} aria-hidden="true" />;
        case "email":
            return <FiMail size={17} aria-hidden="true" />;
    }
}

export function Hero() {
    const [yearsExp, setYearsExp] = useState(() =>
        calculateYearsSince(profile.careerStart.year, profile.careerStart.month)
    );

    useEffect(() => {
        setYearsExp(calculateYearsSince(profile.careerStart.year, profile.careerStart.month));
    }, []);

    return (
        <section id="top" className={styles.hero} aria-labelledby="hero-heading">
            <div className={styles.intro}>
                <div className={styles.statusPill}>
                    <span className={styles.liveDot} aria-hidden="true" />
                    <span>
                        {messages.hero.statusPrefix}{" "}
                        <strong className={styles.statusCompany}>
                            {messages.hero.statusCompany}
                        </strong>
                    </span>
                </div>

                <div className={styles.copyGroup}>
                    <h1 id="hero-heading" className={styles.title}>
                        {messages.hero.heading}
                    </h1>
                    <p className={styles.tagline}>{messages.hero.tagline}</p>
                </div>

                <div className={styles.ctaGroup}>
                    <Button href="#experience" variant="primary" fullWidthMobile>
                        <span>{messages.hero.primaryCta}</span>
                        <FiArrowRight size={16} aria-hidden="true" />
                    </Button>
                    <Button
                        href={profile.resumeUrl}
                        variant="secondary"
                        external
                        fullWidthMobile
                    >
                        <span>{messages.hero.secondaryCta}</span>
                        <FiArrowUpRight size={15} aria-hidden="true" />
                    </Button>
                </div>

                <div className={styles.socials}>
                    <span className={styles.connectLabel}>{messages.hero.connectLabel}</span>
                    {socialLinks.map((social) => (
                        <IconLink
                            key={social.id}
                            href={social.href}
                            ariaLabel={social.ariaLabel}
                            external={social.external}
                        >
                            {renderSocialIcon(social.id)}
                        </IconLink>
                    ))}
                </div>
            </div>

            <Card as="aside" className={styles.glanceCard} aria-label={messages.hero.glance.eyebrow}>
                <div className={styles.glanceTop}>
                    <div className={styles.avatarFrame}>
                        <img
                            src={profile.avatarSrc}
                            alt={messages.hero.glance.avatarAlt}
                            width={80}
                            height={80}
                            className={styles.avatar}
                            loading="eager"
                            decoding="async"
                        />
                    </div>
                    <div className={styles.glanceMeta}>
                        <span className={styles.eyebrow}>{messages.hero.glance.eyebrow}</span>
                        <span className={styles.yearsValue}>
                            {messages.hero.glance.yearsValue(yearsExp)}
                        </span>
                        <span className={styles.yearsLabel}>{messages.hero.glance.yearsLabel}</span>
                    </div>
                </div>

                <dl className={styles.glanceRows}>
                    <div className={`${styles.glanceRow} ${styles.glanceRowDivider}`}>
                        <dt className={styles.rowLabel}>{messages.hero.glance.previouslyLabel}</dt>
                        <dd className={styles.rowValue}>{messages.hero.glance.previouslyValue}</dd>
                    </div>
                    <div className={`${styles.glanceRow} ${styles.glanceRowDivider}`}>
                        <dt className={styles.rowLabel}>{messages.hero.glance.focusLabel}</dt>
                        <dd className={styles.rowValue}>{messages.hero.glance.focusValue}</dd>
                    </div>
                    <div className={styles.glanceRow}>
                        <dt className={styles.rowLabel}>{messages.hero.glance.exploringLabel}</dt>
                        <dd className={styles.rowValue}>{messages.hero.glance.exploringValue}</dd>
                    </div>
                </dl>
            </Card>
        </section>
    );
}
