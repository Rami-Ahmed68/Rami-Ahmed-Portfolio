import skills from "@/data/skills.json";
import "./skills.css";

export default function SkillsPage() {
  return (
    <div className="container">
      <header className="page-header">
        <h1>Skills</h1>
        <p className="subtitle">
          The tools, technologies, and concepts I work with
        </p>
      </header>

      <div className="sk-key">
        <span className="sk-chip sk-chip--done">
          <span aria-hidden="true">✓</span>
          Learned
        </span>
        <span className="sk-chip sk-chip--todo">
          <span aria-hidden="true">○</span>
          Learning
        </span>
      </div>

      {skills.categories.map((cat) => (
        <section key={cat.name} className="sk-row">
          <h2>{cat.name}</h2>
          <ul>
            {cat.items.map((item) => (
              <li
                key={item.name}
                className={`sk-chip ${item.checked ? "sk-chip--done" : "sk-chip--todo"}`}>
                <span aria-hidden="true">{item.checked ? "✓" : "○"}</span>
                {item.name}
                <span className="sk-hidden">
                  {item.checked ? "(learned)" : "(learning)"}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
