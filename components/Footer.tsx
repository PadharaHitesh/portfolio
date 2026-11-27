import { person } from "@/content/resume";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <span>© {new Date().getFullYear()} {person.name}</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
