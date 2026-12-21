import { Link } from "react-router-dom";
import { collections } from "@/work";
import WorkGrid from "./WorkGrid";

const featured = collections.flatMap(group => group.items.slice(0, 2)).slice(0, 6);

export default function PortfolioSection() {
  return (
    <section id="work" className="section-padding max-w-7xl mx-auto">
      <h2 className="text-center font-bold text-4xl md:text-6xl mb-10">Selected <span className="text-gradient">Works</span></h2>
      <WorkGrid items={featured} category="Featured" />
      <div className="mt-10 text-center">
        <Link className="inline-block rounded-lg bg-primary text-primary-foreground font-bold px-6 py-3" to="/my-work">View all work</Link>
      </div>
    </section>
  );
}
