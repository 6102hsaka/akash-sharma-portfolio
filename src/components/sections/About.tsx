import React from "react";
import { messages } from "../../data/messages";
import { aboutStats } from "../../data/portfolio";
import { Badge } from "../ui/Badge";
import { Card } from "../ui/Card";
import { Section } from "../ui/Section";
import * as styles from "./About.module.css";

export function About() {
    return (
        <Section id="about" kicker={messages.about.kicker} heading={messages.about.heading}>
            <div className={styles.grid}>
                <Card className={styles.bioCard}>
                    <div className={styles.bioHeader}>
                        <span className={styles.fileLabel}>{messages.about.fileLabel}</span>
                        <Badge variant="accent">{messages.about.toneLabel}</Badge>
                    </div>
                    {messages.about.paragraphs.map((paragraph, index) => (
                        <p
                            key={paragraph}
                            className={index === 0 ? styles.bioPrimary : styles.bioSecondary}
                        >
                            {paragraph}
                        </p>
                    ))}
                </Card>

                <div className={styles.statsGrid}>
                    {aboutStats.map((stat) => (
                        <Card key={stat.label} className={styles.statCard}>
                            <span className={styles.statLabel}>{stat.label}</span>
                            <div>
                                <div className={styles.statValue}>{stat.value}</div>
                                <div className={styles.statCaption}>{stat.caption}</div>
                            </div>
                        </Card>
                    ))}

                    <Card className={styles.exploringCard}>
                        <div className={styles.exploringHeader}>
                            <span className={styles.statLabel}>
                                {messages.about.exploring.label}
                            </span>
                            <Badge variant="accent">{messages.about.exploring.badge}</Badge>
                        </div>
                        <p className={styles.exploringText}>{messages.about.exploring.text}</p>
                    </Card>
                </div>
            </div>
        </Section>
    );
}
