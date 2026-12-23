import Link from "next/link";
import works from "@/data/works.json";
import "./works.css";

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

const STATUS_TYPES = ["live", "progress", "legacy"];

export default function WorksPage() {
  return (
    <div className="container">
      <header className="page-header">
        <h1>Works</h1>
        <p className="subtitle">Selected projects I&apos;ve built</p>
      </header>

      <div className="wk-grid">
        {works.works.map((w, index) => {
          const type = STATUS_TYPES.includes(w.statusType)
            ? w.statusType
            : "live";
          const [cover, ...shots] = w.images || [];
          const links = (w.links || []).filter((link) => link.url);

          return (
            <article
              key={w.id}
              className={`wk-card wk-card--${type} ${index === 0 ? "wk-card--featured" : ""}`}>
              <div className="wk-media">
                {cover ? (
                  <img
                    src={cover}
                    alt={`${w.title} screenshot`}
                    className="wk-cover"
                    loading="lazy"
                  />
                ) : (
                  <span className="wk-placeholder" aria-hidden="true">
                    {w.title.charAt(0)}
                  </span>
                )}
                {w.status && (
                  <span className={`status status--${type} wk-status`}>
                    {w.status}
                  </span>
                )}
              </div>

              <div className="wk-body">
                {shots.length > 0 && (
                  <div className="wk-shots">
                    {shots.map((img, i) => (
                      <img
                        key={img}
                        src={img}
                        alt={`${w.title} screenshot ${i + 2}`}
                        className="wk-shot"
                        loading="lazy"
                      />
                    ))}
                  </div>
                )}

                <div className="wk-head">
                  <h2>{w.title}</h2>
                  {w.year && <span className="year-badge">{w.year}</span>}
                </div>

                <p className="wk-desc">{w.description}</p>

                <div className="tags">
                  {(w.tags || []).map((t) => (
                    <span
                      key={t}
                      className={`tag tag--${TAG_COLOR[t.toLowerCase()] || "default"}`}>
                      {t}
                    </span>
                  ))}
                </div>

                {w.demo && (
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
                      Email: <code>{w.demo.email}</code>
                    </dd>
                    <dd>
                      Password: <code>{w.demo.password}</code>
                    </dd>
                  </dl>
                )}

                <div className="wk-links">
                  <Link href={`/works/${w.id}`} className="wk-link">
                    Details
                  </Link>
                  {links.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`wk-link ${link.type === "web" ? "wk-link--primary" : ""}`}>
                      {link.label} ↗
                    </a>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="status-legend" aria-label="Status color legend">
        <span className="legend-item legend-item--live">Live</span>
        <span className="legend-item legend-item--progress">In Progress</span>
        <span className="legend-item legend-item--legacy">Legacy</span>
      </div>
    </div>
  );
}
