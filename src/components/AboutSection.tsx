import { Link } from "react-router-dom";

export default function AboutSection() {
  return (
    <section id="about" className="section-padding bg-secondary/30">
      <div className="max-w-5xl mx-auto grid md:grid-cols-[2fr_3fr] gap-8 items-start">
        <div>
          <p className="text-primary text-sm tracking-widest uppercase">About me</p>
          <h2 className="font-bold text-4xl md:text-5xl mt-4">Syed Shah Razeen</h2>
          <p className="text-muted-foreground mt-4">Pakistan · Available worldwide</p>
        </div>
        <div className="space-y-5 text-lg text-muted-foreground leading-relaxed">
          <p>I’m a freelance graphic designer who loves the storytelling side of gaming. For a thumbnail, my first question is simple. What’s the one moment that would make me want to watch the video?</p>
          <p>That might be a jump over lava or the last point of health in a final duel. For a channel logo, I think about what viewers will recognise when the artwork shrinks to a tiny profile picture.</p>
          <Link className="inline-block text-primary underline underline-offset-4" to="/#contact">Tell me about your project</Link>
        </div>
      </div>
    </section>
  );
}
