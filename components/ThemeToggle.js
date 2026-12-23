"use client";

export default function ThemeToggle() {
  const toggle = () => {
    const el = document.documentElement;
    const current = el.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    el.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch (e) {}
  };
  return (
    <button onClick={toggle} aria-label="Toggle theme" className="theme-toggle">
      <span className="icon-sun">☀</span>
      <span className="icon-moon">☾</span>
    </button>
  );
}
