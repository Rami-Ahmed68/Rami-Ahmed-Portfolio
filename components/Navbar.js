"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";
import logo from "@/app/logo.png";

const links = [
  { href: "/", label: "Home" },
  { href: "/skills", label: "Skills" },
  { href: "/works", label: "Works" },
  { href: "/resume", label: "Resume" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="navbar"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <div className="nav-inner">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <Image
            src={logo}
            alt="Rami Ahmed, home"
            width={44}
            height={44}
            className="brand-logo"
          />
        </Link>
        <ul id="nav-menu" className={`nav-links ${open ? "open" : ""}`}>
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={pathname === l.href ? "active" : ""}
                onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <ThemeToggle />
          <button
            type="button"
            className="menu-toggle"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="nav-menu"
            onClick={() => setOpen(!open)}>
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>
    </nav>
  );
}
