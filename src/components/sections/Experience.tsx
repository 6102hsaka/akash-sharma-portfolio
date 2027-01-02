import React from "react";
import { messages } from "../../data/messages";
import { earlierExperience, fullTimeExperience } from "../../data/portfolio";
import { Badge } from "../ui/Badge";
import { Card } from "../ui/Card";
import { Section } from "../ui/Section";
import * as styles from "./Experience.module.css";

export function Experience() {
    return (
        <Section
            id="experience"
            kicker={messages.experience.kicker}
            heading={messages.experience.heading}
        >
            <div className={styles.timeline}>
                {fullTimeExperience.map((item) => (
                    <div key={item.id} className={styles.roleItem}>
                        <span
                            className={`${styles.dot} ${
                                item.isCurrent ? styles.dotCurrent : ""
                            }`.trim()}
                            aria-hidden="true"
                        />
                        <Card as="article" interactive className={styles.roleCard}>
                            <div className={styles.roleHeader}>
                                <h3 className={styles.roleTitle}>
                                    {item.role}{" "}
                                    <span
                                        className={
                                            item.isCurrent
                                                ? styles.companyCurrent
                                                : styles.companyPast
                                        }
                                    >
                                        · {item.company}
                                    </span>
                                </h3>
                                <span className={styles.duration}>{item.duration}</span>
                            </div>

                            {item.summary ? <p className={styles.summary}>{item.summary}</p> : null}

                            {item.highlights ? (
                                <ul className={styles.highlights}>
                                    {item.highlights.map((highlight, idx) => (
                                        <li
                                            key={`${item.id}-${idx}`}
                                            className={styles.highlightItem}
                                        >
                                            {highlight.prefix}{" "}
                                            {highlight.segments.map((seg, sIdx) =>
                                                seg.strong ? (
                                                    <strong
                                                        key={sIdx}
                                                        className={styles.highlightStrong}
                                                    >
                                                        {seg.text}
                                                    </strong>
                                                ) : (
                                                    <span key={sIdx}>{seg.text}</span>
                                                )
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            ) : null}

                            {item.tags ? (
                                <div className={styles.tags}>
                                    {item.tags.map((tag) => (
                                        <Badge key={tag}>{tag}</Badge>
                                    ))}
                                </div>
                            ) : null}
                        </Card>
                    </div>
                ))}
            </div>

            <div className={styles.earlierGroup}>
                <h3 className={styles.earlierHeading}>{messages.experience.earlierHeading}</h3>
                <Card className={styles.earlierCard}>
                    {earlierExperience.map((item) => (
                        <div key={item.id} className={styles.earlierRow}>
                            <span>
                                <strong>{item.role}</strong>{" "}
                                <span className={styles.earlierCompany}>· {item.company}</span>
                            </span>
                            <span className={styles.duration}>{item.duration}</span>
                        </div>
                    ))}
                </Card>
            </div>
        </Section>
    );
}
