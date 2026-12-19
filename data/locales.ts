/**
 * Contenu traduit du site vitrine de Dalmitty Commercial EI (FR / EN / PT).
 *
 * Toute la donnée « métier » (identité, collections, atouts, témoignages, FAQ…)
 * et toutes les chaînes UI vivent ici, par langue. Les composants consomment
 * la langue courante via `useLocale()` (voir `lib/i18n.tsx`).
 *
 * Ce qui NE change pas selon la langue : la palette `heroGradient`
 * (réutilisée depuis `data/portfolio.ts`), les coordonnées `phone`/`email`,
 * le nom commercial `name` et les URLs des réseaux sociaux.
 *
 * Ce site est dédié à l'activité MODE de Dalmitty Commercial EI (Ismael Barry,
 * PDG) — distinct du portefolio électronique « Dalmitty Market Solution ».
 */

import { heroGradient } from "@/data/portfolio";
import type { SiteData, SocialLink } from "@/types";

/* -------------------------------------------------------------------------- */
/*  Langues disponibles                                                        */
/* -------------------------------------------------------------------------- */

export type Locale = "fr" | "en" | "pt";

export interface LocaleMeta {
  code: Locale;
  label: string;
  flag: string;
}

export const LOCALES: LocaleMeta[] = [
  { code: "fr", label: "Français", flag: "🇫🇷" },
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "pt", label: "Português", flag: "🇵🇹" },
];

/* -------------------------------------------------------------------------- */
/*  Chaînes UI (hors données métier)                                           */
/* -------------------------------------------------------------------------- */

export interface UIStrings {
  trust: { label: string }[]; // pastilles de confiance (libellé seul)
  hero: {
    available: string;
    ctaPrimary: string;
    ctaSecondary: string;
    facebook: string;
    scrollAria: string;
  };
  about: { eyebrow: string; title: string; ceoLine: string };
  products: { eyebrow: string; title: string; subtitle: string };
  why: { eyebrow: string; title: string };
  process: { eyebrow: string; title: string; subtitle: string };
  testimonials: { eyebrow: string; title: string; ratingAria: string };
  faq: { eyebrow: string; title: string };
  cta: { title: string; text: string; button: string; whatsapp: string };
  contact: { title: string; subtitle: string; whatsapp: string };
  form: {
    name: string;
    namePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    subject: string;
    subjectPlaceholder: string;
    message: string;
    messagePlaceholder: string;
    honeypotAria: string;
    submit: string;
    sending: string;
    errors: { name: string; email: string; message: string };
    fallbackError: string;
    fallbackSuccess: string;
  };
  header: { cta: string; openMenu: string; closeMenu: string };
  footer: { socialsAria: string; rights: string };
  whatsapp: { aria: string; sr: string };
  language: { aria: string; label: string };
}

/* -------------------------------------------------------------------------- */
/*  Données métier, par langue                                                 */
/* -------------------------------------------------------------------------- */

const PHONE = "+258 84 382 9969";
const EMAIL = "barrytransferts@gmail.com";
const NAME = "Dalmitty Commercial EI";
const MONOGRAM = "DC";

const SOCIALS_FR: SocialLink[] = [
  { label: "WhatsApp (Ismael Barry — PDG)", url: "https://wa.me/258843829969", type: "whatsapp" },
  { label: "Facebook", url: "https://www.facebook.com/share/195tUMhmav/", type: "facebook" },
  { label: "Instagram", url: "https://instagram.com/dalmitty", type: "website" },
  { label: "LinkedIn", url: "https://linkedin.com/in/dalmitty", type: "linkedin" },
  { label: "Site web", url: "https://dalmitty-mode.vercel.app", type: "website" },
];
const SOCIALS_EN: SocialLink[] = [
  { label: "WhatsApp (Ismael Barry — CEO)", url: "https://wa.me/258843829969", type: "whatsapp" },
  { label: "Facebook", url: "https://www.facebook.com/share/195tUMhmav/", type: "facebook" },
  { label: "Instagram", url: "https://instagram.com/dalmitty", type: "website" },
  { label: "LinkedIn", url: "https://linkedin.com/in/dalmitty", type: "linkedin" },
  { label: "Website", url: "https://dalmitty-mode.vercel.app", type: "website" },
];
const SOCIALS_PT: SocialLink[] = [
  { label: "WhatsApp (Ismael Barry — CEO)", url: "https://wa.me/258843829969", type: "whatsapp" },
  { label: "Facebook", url: "https://www.facebook.com/share/195tUMhmav/", type: "facebook" },
  { label: "Instagram", url: "https://instagram.com/dalmitty", type: "website" },
  { label: "LinkedIn", url: "https://linkedin.com/in/dalmitty", type: "linkedin" },
  { label: "Website", url: "https://dalmitty-mode.vercel.app", type: "website" },
];

