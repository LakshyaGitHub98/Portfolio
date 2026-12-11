import CallButton from "@/components/CallButton";
import ContactForm from "@/components/ContactForm";
import ResumeExport from "@/components/ResumeExport";

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6">
        <h2>Get in touch</h2>
        <p className="mt-5 text-fog text-lg max-w-lg">
          Tell me about an engineering role, an automation project, or a workflow you want to improve.
        </p>
        <ContactForm />
        <noscript>
          <style>{".contact-form { display: none; }"}</style>
          <p className="mt-5 text-fog">Use the call link to get in touch.</p>
        </noscript>
        <div className="mt-8 flex flex-wrap items-start gap-3">
          <CallButton />
          <ResumeExport />
        </div>
      </div>
    </section>
  );
}
