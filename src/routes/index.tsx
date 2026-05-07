import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Models } from "@/components/site/Models";
import { Features } from "@/components/site/Features";
import { WhyChoose } from "@/components/site/WhyChoose";
import { Brands } from "@/components/site/Brands";
import { Testimonials } from "@/components/site/Testimonials";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { useAOS } from "@/hooks/use-aos";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "AFlybear — Premium Electric Wheelchairs & Mobility Solutions" },
      { name: "description", content: "AFlybear delivers intelligent electric wheelchairs with premium comfort, 30km range, and global support. By TCH Medical Pvt. Ltd." },
      { name: "keywords", content: "electric wheelchair, mobility, AFlybear, TCH Medical, healthcare, wheelchair India" },
      { property: "og:title", content: "AFlybear — Freedom in Every Direction" },
      { property: "og:description", content: "Premium electric wheelchairs and mobility solutions for everyday independence." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://aflybear.org" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "AFlybear — Premium Electric Wheelchairs" },
      { name: "twitter:description", content: "Intelligent mobility, premium comfort, global shipping." },
    ],
    links: [
      { rel: "canonical", href: "https://aflybear.org" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" },
      { rel: "stylesheet", href: "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" },
    ],
  }),
});

function Index() {
  useAOS();
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />
      <Hero />
      <Models />
      <Features />
      <WhyChoose />
      <Brands />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
