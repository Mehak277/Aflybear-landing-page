const brands = [
  {
    name: "TCH Medical",
    url: "https://tchmedical.com",
    icon: "fa-briefcase-medical",
    tagline: "India's trusted medical equipment partner",
    items: ["Medical products", "Hospital beds", "Wheelchairs", "Mobility aids", "Pan-India delivery"],
    accent: "from-teal to-sky",
  },
  {
    name: "Oxygen4India",
    url: "https://oxygen4india.com",
    icon: "fa-lungs",
    tagline: "Respiratory care, delivered home",
    items: ["Oxygen concentrators", "Respiratory care", "Home healthcare solutions", "24/7 support"],
    accent: "from-sky to-teal",
  },
];

export function Brands() {
  return (
    <section id="brands" className="py-24 bg-gradient-soft">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="aos aos-up text-sm font-semibold text-primary uppercase tracking-widest">Our Brands</p>
          <h2 className="aos aos-up mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold" data-delay="80">
            Part of a <span className="text-gradient-primary">healthcare family</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {brands.map((b, i) => (
            <div key={b.name} className="aos aos-up relative bg-card rounded-3xl p-8 shadow-soft border border-border/60 overflow-hidden hover:shadow-elegant hover:-translate-y-1 transition-all" data-delay={i * 100}>
              <div className={`absolute -top-20 -right-20 w-64 h-64 rounded-full bg-gradient-to-br ${b.accent} opacity-20 blur-3xl`} />
              <div className="relative">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-primary text-primary-foreground flex items-center justify-center text-xl shadow-soft">
                    <i className={`fa-solid ${b.icon}`} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">{b.name}</h3>
                    <p className="text-sm text-muted-foreground">{b.tagline}</p>
                  </div>
                </div>
                <ul className="mt-6 grid sm:grid-cols-2 gap-2 text-sm text-foreground/80">
                  {b.items.map((it) => (
                    <li key={it} className="flex items-center gap-2">
                      <i className="fa-solid fa-circle-check text-primary" /> {it}
                    </li>
                  ))}
                </ul>
                <a href={b.url} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 bg-gradient-primary text-primary-foreground px-5 py-3 rounded-xl font-semibold shadow-soft hover:shadow-elegant hover:-translate-y-0.5 transition-all">
                  <i className="fa-solid fa-arrow-up-right-from-square" /> Visit Official Store
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
