import Link from "next/link";
import bio from "@/data/bio.json";
import "./home.css";

const EXPERTISE = [
  ["Front end", ["Vue.js", "Nuxt.js", "React.js", "Next.js", "PWA"]],
  ["Back end", ["Node.js", "Express.js", "MongoDB", "RESTful APIs"]],
  ["Security", ["Input validation", "XSS protection", "Injection prevention"]],
];

export default function Home() {
  return (
    <div className="container">
      <section className="home">
        <h1 className="home-name">{bio.name}</h1>
        <p className="home-role">{bio.title}</p>
        {bio.available && (
          <p className="home-status">
            <span className="home-dot" aria-hidden="true" />
            {bio.availabilityText}
          </p>
        )}
        <p className="home-bio">{bio.bio}</p>

        <div className="home-actions">
          <Link href="/works" className="home-button home-button--primary">
            View my work
          </Link>
          <a href={`mailto:${bio.email}`} className="home-button">
            Email me
          </a>
        </div>

        <dl className="home-details">
          {EXPERTISE.map(([label, items]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd className="home-chips">
                {items.map((item) => (
                  <span key={item} className="home-chip">
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
          <div>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${bio.email}`}>{bio.email}</a>
            </dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd>
              <a href={`tel:${bio.phone.replace(/\s/g, "")}`}>{bio.phone}</a>
            </dd>
          </div>
          <div>
            <dt>Location</dt>
            <dd>{bio.location}</dd>
          </div>
          <div>
            <dt>Profiles</dt>
            <dd className="home-socials">
              {bio.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer">
                  {s.label}
                </a>
              ))}
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
