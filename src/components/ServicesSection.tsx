import { Link } from "react-router-dom";
import { Image, Crosshair, ArrowUpRight, MonitorPlay, Layers, Camera, Smartphone } from "lucide-react";

const services = [
  { icon: Image, title: "YouTube thumbnails", anchor: "thumbnails", detail: "Gaming challenges, clutch moments, guides and reaction videos." },
  { icon: Crosshair, title: "Logo design", anchor: "logos", detail: "Mascots, esports emblems and brand marks for profiles and merchandise." },
  { icon: MonitorPlay, title: "Stream graphics", anchor: "stream-graphics", detail: "Overlays, chat frames, alerts and matching channel panels." },
  { icon: Layers, title: "Posters and print", anchor: "posters", detail: "Film posters, product launches and commemorative artwork." },
  { icon: Camera, title: "Social media", anchor: "social-media", detail: "Product ads and campaign graphics for feeds and stories." },
  { icon: Smartphone, title: "Mobile UI", anchor: "mobile-ui", detail: "Welcome screens, sign-in flows and dashboards for mobile apps." },
];

export default function ServicesSection() {
  return (
    <section id="services" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center font-bold text-4xl md:text-6xl mb-10">Services</h2>
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {services.map(({ icon: Icon, title, detail, anchor }) => (
            <Link key={anchor} to={"/my-work#" + anchor}
              className="card-glow rounded-2xl p-6 border border-border hover:border-primary focus-visible:ring-2 ring-primary">
              <Icon className="text-primary mb-5" aria-hidden="true" />
              <h3 className="text-xl font-bold">{title} <ArrowUpRight aria-hidden="true" className="inline text-primary" /></h3>
              <p className="mt-2 text-muted-foreground">{detail}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