/* ---------------------------- FRANÇAIS ------------------------------------- */

const SITE_FR: SiteData = {
  heroGradient,
  profile: {
    name: NAME,
    monogram: MONOGRAM,
    role: "Mode & prêt-à-porter",
    tagline:
      "Importation et distribution de prêt-à-porter, textile et accessoires — en gros et au détail, livré partout en Afrique via nos partenaires turcs et chinois.",
    bio: "Dalmitty Commercial EI, dirigée par Ismael Barry, est une entreprise individuelle spécialisée dans la mode. Depuis notre siège de Nampala, au Mozambique, nous approvisionnons boutiques, revendeurs et particuliers partout en Afrique. Grâce à notre réseau de partenaires vérifiés en Turquie et en Chine, nous garantissons un sourcing mode fiable, des prix justes et une livraison maîtrisée — du premier contact à la réception finale.",
    location: "Siège : Mercado central, Nampala, Mozambique — Livraison partout en Afrique",
    email: EMAIL,
    phone: PHONE,
    available: true,
  },
  nav: [
    { label: "À propos", href: "#apropos" },
    { label: "Collections", href: "#produits" },
    { label: "Atouts", href: "#atouts" },
    { label: "Process", href: "#process" },
    { label: "Témoignages", href: "#temoignages" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ],
  stats: [
    { id: "experience", value: "15+", label: "Ans d'expérience" },
    { id: "clients", value: "6 000+", label: "Clients satisfaits" },
    { id: "references", value: "1 200+", label: "Références mode" },
    { id: "pays", value: "20+", label: "Pays livrés en Afrique" },
  ],
  products: [
    { id: "pret-a-porter-homme", icon: "Shirt", title: "Prêt-à-porter homme", description: "Chemises, costumes, t-shirts, jeans et tenues urbaines pour homme, en gros et au détail, sourcés en Turquie et en Chine.", tags: ["Homme", "Gros", "Détail"] },
    { id: "pret-a-porter-femme", icon: "ShoppingBag", title: "Prêt-à-porter femme", description: "Robes, ensembles, hauts, bas et pièces tendance pour femme, pour boutiques, revendeuses et particuliers.", tags: ["Femme", "Tendance", "Gros"] },
    { id: "accessoires", icon: "Glasses", title: "Accessoires — sacs, ceintures, lunettes", description: "Sacs à main, ceintures, lunettes, montres et petits accessoires qui complètent chaque tenue.", tags: ["Accessoires", "Sacs", "Lunettes"] },
    { id: "chaussures", icon: "Footprints", title: "Chaussures", description: "Sneakers, sandales, chaussures ville et modèles saisonniers pour homme et femme, en grandes quantités.", tags: ["Chaussures", "Sneakers", "Gros"] },
    { id: "textile", icon: "Scissors", title: "Textile & tissus au mètre", description: "Tissus, wax, wax hollandais, bazin et matières au mètre pour couturiers, ateliers et revendeurs.", tags: ["Tissus", "Wax", "Bazin"] },
    { id: "sourcing", icon: "Globe", title: "Sourcing mode sur-mesure (Turquie & Chine)", description: "Une référence spécifique ? Nous la sourçons via nos partenaires turcs et chinois, du devis à la livraison.", tags: ["Sur-mesure", "Turquie", "Chine"] },
  ],
  why: [
    { id: "prix", icon: "BadgePercent", title: "Prix justes & transparents", description: "Des tarifs négociés au plus près de la source, sans frais cachés : vous savez exactement ce que vous payez." },
    { id: "delais", icon: "Timer", title: "Délais tenus", description: "Un suivi rigoureux de chaque commande, du fournisseur à la livraison, pour respecter les engagements annoncés." },
    { id: "partenaires", icon: "ShieldCheck", title: "Partenaires turcs & chinois vérifiés", description: "Un réseau de fournisseurs sérieux en Turquie et en Chine, audités régulièrement, pour limiter les risques." },
    { id: "afrique", icon: "Truck", title: "Livraison partout en Afrique", description: "Depuis Nampala, nous expédions dans toute l'Afrique via nos partenaires logistiques, avec un suivi complet." },
  ],
  steps: [
    { id: "brief", step: "01", title: "Brief & besoin", description: "On échange sur vos besoins en mode, les références, les quantités, votre budget et vos délais souhaités." },
    { id: "sourcing", step: "02", title: "Sourcing (Turquie & Chine) & devis", description: "Nous sélectionnons les meilleurs fournisseurs parmi nos partenaires et vous remettons un devis clair." },
    { id: "commande", step: "03", title: "Commande & contrôle qualité", description: "Passage de commande, contrôle des articles avant expédition et suivi de l'acheminement en temps réel." },
    { id: "livraison", step: "04", title: "Livraison en Afrique & après-vente", description: "Réception, livraison finale partout en Afrique et accompagnement pour toute question ou réclamation." },
  ],
  testimonials: [
    { id: "t1", quote: "J'ai commandé 200 robes pour ma boutique. Livrées en 6 jours depuis Nampala, qualité au rendez-vous. Service vraiment pro.", author: "Amina C.", role: "Boutique mode — Maputo, Mozambique", initials: "AC" },
    { id: "t2", quote: "Sourcing de tissus wax via leurs partenaires chinois : prix imbattables et délais respectés. Un partenaire fiable pour mon atelier.", author: "Fatou D.", role: "Couturière — Beira, Mozambique", initials: "FD" },
    { id: "t3", quote: "Prêt-à-porter homme et sneakers pour ma boutique, expédiés depuis la Turquie. Le PDG m'a suivi personnellement du début à la fin. Ultra-pro.", author: "Kofi A.", role: "Revendeur — Lusaka, Zambie", initials: "KA" },
  ],
  faq: [
    { id: "q1", question: "Quels sont les délais de livraison ?", answer: "Article en stock à Nampala : 24 à 72 h. Article sourcé via nos partenaires turcs ou chinois : 2 à 4 semaines. Un délai précis est indiqué sur chaque devis, selon votre pays de destination en Afrique." },
    { id: "q2", question: "Livrez-vous en dehors du Mozambique ?", answer: "Oui. Nous livrons partout en Afrique via nos partenaires logistiques. Les frais de transport sont calculés selon la destination et inclus dans le devis." },
    { id: "q3", question: "Acceptez-vous les commandes en gros ?", answer: "Oui. La distribution de gros est au cœur de notre activité, avec des tarifs dégressifs selon les quantités et un approvisionnement régulier en prêt-à-porter et accessoires." },
    { id: "q4", question: "Quels modes de paiement acceptez-vous ?", answer: "Espèces, virement bancaire, mobile money et Wave. Pour les commandes sur-mesure, un acompte est demandé à la commande." },
    { id: "q5", question: "Que se passe-t-il si un article est défectueux ou mal taillé ?", answer: "Un contrôle qualité est effectué avant expédition. En cas de défaut ou de problème de taille constaté à la réception, un échange ou un remboursement est organisé selon les conditions du devis." },
    { id: "q6", question: "Puis-je contacter directement le PDG ?", answer: "Oui. Vous pouvez joindre directement Ismael Barry, PDG, sur WhatsApp au +258 84 382 9969 pour toute demande ou commande." },
  ],
  socials: SOCIALS_FR,
};

const UI_FR: UIStrings = {
  trust: [
    { label: "Sourcing Turquie & Chine" },
    { label: "Livraison en Afrique" },
    { label: "Gros & détail" },
  ],
  hero: {
    available: "Disponible pour de nouvelles commandes",
    ctaPrimary: "Découvrir les collections",
    ctaSecondary: "Demander un devis", facebook: "Suivez-nous sur Facebook",
    scrollAria: "Faire défiler vers les chiffres clés",
  },
  about: { eyebrow: "À propos", title: "La mode sourcée au juste prix, livrée en Afrique", ceoLine: "Ismael Barry — PDG, Dalmitty Commercial EI" },
  products: { eyebrow: "Collections & produits", title: "Ce que je propose", subtitle: "Du sourcing à la livraison, une offre mode complète pour les boutiques, revendeurs et particuliers." },
  why: { eyebrow: "Pourquoi me choisir", title: "Mes engagements" },
  process: { eyebrow: "Process", title: "Comment on travaille ensemble", subtitle: "Un cheminement clair en quatre étapes, du brief à la livraison." },
  testimonials: { eyebrow: "Témoignages", title: "Ils me font confiance", ratingAria: "Note 5 sur 5" },
  faq: { eyebrow: "FAQ", title: "Questions fréquentes" },
  cta: { title: "Prêt à passer commande ?", text: "Décrivez votre besoin : je vous remets un devis clair et chiffré sous 24 h.", button: "Demander mon devis", whatsapp: "WhatsApp direct au PDG" },
  contact: { title: "Demande de devis", subtitle: "Une commande, un devis ou un renseignement ? Écrivez-moi, je réponds sous 24 h.", whatsapp: "Contacter directement le PDG sur WhatsApp" },
  form: {
    name: "Nom", namePlaceholder: "Votre nom",
    email: "E-mail", emailPlaceholder: "vous@exemple.com",
    subject: "Sujet (optionnel)", subjectPlaceholder: "Objet de votre message",
    message: "Message", messagePlaceholder: "Décrivez votre projet ou votre demande...",
    honeypotAria: "Champ anti-spam, laissez vide",
    submit: "Envoyer ma demande", sending: "Envoi en cours...",
    errors: { name: "Veuillez saisir au moins 2 caractères.", email: "Adresse e-mail invalide.", message: "Votre message doit contenir au moins 10 caractères." },
    fallbackError: "Impossible d'envoyer le message. Vérifiez votre connexion.", fallbackSuccess: "Message envoyé avec succès.",
  },
  header: { cta: "Me contacter", openMenu: "Ouvrir le menu", closeMenu: "Fermer le menu" },
  footer: { socialsAria: "Réseaux sociaux", rights: "Tous droits réservés." },
  whatsapp: { aria: "Contacter le PDG sur WhatsApp", sr: "WhatsApp" },
  language: { aria: "Changer de langue", label: "Langue" },
};

/* ---------------------------- ANGLAIS -------------------------------------- */

const SITE_EN: SiteData = {
  heroGradient,
  profile: {
    name: NAME,
    monogram: MONOGRAM,
    role: "Fashion & ready-to-wear",
    tagline: "Import and distribution of ready-to-wear clothing, textiles and accessories — wholesale and retail, delivered across Africa through our Turkish and Chinese partners.",
    bio: "Dalmitty Commercial EI, led by Ismael Barry, is a sole proprietorship specialized in fashion. From our headquarters in Nampala, Mozambique, we supply shops, resellers and individuals across Africa. Thanks to our network of verified partners in Turkey and China, we guarantee reliable fashion sourcing, fair prices and controlled delivery — from first contact to final receipt.",
    location: "Headquarters: Mercado central, Nampala, Mozambique — Delivery across Africa",
    email: EMAIL,
    phone: PHONE,
    available: true,
  },
  nav: [
    { label: "About", href: "#apropos" },
    { label: "Collections", href: "#produits" },
    { label: "Strengths", href: "#atouts" },
    { label: "Process", href: "#process" },
    { label: "Testimonials", href: "#temoignages" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ],
  stats: [
    { id: "experience", value: "15+", label: "Years of experience" },
    { id: "clients", value: "6 000+", label: "Satisfied clients" },
    { id: "references", value: "1 200+", label: "Fashion references" },
    { id: "pays", value: "20+", label: "African countries delivered" },
  ],
  products: [
    { id: "pret-a-porter-homme", icon: "Shirt", title: "Men's ready-to-wear", description: "Shirts, suits, t-shirts, jeans and urban menswear, wholesale and retail, sourced in Turkey and China.", tags: ["Men", "Wholesale", "Retail"] },
    { id: "pret-a-porter-femme", icon: "ShoppingBag", title: "Women's ready-to-wear", description: "Dresses, sets, tops, bottoms and trendy womenswear, for shops, resellers and individuals.", tags: ["Women", "Trendy", "Wholesale"] },
    { id: "accessoires", icon: "Glasses", title: "Accessories — bags, belts, glasses", description: "Handbags, belts, glasses, watches and small accessories that complete every outfit.", tags: ["Accessories", "Bags", "Glasses"] },
    { id: "chaussures", icon: "Footprints", title: "Footwear", description: "Sneakers, sandals, city shoes and seasonal models for men and women, in large quantities.", tags: ["Footwear", "Sneakers", "Wholesale"] },
    { id: "textile", icon: "Scissors", title: "Textiles & fabrics by the metre", description: "Fabrics, wax, Dutch wax, bazin and materials by the metre for tailors, workshops and resellers.", tags: ["Fabrics", "Wax", "Bazin"] },
    { id: "sourcing", icon: "Globe", title: "Custom fashion sourcing (Turkey & China)", description: "Looking for a specific reference? We source it through our Turkish and Chinese partners, from quote to delivery.", tags: ["Custom", "Turkey", "China"] },
  ],
  why: [
    { id: "prix", icon: "BadgePercent", title: "Fair & transparent prices", description: "Prices negotiated as close to the source as possible, with no hidden fees: you know exactly what you pay." },
    { id: "delais", icon: "Timer", title: "Deadlines met", description: "Rigorous tracking of every order, from supplier to delivery, to honor the commitments we announce." },
    { id: "partenaires", icon: "ShieldCheck", title: "Verified Turkish & Chinese partners", description: "A network of serious suppliers in Turkey and China, audited regularly, to limit risk." },
    { id: "afrique", icon: "Truck", title: "Delivery across Africa", description: "From Nampala, we ship throughout Africa via our logistics partners, with full tracking." },
  ],
  steps: [
    { id: "brief", step: "01", title: "Brief & needs", description: "We discuss your fashion needs, references, quantities, budget and desired timelines." },
    { id: "sourcing", step: "02", title: "Sourcing (Turkey & China) & quote", description: "We select the best suppliers among our partners and give you a clear quote." },
    { id: "commande", step: "03", title: "Order & quality control", description: "Order placement, item inspection before shipping and real-time tracking of the shipment." },
    { id: "livraison", step: "04", title: "Delivery in Africa & after-sales", description: "Receipt, final delivery across Africa and support for any question or claim." },
  ],
  testimonials: [
    { id: "t1", quote: "I ordered 200 dresses for my shop. Delivered in 6 days from Nampala, quality as promised. Truly professional service.", author: "Amina C.", role: "Fashion boutique — Maputo, Mozambique", initials: "AC" },
    { id: "t2", quote: "Sourcing wax fabrics through their Chinese partners: unbeatable prices and deadlines met. A reliable partner for my workshop.", author: "Fatou D.", role: "Seamstress — Beira, Mozambique", initials: "FD" },
    { id: "t3", quote: "Men's ready-to-wear and sneakers for my shop, shipped from Turkey. The CEO personally followed up from start to finish. Ultra-pro.", author: "Kofi A.", role: "Reseller — Lusaka, Zambia", initials: "KA" },
  ],
  faq: [
    { id: "q1", question: "What are the delivery times?", answer: "In-stock item in Nampala: 24 to 72 hours. Item sourced through our Turkish or Chinese partners: 2 to 4 weeks. A precise timeframe is shown on each quote, depending on your destination country in Africa." },
    { id: "q2", question: "Do you deliver outside Mozambique?", answer: "Yes. We deliver across Africa via our logistics partners. Shipping fees are calculated based on the destination and included in the quote." },
    { id: "q3", question: "Do you accept wholesale orders?", answer: "Yes. Wholesale distribution is at the core of our business, with volume-based pricing and a steady supply of ready-to-wear and accessories." },
    { id: "q4", question: "Which payment methods do you accept?", answer: "Cash, bank transfer, mobile money and Wave. For custom orders, a deposit is required at the time of ordering." },
    { id: "q5", question: "What happens if an item is defective or the wrong size?", answer: "A quality check is performed before shipping. If a defect or sizing issue is found on receipt, an exchange or refund is arranged according to the quote's terms." },
    { id: "q6", question: "Can I contact the CEO directly?", answer: "Yes. You can reach Ismael Barry, CEO, directly on WhatsApp at +258 84 382 9969 for any request or order." },
  ],
  socials: SOCIALS_EN,
};

const UI_EN: UIStrings = {
  trust: [
    { label: "Sourcing Turkey & China" },
    { label: "Delivery across Africa" },
    { label: "Wholesale & retail" },
  ],
  hero: {
    available: "Available for new orders",
    ctaPrimary: "Explore the collections",
    ctaSecondary: "Request a quote", facebook: "Follow us on Facebook",
    scrollAria: "Scroll down to the key figures",
  },
  about: { eyebrow: "About", title: "Fashion sourced at the right price, delivered across Africa", ceoLine: "Ismael Barry — CEO, Dalmitty Commercial EI" },
  products: { eyebrow: "Collections & products", title: "What we offer", subtitle: "From sourcing to delivery, a complete fashion offering for shops, resellers and individuals." },
  why: { eyebrow: "Why choose us", title: "Our commitments" },
  process: { eyebrow: "Process", title: "How we work together", subtitle: "A clear four-step path, from brief to delivery." },
  testimonials: { eyebrow: "Testimonials", title: "They trust us", ratingAria: "Rated 5 out of 5" },
  faq: { eyebrow: "FAQ", title: "Frequently asked questions" },
  cta: { title: "Ready to place an order?", text: "Describe your need: we send you a clear, itemized quote within 24 hours.", button: "Request my quote", whatsapp: "WhatsApp the CEO directly" },
  contact: { title: "Quote request", subtitle: "An order, a quote or some information? Write to us, we reply within 24 hours.", whatsapp: "Contact the CEO directly on WhatsApp" },
  form: {
    name: "Name", namePlaceholder: "Your name",
    email: "Email", emailPlaceholder: "you@example.com",
    subject: "Subject (optional)", subjectPlaceholder: "Subject of your message",
    message: "Message", messagePlaceholder: "Describe your project or request...",
    honeypotAria: "Anti-spam field, leave empty",
    submit: "Send my request", sending: "Sending...",
    errors: { name: "Please enter at least 2 characters.", email: "Invalid email address.", message: "Your message must contain at least 10 characters." },
    fallbackError: "Unable to send the message. Check your connection.", fallbackSuccess: "Message sent successfully.",
  },
  header: { cta: "Contact me", openMenu: "Open menu", closeMenu: "Close menu" },
  footer: { socialsAria: "Social media", rights: "All rights reserved." },
  whatsapp: { aria: "Contact the CEO on WhatsApp", sr: "WhatsApp" },
  language: { aria: "Change language", label: "Language" },
};

/* ---------------------------- PORTUGAIS ----------------------------------- */

const SITE_PT: SiteData = {
  heroGradient,
  profile: {
    name: NAME,
    monogram: MONOGRAM,
    role: "Moda & pronto-a-vestir",
    tagline: "Importação e distribuição de pronto-a-vestir, têxteis e acessórios — por grosso e a retalho, entregue em toda a África através dos nossos parceiros turcos e chineses.",
    bio: "A Dalmitty Commercial EI, liderada por Ismael Barry, é uma empresa individual especializada em moda. A partir da nossa sede em Nampala, Moçambique, abastecemos lojas, revendedores e particulares em toda a África. Graças à nossa rede de parceiros verificados na Turquia e na China, garantimos sourcing de moda fiável, preços justos e entrega controlada — do primeiro contacto à receção final.",
    location: "Sede: Mercado central, Nampala, Mozambique — Entrega em toda a África",
    email: EMAIL,
    phone: PHONE,
    available: true,
  },
  nav: [
    { label: "Sobre", href: "#apropos" },
    { label: "Coleções", href: "#produits" },
    { label: "Vantagens", href: "#atouts" },
    { label: "Processo", href: "#process" },
    { label: "Testemunhos", href: "#temoignages" },
    { label: "FAQ", href: "#faq" },
    { label: "Contacto", href: "#contact" },
  ],
  stats: [
    { id: "experience", value: "15+", label: "Anos de experiência" },
    { id: "clients", value: "6 000+", label: "Clientes satisfeitos" },
    { id: "references", value: "1 200+", label: "Referências de moda" },
    { id: "pays", value: "20+", label: "Países africanos servidos" },
  ],
  products: [
    { id: "pret-a-porter-homme", icon: "Shirt", title: "Pronto-a-vestir masculino", description: "Camisas, fatos, t-shirts, calças de ganga e vestuário urbano masculino, por grosso e a retalho, sourcing na Turquia e na China.", tags: ["Homem", "Grosso", "Retalho"] },
    { id: "pret-a-porter-femme", icon: "ShoppingBag", title: "Pronto-a-vestir feminino", description: "Vestidos, conjuntos, blusas, calças e peças de tendência feminina, para lojas, revendedoras e particulares.", tags: ["Mulher", "Tendência", "Grosso"] },
    { id: "accessoires", icon: "Glasses", title: "Acessórios — sacos, cintos, óculos", description: "Sacos, cintos, óculos, relógios e pequenos acessórios que completam cada visual.", tags: ["Acessórios", "Sacos", "Óculos"] },
    { id: "chaussures", icon: "Footprints", title: "Calçado", description: "Sapatilhas, sandálias, calçado de cidade e modelos de estação para homem e mulher, em grandes quantidades.", tags: ["Calçado", "Sapatilhas", "Grosso"] },
    { id: "textile", icon: "Scissors", title: "Têxteis & tecidos por metro", description: "Tecidos, wax, wax holandês, bazin e matérias por metro para costureiros, ateliers e revendedores.", tags: ["Tecidos", "Wax", "Bazin"] },
    { id: "sourcing", icon: "Globe", title: "Sourcing de moda à medida (Turquia & China)", description: "Uma referência específica? Procuramos através dos nossos parceiros turcos e chineses, do orçamento à entrega.", tags: ["À medida", "Turquia", "China"] },
  ],
  why: [
    { id: "prix", icon: "BadgePercent", title: "Preços justos & transparentes", description: "Preços negociados o mais perto da fonte, sem taxas ocultas: sabe exatamente o que paga." },
    { id: "delais", icon: "Timer", title: "Prazos cumpridos", description: "Acompanhamento rigoroso de cada encomenda, do fornecedor à entrega, para honrar os compromissos anunciados." },
    { id: "partenaires", icon: "ShieldCheck", title: "Parceiros turcos & chineses verificados", description: "Uma rede de fornecedores sérios na Turquia e na China, auditados regularmente, para limitar os riscos." },
    { id: "afrique", icon: "Truck", title: "Entrega em toda a África", description: "A partir de Nampala, enviamos para toda a África através dos nossos parceiros logísticos, com acompanhamento completo." },
  ],
  steps: [
    { id: "brief", step: "01", title: "Brief & necessidades", description: "Conversamos sobre as suas necessidades de moda, referências, quantidades, orçamento e prazos desejados." },
    { id: "sourcing", step: "02", title: "Sourcing (Turquia & China) & orçamento", description: "Selecionamos os melhores fornecedores entre os nossos parceiros e entregamos-lhe um orçamento claro." },
    { id: "commande", step: "03", title: "Encomenda & controlo de qualidade", description: "Passagem da encomenda, controlo dos artigos antes do envio e acompanhamento do transporte em tempo real." },
    { id: "livraison", step: "04", title: "Entrega em África & pós-venda", description: "Receção, entrega final em toda a África e acompanhamento para qualquer questão ou reclamação." },
  ],
  testimonials: [
    { id: "t1", quote: "Encomendei 200 vestidos para a minha loja. Entregues em 6 dias desde Nampala, com a qualidade prometida. Serviço verdadeiramente profissional.", author: "Amina C.", role: "Loja de moda — Maputo, Moçambique", initials: "AC" },
    { id: "t2", quote: "Sourcing de tecidos wax através dos parceiros chineses: preços imbatíveis e prazos cumpridos. Um parceiro fiável para o meu atelier.", author: "Fatou D.", role: "Costureira — Beira, Moçambique", initials: "FD" },
    { id: "t3", quote: "Pronto-a-vestir masculino e sapatilhas para a minha loja, enviados da Turquia. O CEO acompanhou-me pessoalmente do início ao fim. Ultra-profissional.", author: "Kofi A.", role: "Revendedor — Lusaka, Zâmbia", initials: "KA" },
  ],
  faq: [
    { id: "q1", question: "Quais são os prazos de entrega?", answer: "Artigo em stock em Nampala: 24 a 72 h. Artigo procurado através dos nossos parceiros turcos ou chineses: 2 a 4 semanas. Um prazo preciso é indicado em cada orçamento, conforme o país de destino em África." },
    { id: "q2", question: "Fazem entregas fora de Moçambique?", answer: "Sim. Entregamos em toda a África através dos nossos parceiros logísticos. Os custos de transporte são calculados conforme o destino e incluídos no orçamento." },
    { id: "q3", question: "Aceitam encomendas por grosso?", answer: "Sim. A distribuição por grosso está no centro da nossa atividade, com preços escalonados conforme as quantidades e um abastecimento regular de pronto-a-vestir e acessórios." },
    { id: "q4", question: "Que formas de pagamento aceitam?", answer: "Numerário, transferência bancária, mobile money e Wave. Para encomendas à medida, é pedido um sinal no momento da encomenda." },
    { id: "q5", question: "O que acontece se um artigo tiver defeito ou tamanho errado?", answer: "Um controlo de qualidade é feito antes do envio. Em caso de defeito ou problema de tamanho detetado na receção, organiza-se uma troca ou reembolso conforme as condições do orçamento." },
    { id: "q6", question: "Posso contactar diretamente o CEO?", answer: "Sim. Pode contactar diretamente Ismael Barry, CEO, no WhatsApp +258 84 382 9969 para qualquer pedido ou encomenda." },
  ],
  socials: SOCIALS_PT,
};

const UI_PT: UIStrings = {
  trust: [
    { label: "Sourcing Turquia & China" },
    { label: "Entrega em toda a África" },
    { label: "Grosso & retalho" },
  ],
  hero: {
    available: "Disponível para novas encomendas",
    ctaPrimary: "Descobrir as coleções",
    ctaSecondary: "Pedir um orçamento", facebook: "Siga-nos no Facebook",
    scrollAria: "Descer até aos números-chave",
  },
  about: { eyebrow: "Sobre", title: "Moda com sourcing ao preço justo, entregue em África", ceoLine: "Ismael Barry — CEO, Dalmitty Commercial EI" },
  products: { eyebrow: "Coleções & produtos", title: "O que oferecemos", subtitle: "Do sourcing à entrega, uma oferta de moda completa para lojas, revendedores e particulares." },
  why: { eyebrow: "Porquê escolher-nos", title: "Os nossos compromissos" },
  process: { eyebrow: "Processo", title: "Como trabalhamos juntos", subtitle: "Um percurso claro em quatro etapas, do briefing à entrega." },
  testimonials: { eyebrow: "Testemunhos", title: "Confiam em nós", ratingAria: "Avaliação 5 de 5" },
  faq: { eyebrow: "FAQ", title: "Perguntas frequentes" },
  cta: { title: "Pronto para fazer a encomenda?", text: "Descreva a sua necessidade: enviamos-lhe um orçamento claro e detalhado em 24 h.", button: "Pedir o meu orçamento", whatsapp: "WhatsApp direto ao CEO" },
  contact: { title: "Pedido de orçamento", subtitle: "Uma encomenda, um orçamento ou uma informação? Escreva-nos, respondemos em 24 h.", whatsapp: "Contactar diretamente o CEO no WhatsApp" },
  form: {
    name: "Nome", namePlaceholder: "O seu nome",
    email: "E-mail", emailPlaceholder: "voce@exemplo.com",
    subject: "Assunto (opcional)", subjectPlaceholder: "Assunto da sua mensagem",
    message: "Mensagem", messagePlaceholder: "Descreva o seu projeto ou pedido...",
    honeypotAria: "Campo anti-spam, deixe vazio",
    submit: "Enviar o meu pedido", sending: "A enviar...",
    errors: { name: "Introduza pelo menos 2 caracteres.", email: "Endereço de e-mail inválido.", message: "A sua mensagem deve conter pelo menos 10 caracteres." },
    fallbackError: "Não foi possível enviar a mensagem. Verifique a ligação.", fallbackSuccess: "Mensagem enviada com sucesso.",
  },
  header: { cta: "Contactar-me", openMenu: "Abrir menu", closeMenu: "Fechar menu" },
  footer: { socialsAria: "Redes sociais", rights: "Todos os direitos reservados." },
  whatsapp: { aria: "Contactar o CEO no WhatsApp", sr: "WhatsApp" },
  language: { aria: "Mudar de idioma", label: "Idioma" },
};

/* -------------------------------------------------------------------------- */
/*  Accès                                                                       */
/* -------------------------------------------------------------------------- */

const SITES: Record<Locale, SiteData> = { fr: SITE_FR, en: SITE_EN, pt: SITE_PT };
const UIS: Record<Locale, UIStrings> = { fr: UI_FR, en: UI_EN, pt: UI_PT };

export function getSiteData(locale: Locale): SiteData {
  return SITES[locale] ?? SITES.fr;
}

export function getUiStrings(locale: Locale): UIStrings {
  return UIS[locale] ?? UIS.fr;
}