const items = [
  { name: "Dr. Anjali Mehra", role: "Rehab Specialist, Delhi", text: "AFlybear has transformed how my patients regain independence. The build quality is on par with global brands." },
  { name: "James O'Connor", role: "User, London", text: "I cross the city daily on my AFlybear. Quiet, smooth, and the battery still lasts after a year of heavy use." },
  { name: "Priya Raman", role: "Caregiver, Bengaluru", text: "Setup at home was effortless and the support team is just a call away. Truly a premium experience." },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="aos aos-up text-sm font-semibold text-primary uppercase tracking-widest">Testimonials</p>
          <h2 className="aos aos-up mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold" data-delay="80">
            What Our <span className="text-gradient-primary">Users Say</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <div key={t.name} className="aos aos-up glass rounded-2xl p-7 shadow-soft hover:shadow-elegant hover:-translate-y-1 transition-all" data-delay={i * 100}>
              <div className="flex gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, k) => <i key={k} className="fa-solid fa-star" />)}
              </div>
              <p className="mt-4 text-foreground/80 leading-relaxed">"{t.text}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-gradient-primary text-primary-foreground flex items-center justify-center font-semibold">
                  {t.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                </div>
                <div>
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-sm text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
