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
    if (section) section.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: "instant" });
    document.title = pathname === "/my-work" ? "My Work | Razeen Designs" : "Razeen Designs | Graphic & Thumbnail Designer";
  }, [hash, pathname, key]);

  return (
    <nav aria-label="Main" onKeyDown={e => { if (e.key === "Escape") setOpen(false); }}
      className="fixed inset-x-0 top-0 z-50 bg-background/95 backdrop-blur-lg">
      <div className="h-20 flex justify-end items-center md:justify-center px-6">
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
