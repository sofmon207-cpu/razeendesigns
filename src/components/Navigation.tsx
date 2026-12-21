import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

const links = [
  ["Home", "/#home"], ["My Work", "/my-work"], ["About", "/#about"],
  ["Services", "/#services"], ["Contact", "/#contact"],
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const { hash, pathname, key } = useLocation();

  useEffect(() => {
    setOpen(false);
    const section = document.getElementById(hash.slice(1));
    if (section) section.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
    const isWork = pathname.replace(/\/$/, "") === "/my-work";
    const url = "https://razeendesigns.vercel.app/" + (isWork ? "my-work" : "");
    const description = isWork
      ? "Browse Syed Shah Razeen’s YouTube thumbnails, gaming logos, stream graphics, posters, mockups and mobile app designs."
      : "Explore Syed Shah Razeen’s gaming thumbnails, custom logos, posters and brand design.";
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", url);
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", url);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", isWork ? "My Work | Razeen Designs" : "Razeen Designs");
    document.querySelectorAll('meta[name="description"], meta[property="og:description"]').forEach(meta => meta.setAttribute("content", description));
    document.title = isWork ? "My Work | Razeen Designs" : "Razeen Designs | Graphic & Thumbnail Designer";
  }, [hash, pathname, key]);

  return (
    <nav aria-label="Main" onKeyDown={e => { if (e.key === "Escape") setOpen(false); }}
      className="fixed inset-x-0 top-0 z-50 bg-background/95 backdrop-blur-lg">
      <div className="h-20 flex justify-between items-center max-w-7xl mx-auto lg:px-12 px-6">
        <Link to="/#home" className="font-display font-bold text-lg">Razeen<span className="text-primary">.</span></Link>
        <button className="md:hidden p-2" aria-expanded={open} aria-controls="main-links"
          aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <div id="main-links" className={`${open ? "flex" : "hidden"} absolute top-full left-0 right-0 max-h-[calc(100dvh-5rem)] overflow-auto bg-background p-6 flex-col gap-5 md:static md:flex md:flex-row md:items-center md:gap-8 md:overflow-visible md:bg-transparent md:p-0`}>
          {links.map(([text, to]) => (
            <Link key={to} to={to} onClick={() => setOpen(false)}
              className="text-foreground/80 hover:text-primary md:text-sm">{text}</Link>
          ))}
          <Button asChild variant="hero" size="sm">
            <Link to="/#contact" onClick={() => setOpen(false)}>Hire Me</Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}
