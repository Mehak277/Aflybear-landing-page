const WHATSAPP_URL =
  "https://wa.me/918686864336?text=Hello%20AFlybear%20Team,%20I%E2%80%99m%20interested%20in%20your%20electric%20wheelchair%20products.%20Please%20share%20details.";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-gradient-soft">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10">
        <div className="aos aos-right">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest">Get in touch</p>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold">
            Talk to an <span className="text-gradient-primary">AFlybear specialist</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-lg">
            Reach us anytime — we usually reply on WhatsApp within minutes.
          </p>

          <div className="mt-8 space-y-4">
            <InfoRow icon="fa-location-dot" title="TCH Medical Pvt. Ltd."
              text="B, 1, Sunday Market Rd, Phase 5, Aya Nagar, New Delhi, Delhi 110047" />
            <InfoRow icon="fa-phone" title="Call us">
              <a href="tel:+918686864336" className="block hover:text-primary">+91 8686864336</a>
              <a href="tel:+919725750000" className="block hover:text-primary">+91 9725750000</a>
            </InfoRow>
            <InfoRow icon="fa-envelope" title="Email"
              text="Cbrhealthcaregroup@gmail.com" />
            <InfoRow icon="fa-clock" title="Hours">
              <div>Mon–Fri 9 AM – 6 PM</div>
              <div>Sat 9 AM – 2 PM IST</div>
              <div className="text-primary font-medium">24/7 Tech Support</div>
            </InfoRow>
          </div>
        </div>

        <form
          className="aos aos-left bg-card rounded-3xl p-8 shadow-elegant border border-border/60"
          onSubmit={(e) => {
            e.preventDefault();
            window.open(WHATSAPP_URL, "_blank", "noopener");
          }}
        >
          <h3 className="text-2xl font-bold">Send an enquiry</h3>
          <p className="text-sm text-muted-foreground mt-1">Quick reply via WhatsApp.</p>

          <div className="mt-6 space-y-4">
            <Field label="Your Name" icon="fa-user">
              <input type="text" placeholder="Jane Doe" className="w-full bg-transparent outline-none text-sm" />
            </Field>
            <Field label="Phone" icon="fa-phone">
              <input type="tel" placeholder="+91 98765 43210" className="w-full bg-transparent outline-none text-sm" />
            </Field>
            <Field label="Message" icon="fa-comment">
              <textarea rows={3} placeholder="Tell us what you're looking for..." className="w-full bg-transparent outline-none text-sm resize-none" />
            </Field>
          </div>

          <button
            type="submit"
            className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-gradient-whatsapp text-white px-6 py-4 rounded-xl font-semibold shadow-elegant hover:-translate-y-0.5 hover:shadow-glow transition-all"
          >
            <i className="fa-brands fa-whatsapp text-xl" />
            Chat on WhatsApp
          </button>
          <p className="mt-3 text-xs text-muted-foreground text-center">
            Opens WhatsApp chat with our team instantly.
          </p>
        </form>
      </div>
    </section>
  );
}

function InfoRow({ icon, title, text, children }: { icon: string; title: string; text?: string; children?: React.ReactNode }) {
  return (
    <div className="flex gap-4">
      <div className="w-11 h-11 shrink-0 rounded-xl bg-secondary text-primary flex items-center justify-center">
        <i className={`fa-solid ${icon}`} />
      </div>
      <div className="text-sm">
        <div className="font-semibold text-foreground">{title}</div>
        <div className="text-muted-foreground">{text}{children}</div>
      </div>
    </div>
  );
}

function Field({ label, icon, children }: { label: string; icon: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      <div className="mt-1 flex items-center gap-3 px-4 py-3 rounded-xl bg-secondary/60 border border-border focus-within:border-primary/50 transition-colors">
        <i className={`fa-solid ${icon} text-primary`} />
        {children}
      </div>
    </label>
  );
}
