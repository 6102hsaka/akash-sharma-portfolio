import React from "react";
import { messages } from "../../data/messages";
import * as styles from "./Footer.module.css";

export function Footer() {
    const year = new Date().getFullYear();

    return <footer className={styles.footer}>{messages.footer.copyright(year)}</footer>;
}
