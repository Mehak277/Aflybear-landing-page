const models = [
  {
    tag: "STANDARD",
    name: "Flybear F1",
    desc: "Ideal for indoor and flat-surface daily use. Compact, lightweight, easy to manoeuvre.",
    specs: ["20 km range", "100 kg capacity", "5.5 km/h speed", "Foldable frame"],
    price: "₹55,000",
    cta: "Enquire Now",
    featured: false,
  },
  {
    tag: "PRO",
    name: "Flybear F2 Pro",
    desc: "Perfect for both indoor and outdoor use with dual motors, smart joystick, and app connectivity.",
    specs: ["30 km range", "120 kg capacity", "6 km/h speed", "App + Joystick", "Anti-tip system"],
    price: "₹85,000",
    cta: "Get This Model",
    featured: true,
  },
  {
    tag: "HEAVY DUTY",
    name: "Flybear FX All-Terrain",
    desc: "Built for rough terrain, slopes, and long distances. Maximum comfort with hospital-grade build.",
    specs: ["40 km range", "150 kg capacity", "7 km/h speed", "All-terrain tyres", "GPS tracking"],
    price: "₹1,20,000",
    cta: "Enquire Now",
    featured: false,
  },
];

export function Models() {
  return (
    <section id="models" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-sky/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="aos aos-up inline-block px-4 py-1.5 rounded-full bg-secondary text-primary text-xs font-semibold tracking-widest">
            MODELS
          </span>
          <h2 className="aos aos-up mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold" data-delay="80">
            Choose Your <span className="text-gradient-primary">Flybear</span>
          </h2>
          <p className="aos aos-up mt-3 text-muted-foreground" data-delay="160">
            Three models engineered for different lifestyles and needs.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {models.map((m, i) => (
            <div
              key={m.name}
              className={`aos aos-up relative flex flex-col rounded-3xl p-7 border transition-all hover:-translate-y-1 ${
                m.featured
                  ? "bg-gradient-primary text-primary-foreground border-transparent shadow-elegant md:scale-105"
                  : "bg-card border-border/60 shadow-soft hover:shadow-elegant hover:border-primary/40"
              }`}
              data-delay={i * 100}
            >
              {m.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-card text-primary text-xs font-bold px-4 py-1.5 rounded-full shadow-soft border border-border">
                  <i className="fa-solid fa-star mr-1" /> MOST POPULAR
                </div>
              )}

              <div
                className={`inline-flex self-start px-4 py-1.5 rounded-full text-xs font-bold tracking-widest ${
                  m.featured ? "bg-white/20 text-white" : "bg-secondary text-primary"
                }`}
              >
                {m.tag}
              </div>

              <h3 className={`mt-5 text-2xl font-bold ${m.featured ? "text-white" : "text-foreground"}`}>
                {m.name}
              </h3>
              <p className={`mt-2 text-sm ${m.featured ? "text-white/85" : "text-muted-foreground"}`}>
                {m.desc}
              </p>

              <ul className="mt-6 space-y-2.5 flex-1">
                {m.specs.map((s) => (
                  <li key={s} className="flex items-center gap-2.5 text-sm">
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                        m.featured ? "bg-white/25 text-white" : "bg-primary/15 text-primary"
                      }`}
                    >
                      <i className="fa-solid fa-check" />
                    </span>
                    <span className={m.featured ? "text-white/95" : "text-foreground/85"}>{s}</span>
                  </li>
                ))}
              </ul>

              <div className={`mt-7 text-3xl font-bold ${m.featured ? "text-white" : "text-gradient-primary"}`}>
                {m.price}
              </div>

              <a
                href="#contact"
                className={`mt-5 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold transition-all hover:-translate-y-0.5 ${
                  m.featured
                    ? "bg-white text-primary shadow-soft hover:shadow-elegant"
                    : "border-2 border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground"
                }`}
              >
                {m.cta} <i className="fa-solid fa-arrow-right" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
