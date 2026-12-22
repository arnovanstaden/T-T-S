import React, { useState, useEffect } from 'react';
import Slide from "react-reveal/Slide";

// Components
import Layout from "../components/Layout/Layout";

// Styles
import * as styles from "./styles/contact.module.scss";


const contact = () => {
    // idle | sending | sent | error
    const [status, setStatus] = useState("idle");

    // Without JavaScript the form posts normally and contact.php redirects back with ?sent=1 / ?error=1
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        if (params.get("sent")) setStatus("sent");
        else if (params.get("error")) setStatus("error");
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.target;
        setStatus("sending");
        try {
            const response = await fetch(form.action, {
                method: "POST",
                body: new FormData(form),
                headers: { Accept: "application/json" },
            });
            if (!response.ok) throw new Error("Request failed");
            form.reset();
            setStatus("sent");
        } catch (err) {
            setStatus("error");
        }
    };

    return (
        <Layout
            pageMeta={{
                title: "Contact Us | TTS",
                description: "Get in touch with us regarding your prospective projects.",
                canonical: "/contact"
            }}
        >

            <section className={styles.section}>
                <div className="container">
                    <div className={styles.grid}>
                        <Slide left>
                            <div className={styles.content}>
                                <h1>Get in <span>Touch</span></h1>
                                <p>Get in touch with us using one of the <span>contact options</span> below, or <span>fill in our contact form</span> and we'll get back to you faster than you can say TTS.</p>
                                <div className={styles.details}>
                                    <ul>
                                        <li>
                                            <a href="tel:+27823792110">
                                                <i className="icon-phone"></i>
                                        +27 82 379 2110
                                    </a>
                                        </li>
                                        <li>
                                            <a href="mailto:info@t-t-s.co.za">
                                                <i className="icon-send"></i>
                                        info@t-t-s.co.za
                                    </a>
                                        </li>
                                        <li>
                                            <a href="tel:+27823792110">
                                                <i className="icon-location"></i>
                                        Johannesburg, South Africa
                                    </a>
                                        </li>
                                    </ul>
                                </div>
                                <div className={styles.social}>
                                    <ul>
                                        <li>
                                            <a href="" aria-label="LinkedIn">
                                                <i className="icon-linkedin"></i>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="" aria-label="Facebook">
                                                <i className="icon-facebook"></i>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="" aria-label="Instagram">
                                                <i className="icon-instagram"></i>
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </Slide>
                        <Slide right>
                            <div className={styles.form}>
                                <form name="contact" method="post" action="/contact.php" onSubmit={handleSubmit}>
                                    {/* Honeypot: hidden from people, bots fill it in */}
                                    <div className={styles.honeypot} aria-hidden="true">
                                        <label htmlFor="website">Leave this field empty</label>
                                        <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label htmlFor="Name">Your Name</label>
                                        <input type="text" id="Name" name="Name" required maxLength={200} />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label htmlFor="Email">Your Email</label>
                                        <input type="email" id="Email" name="Email" required maxLength={200} />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label htmlFor="Message">Your Message</label>
                                        <textarea id="Message" name="Message" required maxLength={5000}></textarea>
                                    </div>
                                    <div className={styles.status} role="status" aria-live="polite">
                                        {status === "sent" && <p>Thank you! Your message has been sent and we'll be in touch soon.</p>}
                                        {status === "error" && <p className={styles.statusError}>Sorry, something went wrong. Please try again or email us at info@t-t-s.co.za.</p>}
                                    </div>
                                    <button type="submit" disabled={status === "sending"}>
                                        {status === "sending" ? "Sending..." : "Send"}
                                    </button>
                                </form>
                            </div>
                        </Slide>
                    </div>
                </div>
                <div className={styles.contactCircle}></div>
            </section>


        </Layout>
    )
}

export default contact
