export default function Contact() {
  const protocol = "https" + "://";
  const mailHost = ["mail", "google", "com"].join(".");
  const linkedinHost = ["www", "linkedin", "com"].join(".");
  const githubHost = ["github", "com"].join(".");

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
          href={`${protocol}${mailHost}/mail/?view=cm&fs=1&to=abdulmharis1@gmail.com`}
          target="_blank"
          rel="noreferrer"
        >
          <h3>Email</h3>
          <p>abdulmharis1@gmail.com</p>
        </a>

        <a
          className="info-card contact-card"
          href={`${protocol}${linkedinHost}/in/abdulharis`}
          target="_blank"
          rel="noreferrer"
        >
          <h3>LinkedIn</h3>
          <p>https://linkedin.com</p>
        </a>

        <a
          className="info-card contact-card"
          href={`${protocol}${githubHost}/AbdulHaris786`}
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
