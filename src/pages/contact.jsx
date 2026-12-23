import { useState } from "react";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleEmailClick = () => {
    navigator.clipboard.writeText("abdulmharis1@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section className="content-page">
      <p className="eyebrow">LET'S CONNECT</p>
      <h1>Contact <span>Me</span></h1>
      <p>
        Have an opportunity or want to connect? You can reach me
        through email or my professional profiles.
      </p>

      <div className="info-grid">
        <a
          className="info-card contact-card"
          href="mailto:abdulmharis1@gmail.com"
          onClick={handleEmailClick}
        >
          <h3>Email</h3>
          <p>{copied ? "Copied to clipboard!" : "abdulmharis1@gmail.com"}</p>
        </a>

        <a
          className="info-card contact-card"
          href="https://www.linkedin.com/in/abdulharis"
          target="_blank"
          rel="noopener noreferrer"
        >
          <h3>LinkedIn</h3>
          <p>linkedin.com/in/abdulharis</p>
        </a>

        <a
          className="info-card contact-card"
          href="https://github.com/AbdulHaris786"
          target="_blank"
          rel="noopener noreferrer"
        >
          <h3>GitHub</h3>
          <p>github.com/AbdulHaris786</p>
        </a>
      </div>
    </section>
  );
}
