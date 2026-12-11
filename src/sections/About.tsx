import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <h2>About</h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <p className="text-fog text-lg leading-relaxed max-w-[65ch]">
            I’m Lakshya, an AI and automation engineer at Allies Interactive.
            My work spans the model or agent, the APIs it relies on, and the
            interfaces people use to get work done.
          </p>
          <div className="flex justify-center md:justify-end">
            <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-lg border border-steel overflow-hidden bg-panel">
              <Image
                src="/Portfolio/profile.webp"
                alt="Lakshya"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 14rem, 18rem"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
