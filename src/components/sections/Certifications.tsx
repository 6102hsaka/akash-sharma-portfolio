import React from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { messages } from "../../data/messages";
import { azureCertifications, snowflakeCredentials } from "../../data/portfolio";
import { Card } from "../ui/Card";
import { Section } from "../ui/Section";
import { SnowflakeIcon } from "../ui/SnowflakeIcon";
import * as styles from "./Certifications.module.css";

export function Certifications() {
    return (
        <Section
            id="certifications"
            kicker={messages.certifications.kicker}
            heading={messages.certifications.heading}
        >
            <div className={styles.azureGrid}>
                {azureCertifications.map((cert) => (
                    <Card
                        key={cert.id}
                        as="a"
                        href={cert.url}
                        external
                        interactive
                        className={styles.azureCard}
                    >
                        <div className={styles.azureTop}>
                            <img
                                src={cert.badgeSrc}
                                alt={cert.badgeAlt}
                                width={64}
                                height={64}
                                loading="lazy"
                                decoding="async"
                                className={styles.badgeImg}
                            />
                            <span className={styles.issuer}>{cert.issuer}</span>
                        </div>
                        <div>
                            <h3 className={styles.azureTitle}>{cert.title}</h3>
                            <p className={styles.code}>{cert.code}</p>
                        </div>
                        <span className={styles.verifyCta}>
                            {messages.certifications.verifyCredly}
                            <FiArrowUpRight size={14} aria-hidden="true" />
                        </span>
                    </Card>
                ))}
            </div>

            <div className={styles.snowflakeGroup}>
                <h3 className={styles.groupHeading}>{messages.certifications.snowflakeHeading}</h3>
                <div className={styles.snowflakeGrid}>
                    {snowflakeCredentials.map((cred) => (
                        <Card
                            key={cred.id}
                            as="a"
                            href={cred.url}
                            external
                            interactive
                            className={styles.snowflakeCard}
                        >
                            <div className={styles.snowflakeIconBox}>
                                <SnowflakeIcon />
                            </div>
                            <div className={styles.snowflakeBody}>
                                <div className={styles.snowflakeHeader}>
                                    <h4 className={styles.azureTitle}>{cred.title}</h4>
                                    <span className={styles.issuer}>{cred.issued}</span>
                                </div>
                                <p className={styles.snowflakeSubtitle}>
                                    {messages.certifications.snowflakeSubtitle}
                                </p>
                                <span className={`${styles.verifyCta} ${styles.snowflakeVerify}`}>
                                    {messages.certifications.verifyCredential}
                                    <FiArrowUpRight size={14} aria-hidden="true" />
                                </span>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </Section>
    );
}
