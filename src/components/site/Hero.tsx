import wheelchair from "@/assets/wheelchair-hero.png";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-gradient-hero">
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-sky/30 blur-3xl animate-blob" />
      <div className="absolute top-40 -right-24 w-[500px] h-[500px] rounded-full bg-teal/20 blur-3xl animate-blob" style={{ animationDelay: "3s" }} />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="aos aos-up inline-flex items-center gap-2 glass px-4 py-1.5 rounded-full text-xs font-medium text-foreground/80 mb-6">
            <span className="w-2 h-2 rounded-full bg-whatsapp animate-pulse" />
            Trusted globally · 5,000+ riders
          </div>
          <h1 className="aos aos-up text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] text-foreground" data-delay="80">
            Freedom in <span className="text-gradient-primary">Every Direction</span>
          </h1>
          <p className="aos aos-up mt-6 text-lg text-muted-foreground max-w-xl" data-delay="160">
            AFlybear electric wheelchairs deliver intelligent mobility, premium comfort, and reliable performance for everyday independence.
          </p>

          <div className="aos aos-up mt-8 flex flex-wrap gap-3" data-delay="240">
            <a href="#models" className="inline-flex items-center gap-2 bg-gradient-primary text-primary-foreground px-6 py-3.5 rounded-xl font-semibold shadow-elegant hover:-translate-y-0.5 hover:shadow-glow transition-all">
              <i className="fa-solid fa-bolt" /> Explore Models
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 bg-card text-foreground px-6 py-3.5 rounded-xl font-semibold shadow-soft border border-border hover:border-primary/40 transition-all">
              <i className="fa-regular fa-calendar" /> Book a Demo
            </a>
          </div>

          <div className="aos aos-up mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground" data-delay="320">
            <span className="inline-flex items-center gap-2"><i className="fa-solid fa-shield-halved text-primary" /> FDA Approved</span>
            <span className="inline-flex items-center gap-2"><i className="fa-solid fa-award text-primary" /> 2-Year Warranty</span>
            <span className="inline-flex items-center gap-2"><i className="fa-solid fa-globe text-primary" /> Global Shipping</span>
          </div>

          <div className="aos aos-up mt-10 grid grid-cols-2 gap-4 max-w-md" data-delay="400">
            <div className="glass rounded-2xl p-5 shadow-soft">
              <div className="text-3xl font-bold text-gradient-primary">30km</div>
              <div className="text-sm text-muted-foreground mt-1">Battery Range</div>
            </div>
            <div className="glass rounded-2xl p-5 shadow-soft">
              <div className="text-3xl font-bold text-gradient-primary">120kg</div>
              <div className="text-sm text-muted-foreground mt-1">Load Capacity</div>
            </div>
          </div>
        </div>

        <div className="aos aos-left relative">
          <div className="absolute inset-0 bg-gradient-primary opacity-20 blur-3xl rounded-full" />
          <img
            src={wheelchair}
            alt="AFlybear premium electric wheelchair"
            width={1024}
            height={1024}
            className="relative w-full max-w-xl mx-auto animate-float drop-shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}
