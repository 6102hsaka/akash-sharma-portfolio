import React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiCheck, FiCopy } from "react-icons/fi";
import { messages } from "../../data/messages";
import { profile } from "../../data/portfolio";
import { useInView } from "../../hooks/useInView";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import * as styles from "./Contact.module.css";

export function Contact() {
    const { ref, isVisible } = useInView<HTMLElement>();
    const [copied, setCopied] = useState(false);
    const [feedback, setFeedback] = useState("");
    const timerRef = useRef<number | null>(null);

    useEffect(() => {
        return () => {
            if (timerRef.current !== null) {
                window.clearTimeout(timerRef.current);
            }
        };
    }, []);

    const handleCopyEmail = useCallback(async () => {
        try {
            await navigator.clipboard.writeText(profile.email);
            setCopied(true);
            setFeedback(messages.contact.copiedFeedback(profile.email));
        } catch {
            setCopied(false);
            setFeedback(messages.contact.copyFallbackFeedback(profile.email));
        }

        if (timerRef.current !== null) {
            window.clearTimeout(timerRef.current);
        }
        timerRef.current = window.setTimeout(() => {
            setCopied(false);
            setFeedback("");
        }, 3200);
    }, []);

    return (
        <section
            id="contact"
            ref={ref}
            aria-labelledby="contact-heading"
            className="reveal"
            data-visible={isVisible ? "true" : "false"}
        >
            <Card className={styles.card}>
                <span className={styles.kicker}>{messages.contact.kicker}</span>
                <h2 id="contact-heading" className={styles.heading}>
                    {messages.contact.heading}
                </h2>
                <p className={styles.description}>{messages.contact.description}</p>

                <div className={styles.ctaGroup}>
                    <Button variant="primary" fullWidthMobile onClick={handleCopyEmail}>
                        {copied ? (
                            <FiCheck size={16} aria-hidden="true" />
                        ) : (
                            <FiCopy size={15} aria-hidden="true" />
                        )}
                        <span>{messages.contact.copyEmailCta}</span>
                    </Button>
                    <Button href={`mailto:${profile.email}`} variant="secondary" fullWidthMobile>
                        <span>{messages.contact.sendMessageCta}</span>
                        <FiArrowUpRight size={15} aria-hidden="true" />
                    </Button>
                </div>

                <p className={styles.feedback} role="status" aria-live="polite">
                    {feedback}
                </p>
            </Card>
        </section>
    );
}
