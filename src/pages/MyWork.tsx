import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import WorkGrid from "@/components/WorkGrid";
import { collections } from "@/work";
import { Link } from "react-router-dom";

const slug = (name: string) => name.toLowerCase().replace(/ /g, "-");

export default function MyWork() {
  return <>
    <Navigation />
    <main className="max-w-7xl mx-auto px-6 lg:px-12 pt-32 pb-16">
      <h1 className="text-center font-hero text-7xl md:text-9xl">My Work</h1>
      <nav aria-label="Work categories" className="flex flex-wrap justify-center gap-2 mt-6">
        {collections.map(({ name }) => <Link key={name} to={"#" + slug(name)}
          className="rounded-full border border-border py-2 px-4 text-sm hover:border-primary hover:text-primary">{name}</Link>)}
      </nav>
      {collections.map(({ name, items }) => (
        <section className="mt-16 scroll-mt-24" id={slug(name)} key={name}>
          <h2 className="font-bold text-2xl md:text-4xl mb-6">{name}</h2>
          <WorkGrid items={items} category={name} />
        </section>
      ))}
      <div className="text-center mt-16"><Link to="/#contact" className="text-primary underline underline-offset-4">Discuss a project</Link></div>
    </main>
    <Footer />
    <ScrollToTop />
  </>;
}
