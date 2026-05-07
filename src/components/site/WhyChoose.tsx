import wheelchair from "@/assets/wheelchair-hero.png";

const items = [
  { icon: "fa-hospital", title: "Hospital-Grade Quality", desc: "Built to clinical standards used in leading medical centers." },
  { icon: "fa-truck-fast", title: "Doorstep Service", desc: "On-site setup, demo, and maintenance across 200+ cities." },
  { icon: "fa-credit-card", title: "Flexible EMI Options", desc: "0% interest plans starting from 6 to 24 months." },
  { icon: "fa-rotate", title: "Trade-In Programme", desc: "Upgrade your old chair and save up to 25% on a new AFlybear." },
];

export function WhyChoose() {
  return (
    <section id="why" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div className="aos aos-right relative" id="product">
          <div className="absolute inset-0 bg-gradient-primary opacity-15 blur-3xl rounded-full" />
          <div className="relative glass rounded-3xl p-8 shadow-elegant">
            <img src={wheelchair} alt="AFlybear wheelchair model" loading="lazy" width={1024} height={1024} className="w-full" />
            <div className="absolute -bottom-4 -right-4 bg-card rounded-2xl shadow-elegant px-5 py-3 flex items-center gap-3">
              <i className="fa-solid fa-star text-amber-400" />
              <span className="font-semibold">4.9 / 5 rating</span>
            </div>
          </div>
        </div>
        <div>
          <p className="aos aos-up text-sm font-semibold text-primary uppercase tracking-widest">Why AFlybear</p>
          <h2 className="aos aos-up mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold" data-delay="80">
            Trusted by <span className="text-gradient-primary">5,000+ users</span> worldwide
          </h2>
          <p className="aos aos-up mt-4 text-muted-foreground max-w-lg" data-delay="160">
            From clinicians to caregivers, AFlybear is the mobility brand chosen for its safety, longevity, and human-first design.
          </p>
          <div className="mt-8 grid sm:grid-cols-2 gap-4">
            {items.map((it, i) => (
              <div key={it.title} className="aos aos-up bg-card rounded-2xl p-6 shadow-soft border border-border/60 hover:border-primary/40 hover:-translate-y-0.5 transition-all" data-delay={i * 80}>
                <div className="w-12 h-12 rounded-xl bg-secondary text-primary flex items-center justify-center text-lg">
                  <i className={`fa-solid ${it.icon}`} />
                </div>
                <h3 className="mt-4 font-semibold text-lg">{it.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{it.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
