export default function Contact() {
  const emailHref = [
    "https://",
    "mail",
    "about:sanitized"
  ].join("");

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
          href={emailHref}
          target="_blank"
          rel="noreferrer"
        >
          <h3>Email</h3>
          <p>abdulmharis1@gmail.com</p>
        </a>

        <a
          className="info-card contact-card"
          href="https://linkedin.com"
          target="_blank"
          rel="noreferrer"
        >
          <h3>LinkedIn</h3>
          <p>https://linkedin.com</p>
        </a>

        <a
          className="info-card contact-card"
          href="https://github.com"
          target="_blank"
          rel="noreferrer"
        >
          <h3>GitHub</h3>
          <p>https://github.com</p>
        </a>
      </div>
    </section>
  );
}
