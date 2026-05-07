export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <a href="#" className="flex items-center gap-2 font-display font-bold text-lg">
            <span className="w-9 h-9 rounded-xl bg-gradient-primary flex items-center justify-center text-primary-foreground">
              <i className="fa-solid fa-wheelchair-move" />
            </span>
            AFly<span className="text-gradient-primary">bear</span>
          </a>
          <p className="mt-4 text-sm text-muted-foreground max-w-xs">
            Premium electric wheelchairs and mobility solutions for everyday independence — by TCH Medical Pvt. Ltd.
          </p>

        </div>

        <div>
          <h4 className="font-semibold">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><a href="#features" className="hover:text-primary">Features</a></li>
            <li><a href="#product" className="hover:text-primary">Product</a></li>
            <li><a href="#why" className="hover:text-primary">Why AFlybear</a></li>
            <li><a href="#brands" className="hover:text-primary">Our Brands</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold">Shop Online</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><a href="https://tchmedical.com" target="_blank" rel="noreferrer" className="hover:text-primary">tchmedical.com</a></li>
            <li><a href="https://oxygen4india.com" target="_blank" rel="noreferrer" className="hover:text-primary">oxygen4india.com</a></li>
            <li><a href="#contact" className="hover:text-primary">Request Demo</a></li>
            <li><a href="#contact" className="hover:text-primary">Find a Dealer</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold">Contact</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li className="flex gap-2"><i className="fa-solid fa-location-dot text-primary mt-1" /> Aya Nagar, New Delhi 110047</li>
            <li className="flex gap-2"><i className="fa-solid fa-phone text-primary mt-1" /> +91 8686864336</li>
            <li className="flex gap-2"><i className="fa-solid fa-envelope text-primary mt-1" /> Cbrhealthcaregroup@gmail.com</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} AFlybear by TCH Medical Pvt. Ltd. All rights reserved.
      </div>
    </footer>
  );
}
