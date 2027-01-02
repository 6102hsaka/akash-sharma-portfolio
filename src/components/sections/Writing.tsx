import React from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { messages } from "../../data/messages";
import { improvedArticles, writtenArticles } from "../../data/portfolio";
import { Badge } from "../ui/Badge";
import { Card } from "../ui/Card";
import { Section } from "../ui/Section";
import * as styles from "./Writing.module.css";

export function Writing() {
    return (
        <Section
            id="writing"
            kicker={messages.writing.kicker}
            heading={messages.writing.heading}
            headerAside={<Badge>{messages.writing.summaryBadge}</Badge>}
        >
            <div className={styles.grid}>
                {writtenArticles.map((article) => (
                    <Card
                        key={article.id}
                        as="a"
                        href={article.url}
                        external
                        interactive
                        className={styles.articleCard}
                    >
                        <div className={styles.articleBody}>
                            <div className={styles.articleMeta}>
                                <Badge variant="live">{messages.writing.writtenLabel}</Badge>
                                <span className={styles.topic}>{article.topic}</span>
                            </div>
                            <h3 className={styles.articleTitle}>{article.title}</h3>
                            {article.summary ? (
                                <p className={styles.summary}>{article.summary}</p>
                            ) : null}
                        </div>
                        <div className={styles.articleFooter}>
                            <span className={styles.source}>{messages.writing.sourceLabel}</span>
                            <span className={styles.readCta}>
                                {messages.writing.readArticleCta}
                                <FiArrowUpRight size={14} aria-hidden="true" />
                            </span>
                        </div>
                    </Card>
                ))}
            </div>

            {improvedArticles.map((article) => (
                <Card
                    key={article.id}
                    as="a"
                    href={article.url}
                    external
                    interactive
                    className={styles.improvedCard}
                >
                    <div className={styles.improvedMeta}>
                        <Badge variant="accent">{messages.writing.improvedLabel}</Badge>
                        <span className={styles.improvedTitle}>{article.title}</span>
                        <span className={styles.topic}>{article.topic}</span>
                    </div>
                    <span className={styles.readCta}>
                        {messages.writing.readArticleCta}
                        <FiArrowUpRight size={14} aria-hidden="true" />
                    </span>
                </Card>
            ))}
        </Section>
    );
}
