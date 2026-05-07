const features = [
  { icon: "fa-gears", title: "Dual Motor Drive", desc: "Powerful twin motors for smooth acceleration on any terrain." },
  { icon: "fa-battery-full", title: "Long-Life Battery", desc: "High-density lithium pack engineered for 30+ km daily range." },
  { icon: "fa-mobile-screen", title: "Smart App Control", desc: "Track, lock, and tune your ride from the AFlybear app." },
  { icon: "fa-shield-heart", title: "Anti-Tip Safety", desc: "Stability sensors and anti-tip wheels for total peace of mind." },
  { icon: "fa-couch", title: "Ergonomic Comfort", desc: "Memory foam seating with adjustable lumbar and armrests." },
  { icon: "fa-cloud-sun-rain", title: "All-Weather Ready", desc: "IP54 rated frame designed for rain, dust, and daily use." },
];

export function Features() {
  return (
    <section id="features" className="py-24 bg-gradient-soft">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <p className="aos aos-up text-sm font-semibold text-primary uppercase tracking-widest">Engineered for life</p>
          <h2 className="aos aos-up mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold" data-delay="80">
            Premium features, <span className="text-gradient-primary">effortless mobility</span>
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="aos aos-up group bg-card rounded-2xl p-7 shadow-soft border border-border/60 hover:-translate-y-1 hover:shadow-elegant hover:border-primary/40 transition-all"
              data-delay={i * 80}
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-primary text-primary-foreground flex items-center justify-center text-xl shadow-soft group-hover:scale-110 transition-transform">
                <i className={`fa-solid ${f.icon}`} />
              </div>
              <h3 className="mt-5 text-xl font-semibold">{f.title}</h3>
              <p className="mt-2 text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
