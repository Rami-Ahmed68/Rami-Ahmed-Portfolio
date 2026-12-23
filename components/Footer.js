import bio from "@/data/bio.json";

export default function Footer() {
  return (
    <footer className="footer">
      © {new Date().getFullYear()} {bio.name} — All rights reserved.
    </footer>
  );
}
