import React from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { messages } from "../../data/messages";
import { improvedArticles, writtenArticles } from "../../data/portfolio";
import { Badge } from "../ui/Badge";
import { Card } from "../ui/Card";
import { Section } from "../ui/Section";
import * as styles from "./Writing.module.css";

export function Writing() {
    const allArticles = [...writtenArticles, ...improvedArticles];

    return (
        <Section
            id="writing"
            kicker={messages.writing.kicker}
            heading={messages.writing.heading}
            headerAside={<Badge>{messages.writing.summaryBadge}</Badge>}
        >
            <Card className={styles.listCard}>
                {allArticles.map((article) => {
                    const isImproved = article.kind === "improved";
                    return (
                        <a
                            key={article.id}
                            href={article.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.row}
                        >
                            <div className={styles.titleGroup}>
                                <span className={styles.title}>{article.title}</span>
                                <span className={styles.topic}>{article.topic}</span>
                            </div>
                            <div className={styles.meta}>
                                <Badge variant={isImproved ? "accent" : "live"}>
                                    {isImproved
                                        ? messages.writing.improvedLabel
                                        : messages.writing.writtenLabel}
                                </Badge>
                                <span className={styles.readCta}>
                                    {messages.writing.readArticleCta}
                                    <FiArrowUpRight size={14} aria-hidden="true" />
                                </span>
                            </div>
                        </a>
                    );
                })}
            </Card>
        </Section>
    );
}
