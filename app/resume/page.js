import ResumeGallery from "./ResumeGallery";

export const metadata = {
  title: "Resume | Portfolio",
  description: "View and download Rami Ahmed's resume.",
};

export default function ResumePage() {
  return (
    <main className="resume-page">
      <section className="resume-container">
        <header className="resume-header">
          <div>
            <p className="resume-label">MY EXPERIENCE</p>
            <h1>My Resume</h1>
            <p>Explore my professional background, education and experience.</p>
          </div>

          <a
            href="/assets/files/Rami-Ahmed-Resume.pdf"
            download
            className="download-btn">
            Download Resume ↓
          </a>
        </header>

        <ResumeGallery />
      </section>
    </main>
  );
}
