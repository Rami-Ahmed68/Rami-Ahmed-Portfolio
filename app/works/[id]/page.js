import Link from "next/link";
import { notFound } from "next/navigation";
import works from "@/data/works.json";
import details from "@/data/details.json";
import "./details.css";

const TAG_COLOR = {
  react: "blue",
  "vue.js": "blue",
  "nuxt.js": "blue",
  "next.js": "blue",
  "node.js": "teal",
  express: "teal",
  mongodb: "amber",
  redux: "purple",
  pwa: "cyan",
  "chakra ui": "blue",
};

const find = (id) => works.works.find((w) => String(w.id) === id);

export function generateStaticParams() {
  return works.works.map((w) => ({ id: String(w.id) }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const work = find(id);
  return work ? { title: work.title, description: work.description } : {};
}

export default async function ProjectPage({ params }) {
  const { id } = await params;
  const work = find(id);
  if (!work) notFound();

  const info = details[id] || {};
  const links = (work.links || []).filter((link) => link.url);
  const sections = [
    ["The problem", info.problem],
    ["My role", info.role],
    ["Result", info.result],
  ].filter(([, text]) => text);

  return (
    <div className="container">
      <Link href="/works" className="pd-back">
        Back to works
      </Link>

      <header className="page-header">
        <h1>{work.title}</h1>
        <p className="subtitle">
          {work.year}, {work.status}
        </p>
      </header>

      <p className="pd-lead">{work.description}</p>

      {sections.map(([title, text]) => (
        <section key={title} className="pd-section">
          <h2>{title}</h2>
          <p>{text}</p>
        </section>
      ))}

      {info.decisions?.length > 0 && (
        <section className="pd-section">
          <h2>Technical decisions</h2>
          <ul>
            {info.decisions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      )}

      <section className="pd-section">
        <h2>Built with</h2>
        <div className="tags">
          {(work.tags || []).map((t) => (
            <span
              key={t}
              className={`tag tag--${TAG_COLOR[t.toLowerCase()] || "default"}`}>
              {t}
            </span>
          ))}
        </div>
      </section>

      {work.images?.length > 0 && (
        <div className="pd-images">
          {work.images.map((src, i) => (
            <a key={src} href={src} target="_blank" rel="noopener noreferrer">
              <img src={src} alt={`${work.title} screenshot ${i + 1}`} />
            </a>
          ))}
        </div>
      )}

      {work.demo && (
        <dl
          style={{
            border: "1px dashed var(--border)",
            borderRadius: 8,
            padding: "0.75rem 1rem",
            margin: "0 0 1rem",
            fontSize: "0.85rem",
            overflowWrap: "anywhere",
          }}>
          <dt style={{ fontWeight: 600 }}>Demo account</dt>
          <dd>
            Email: <code>{work.demo.email}</code>
          </dd>
          <dd>
            Password: <code>{work.demo.password}</code>
          </dd>
        </dl>
      )}

      {links.length > 0 && (
        <div className="pd-links">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer">
              {link.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
