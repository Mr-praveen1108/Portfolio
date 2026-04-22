import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

function Contact() {
    const form = useRef(null);
    const [status, setStatus] = useState("idle");
    const [errorMessage, setErrorMessage] = useState("");

    const sendEmail = (e) => {
        e.preventDefault();
        setErrorMessage("");

        if (!serviceId || !templateId || !publicKey) {
            setErrorMessage(
                "Email is not configured yet. Add VITE_EMAILJS_* keys to a .env file (see .env.example)."
            );
            return;
        }

        setStatus("sending");

        emailjs
            .sendForm(serviceId, templateId, form.current, { publicKey })
            .then(
                () => {
                    setStatus("success");
                    form.current?.reset();
                },
                (err) => {
                    setStatus("idle");
                    setErrorMessage(
                        err?.text || err?.message || "Something went wrong. Please try again."
                    );
                }
            );
    };

    return (
        <div className="section" id="contact">

            <h2>Contact me</h2>

            <p>
                If you would like to work together, use the form below and I will reply by email.
            </p>

            <p>Email: <b>tpraveen2200@gmail.com</b></p>

            {status === "success" && (
                <p className="formFeedback formFeedbackSuccess" role="status">
                    Message sent. I will get back to you soon.
                </p>
            )}

            {errorMessage && (
                <p className="formFeedback formFeedbackError" role="alert">
                    {errorMessage}
                </p>
            )}

            <form ref={form} onSubmit={sendEmail} className="contact">

                <input
                    type="text"
                    name="user_name"
                    placeholder="Your name"
                    required
                />

                <input
                    type="email"
                    name="user_email"
                    placeholder="Your email"
                    required
                />

                <textarea
                    name="message"
                    rows={6}
                    placeholder="Your message"
                    required
                />

                <button
                    type="submit"
                    className="primary"
                    disabled={status === "sending"}
                >
                    {status === "sending" ? "Sending…" : "Send message"}
                </button>

            </form>

        </div>
    );
}

export default Contact;
