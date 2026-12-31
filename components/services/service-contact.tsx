import { DeferredContactForm } from "@/components/deferred-contact-form";

export function ServiceContact({ title, text }: { title: string; text: string }) {
  return (
    <section id="kontakt" className="home-width page-section service-contact">
      <div>
        <h2 className="page-title">{title}</h2>
        <p className="page-copy">{text}</p>
      </div>
      <DeferredContactForm title={title} />
    </section>
  );
}
