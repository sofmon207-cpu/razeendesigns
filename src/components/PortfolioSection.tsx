import { Link } from "react-router-dom";
import { collections } from "@/work";
import WorkGrid from "./WorkGrid";

const featured = collections.flatMap(group => group.items).filter(item => item.featured);

export default function PortfolioSection() {
  return (
    <section id="work" className="px-6 lg:px-12 py-16 max-w-7xl mx-auto">
      <h2 className="text-center font-bold text-4xl md:text-6xl mb-4">My <span className="text-gradient">Work</span></h2>
      <p className="text-center text-muted-foreground mb-9">Four gaming thumbnails and two mascot logos. Open Minecraft to compare the artwork and final thumbnail.</p>
      <WorkGrid items={featured} category="Featured" />
      <div className="mt-10 text-center">
        <Link className="inline-block rounded-lg bg-primary text-primary-foreground font-bold px-6 py-3" to="/my-work">View all work</Link>
      </div>
    </section>
  );
}
