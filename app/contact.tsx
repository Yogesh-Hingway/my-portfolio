"use client";

import { useState, type FormEvent } from "react";

const address = "yogeshhingway3721@gmail.com";

export function CopyEmail() {
  const [label, setLabel] = useState("Copy address");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setLabel("Copied");
    } catch {
      setLabel("Couldn’t copy, please select it");
    }
    window.setTimeout(() => setLabel("Copy address"), 2500);
  };

  return (
    <p className="address">
      <a href={`mailto:${address}`}>{address}</a>
      <button type="button" onClick={copy} aria-live="polite">
        {label}
      </button>
    </p>
  );
}

export function ContactForm() {
  const [notice, setNotice] = useState("");
  const [failed, setFailed] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setIsSending(true);
    setFailed(false);
    setNotice("Sending your message...");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
          website: formData.get("website"),
        }),
      });
      const result: unknown = await response.json();
      if (!response.ok) {
        const errorMessage =
          typeof result === "object" &&
          result !== null &&
          "error" in result &&
          typeof result.error === "string"
            ? result.error
            : "Your message could not be sent. Please try again.";
        throw new Error(errorMessage);
      }

      form.reset();
      setNotice("Thanks! Your message has been sent.");
    } catch (error) {
      setNotice(
        error instanceof Error
          ? error.message
          : "Your message could not be sent. Please try again.",
      );
      setFailed(true);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>
        Your name
        <input name="name" autoComplete="name" maxLength={100} required />
      </label>
      <label>
        Your email
        <input name="email" type="email" autoComplete="email" maxLength={254} required />
      </label>
      <label>
        Message
        <textarea name="message" rows={5} maxLength={5000} required />
      </label>
      <div className="sr-only" aria-hidden="true">
        <label>
          Leave this field blank
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <button className="button" type="submit" disabled={isSending}>
        {isSending ? "Sending..." : "Send message"}
      </button>
      <p className="form-note" role={failed ? "alert" : "status"}>
        {notice}
      </p>
    </form>
  );
}
