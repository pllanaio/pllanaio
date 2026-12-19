import type { Locale } from "./i18n";

export const offerMessageCopy = {
  de: {
    messageOptional: "Optional: Ergänzen Sie Ihre Wünsche oder Fragen. Die ausgewählten Leistungen werden automatisch mitgesendet.",
    messageIndividual: "Beschreiben Sie kurz Ihr Vorhaben, zum Beispiel eine Anwendung oder einen Shopify-Shop mit gewünschter Pflege.",
  },
  en: {
    messageOptional: "Optional: add your wishes or questions. Selected services are included automatically.",
    messageIndividual: "Briefly describe your project, such as an application or a Shopify shop and the support you need.",
  },
  sq: {
    messageOptional: "Opsionale: shtoni dëshirat ose pyetjet tuaja. Shërbimet e zgjedhura përfshihen automatikisht.",
    messageIndividual: "Përshkruani shkurt projektin tuaj, për shembull një aplikacion ose dyqan Shopify dhe mirëmbajtjen e dëshiruar.",
  },
} satisfies Record<Locale, { messageOptional: string; messageIndividual: string }>;
