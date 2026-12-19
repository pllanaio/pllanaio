import { ContactForm } from "@/components/contact-form";
import { SectionLabel } from "@/components/interior";
import { useLocale } from "@/components/locale-provider";

export function ServiceContact({ title, text }: { title: string; text: string }) {
  const { t } = useLocale();
  return (
    <section id="kontakt" className="home-width page-section service-contact">
      <div>
        <SectionLabel>{t.contactEyebrow}</SectionLabel>
        <h2 className="page-title">{title}</h2>
        <p className="page-copy">{text}</p>
      </div>
      <ContactForm home />
    </section>
  );
}
