import Button from "@/components/Button";

export default function Hero() {
  return (
    <section id="hero" className="story-intro">
      <p className="eyebrow">AI &amp; Automation Engineer</p>
      <h1>Lakshya</h1>
      <p className="hero-statement">I build software that takes repetitive work off your hands.</p>
      <p className="text-fog max-w-md">I work across AI agents, workflow automation, and the backend systems that bring them into products.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button href="#projects">View selected work <span aria-hidden="true">↓</span></Button>
        <Button href="#contact" variant="secondary">Get in touch</Button>
      </div>
    </section>
  );
}
