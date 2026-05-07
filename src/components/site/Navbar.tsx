import { useState } from "react";

const links = [
  { href: "#features", label: "Features" },
  { href: "#product", label: "Product" },
  { href: "#why", label: "Why Choose AFlybear" },
  { href: "#brands", label: "Our Brands" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-3">
        <nav className="glass shadow-soft rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 font-display font-bold text-lg">
            <span className="w-9 h-9 rounded-xl bg-gradient-primary flex items-center justify-center text-primary-foreground shadow-soft">
              <i className="fa-solid fa-wheelchair-move" />
            </span>
            <span className="text-foreground">AFly<span className="text-gradient-primary">bear</span></span>
          </a>
          <ul className="hidden lg:flex items-center gap-7 text-sm font-medium text-muted-foreground">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-foreground transition-colors">{l.label}</a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-2 bg-gradient-primary text-primary-foreground px-5 py-2.5 rounded-xl text-sm font-semibold shadow-soft hover:shadow-elegant hover:-translate-y-0.5 transition-all"
            >
              <i className="fa-solid fa-calendar-check" /> Request Demo
            </a>
            <button
              aria-label="Menu"
              onClick={() => setOpen(!open)}
              className="lg:hidden w-10 h-10 rounded-xl bg-secondary text-foreground flex items-center justify-center"
            >
              <i className={`fa-solid ${open ? "fa-xmark" : "fa-bars"}`} />
            </button>
          </div>
        </nav>
        {open && (
          <div className="lg:hidden glass mt-2 rounded-2xl p-4 shadow-soft">
            <ul className="flex flex-col gap-3 text-sm font-medium">
              {links.map((l) => (
                <li key={l.href}>
                  <a onClick={() => setOpen(false)} href={l.href} className="block py-1.5 text-foreground">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
