import React from "react";
import { messages } from "../../data/messages";
import { skillGroups } from "../../data/portfolio";
import { Badge } from "../ui/Badge";
import { Card } from "../ui/Card";
import { Section } from "../ui/Section";
import * as styles from "./Skills.module.css";

export function Skills() {
    return (
        <Section id="skills" kicker={messages.skills.kicker} heading={messages.skills.heading}>
            <div className={styles.grid}>
                {skillGroups.map((group) => (
                    <Card key={group.id} className={styles.card}>
                        <div className={styles.header}>
                            <h3 className={styles.title}>{group.title}</h3>
                            {group.badge ? <Badge variant="accent">{group.badge}</Badge> : null}
                        </div>
                        <ul className={styles.list}>
                            {group.skills.map((skill) => (
                                <li key={skill}>
                                    <Badge>{skill}</Badge>
                                </li>
                            ))}
                        </ul>
                    </Card>
                ))}
            </div>
        </Section>
    );
}
