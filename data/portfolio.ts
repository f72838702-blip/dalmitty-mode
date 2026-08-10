/**
 * Source de données unique du site vitrine de Dalmitty Commercial EI.
 *
 * IMPORTANT : ce site est indépendant du projet « Dalmitty néobanque » ET du
 * portefolio électronique « Dalmitty Market Solution » (dalmitty-2). Ici,
 * « Dalmitty Commercial EI » désigne l'entreprise individuelle de mode dirigée
 * par Ismael Barry (PDG), basée à Conakry (Guinée) : importation et
 * distribution de prêt-à-porter, textile et accessoires, sourcés en Turquie et
 * en Chine, livrés partout en Afrique.
 *
 * Toute modification de contenu se fait ici, sans toucher aux composants.
 */

import type {
  SiteData,
  Profile,
  HeroGradient,
  NavItem,
  Stat,
  Product,
  WhyItem,
  Step,
  Testimonial,
  FaqItem,
  SocialLink,
} from "@/types";

/* -------------------------------------------------------------------------- */
/*  Identité                                                                     */
/* -------------------------------------------------------------------------- */

const profile: Profile = {
  name: "Dalmitty Commercial EI",
  monogram: "DC",
  role: "Mode & prêt-à-porter",
  tagline:
    "Importation et distribution de prêt-à-porter, textile et accessoires — en gros et au détail, livré partout en Afrique via nos partenaires turcs et chinois.",
  bio: "Dalmitty Commercial EI, dirigée par Ismael Barry, est une entreprise individuelle spécialisée dans la mode. Depuis notre siège de Nampala, au Mozambique, nous approvisionnons boutiques, revendeurs et particuliers partout en Afrique. Grâce à notre réseau de partenaires vérifiés en Turquie et en Chine, nous garantissons un sourcing mode fiable, des prix justes et une livraison maîtrisée — du premier contact à la réception finale.",
  location: "Siège : Mercado central, Nampala, Mozambique — Livraison partout en Afrique",
  email: "dalmittyismailabarry556@gmail.com",
  phone: "+258 84 382 9969",
  available: true,
};

/* -------------------------------------------------------------------------- */
/*  Navigation                                                                   */
/* -------------------------------------------------------------------------- */

const nav: NavItem[] = [
  { label: "À propos", href: "#apropos" },
  { label: "Collections", href: "#produits" },
  { label: "Atouts", href: "#atouts" },
  { label: "Process", href: "#process" },
  { label: "Témoignages", href: "#temoignages" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

/* -------------------------------------------------------------------------- */
/*  Hero : dégradé coloré (palette mode : rose / violet / sky)                  */
/* -------------------------------------------------------------------------- */

const heroGradient: HeroGradient = {
  type: "plane",
  color1: "#ec4899", // rose vif (pink-500)
  color2: "#8b5cf6", // violet (violet-500)
  color3: "#38bdf8", // sky lumineux (sky-400)
  uSpeed: 0.4,
  uStrength: 5,
  uFrequency: 4.5,
  cPolarAngle: 90,
  cDistance: 3.4,
  lightType: "3d",
  grain: true,
};

/* -------------------------------------------------------------------------- */
/*  Chiffres clés                                                                */
/* -------------------------------------------------------------------------- */

const stats: Stat[] = [
  { id: "experience", value: "15+", label: "Ans d'expérience" },
  { id: "clients", value: "6 000+", label: "Clients satisfaits" },
  { id: "references", value: "1 200+", label: "Références mode" },
  { id: "pays", value: "20+", label: "Pays livrés en Afrique" },
];

/* -------------------------------------------------------------------------- */
/*  Produits / collections (mode)                                                */
/* -------------------------------------------------------------------------- */

const products: Product[] = [
  {
    id: "pret-a-porter-homme",
    icon: "Shirt",
    title: "Prêt-à-porter homme",
    description:
      "Chemises, costumes, t-shirts, jeans et tenues urbaines pour homme, en gros et au détail, sourcés en Turquie et en Chine.",
    tags: ["Homme", "Gros", "Détail"],
  },
  {
    id: "pret-a-porter-femme",
    icon: "ShoppingBag",
    title: "Prêt-à-porter femme",
    description:
      "Robes, ensembles, hauts, bas et pièces tendance pour femme, pour boutiques, revendeuses et particuliers.",
    tags: ["Femme", "Tendance", "Gros"],
  },
  {
    id: "accessoires",
    icon: "Glasses",
    title: "Accessoires — sacs, ceintures, lunettes",
    description:
      "Sacs à main, ceintures, lunettes, montres et petits accessoires qui complètent chaque tenue.",
    tags: ["Accessoires", "Sacs", "Lunettes"],
  },
  {
    id: "chaussures",
    icon: "Footprints",
    title: "Chaussures",
    description:
      "Sneakers, sandales, chaussures ville et modèles saisonniers pour homme et femme, en grandes quantités.",
    tags: ["Chaussures", "Sneakers", "Gros"],
  },
  {
    id: "textile",
    icon: "Scissors",
    title: "Textile & tissus au mètre",
    description:
      "Tissus, wax, wax hollandais, bazin et matières au mètre pour couturiers, ateliers et revendeurs.",
    tags: ["Tissus", "Wax", "Bazin"],
  },
  {
    id: "sourcing",
    icon: "Globe",
    title: "Sourcing mode sur-mesure (Turquie & Chine)",
    description:
      "Une référence spécifique ? Nous la sourçons via nos partenaires turcs et chinois, du devis à la livraison.",
    tags: ["Sur-mesure", "Turquie", "Chine"],
  },
];

/* -------------------------------------------------------------------------- */
/*  Atouts différenciants                                                        */
/* -------------------------------------------------------------------------- */

const why: WhyItem[] = [
  {
    id: "prix",
    icon: "BadgePercent",
    title: "Prix justes & transparents",
    description:
      "Des tarifs négociés au plus près de la source, sans frais cachés : vous savez exactement ce que vous payez.",
  },
  {
    id: "delais",
    icon: "Timer",
    title: "Délais tenus",
    description:
      "Un suivi rigoureux de chaque commande, du fournisseur à la livraison, pour respecter les engagements annoncés.",
  },
  {
    id: "partenaires",
    icon: "ShieldCheck",
    title: "Partenaires turcs & chinois vérifiés",
    description:
      "Un réseau de fournisseurs sérieux en Turquie et en Chine, audités régulièrement, pour limiter les risques.",
  },
  {
    id: "afrique",
    icon: "Truck",
    title: "Livraison partout en Afrique",
    description:
      "Depuis Nampala, nous expédions dans toute l'Afrique via nos partenaires logistiques, avec un suivi complet.",
  },
];

/* -------------------------------------------------------------------------- */
/*  Process de collaboration                                                     */
/* -------------------------------------------------------------------------- */

const steps: Step[] = [
  {
    id: "brief",
    step: "01",
    title: "Brief & besoin",
    description:
      "On échange sur vos besoins en mode, les références, les quantités, votre budget et vos délais souhaités.",
  },
  {
    id: "sourcing",
    step: "02",
    title: "Sourcing (Turquie & Chine) & devis",
    description:
      "Nous sélectionnons les meilleurs fournisseurs parmi nos partenaires et vous remettons un devis clair.",
  },
  {
    id: "commande",
    step: "03",
    title: "Commande & contrôle qualité",
    description:
      "Passage de commande, contrôle des articles avant expédition et suivi de l'acheminement en temps réel.",
  },
  {
    id: "livraison",
    step: "04",
    title: "Livraison en Afrique & après-vente",
    description:
      "Réception, livraison finale partout en Afrique et accompagnement pour toute question ou réclamation.",
  },
];

/* -------------------------------------------------------------------------- */
/*  Témoignages (conformes au métier mode)                                       */
/* -------------------------------------------------------------------------- */

const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "J'ai commandé 200 robes pour ma boutique. Livrées en 6 jours depuis Nampala, qualité au rendez-vous. Service vraiment pro.",
    author: "Amina C.",
    role: "Boutique mode — Maputo, Mozambique",
    initials: "AC",
  },
  {
    id: "t2",
    quote:
      "Sourcing de tissus wax via leurs partenaires chinois : prix imbattables et délais respectés. Un partenaire fiable pour mon atelier.",
    author: "Fatou D.",
    role: "Couturière — Beira, Mozambique",
    initials: "FD",
  },
  {
    id: "t3",
    quote:
      "Prêt-à-porter homme et sneakers pour ma boutique, expédiés depuis la Turquie. Le PDG m'a suivi personnellement du début à la fin. Ultra-pro.",
    author: "Kofi A.",
    role: "Revendeur — Lusaka, Zambie",
    initials: "KA",
  },
];

/* -------------------------------------------------------------------------- */
/*  FAQ                                                                          */
/* -------------------------------------------------------------------------- */

const faq: FaqItem[] = [
  {
    id: "q1",
    question: "Quels sont les délais de livraison ?",
    answer:
      "Article en stock à Nampala : 24 à 72 h. Article sourcé via nos partenaires turcs ou chinois : 2 à 4 semaines. Un délai précis est indiqué sur chaque devis, selon votre pays de destination en Afrique.",
  },
  {
    id: "q2",
    question: "Livrez-vous en dehors du Mozambique ?",
    answer:
      "Oui. Nous livrons partout en Afrique via nos partenaires logistiques. Les frais de transport sont calculés selon la destination et inclus dans le devis.",
  },
  {
    id: "q3",
    question: "Acceptez-vous les commandes en gros ?",
    answer:
      "Oui. La distribution de gros est au cœur de notre activité, avec des tarifs dégressifs selon les quantités et un approvisionnement régulier en prêt-à-porter et accessoires.",
  },
  {
    id: "q4",
    question: "Quels modes de paiement acceptez-vous ?",
    answer:
      "Espèces, virement bancaire, mobile money et Wave. Pour les commandes sur-mesure, un acompte est demandé à la commande.",
  },
  {
    id: "q5",
    question: "Que se passe-t-il si un article est défectueux ou mal taillé ?",
    answer:
      "Un contrôle qualité est effectué avant expédition. En cas de défaut ou de problème de taille constaté à la réception, un échange ou un remboursement est organisé selon les conditions du devis.",
  },
  {
    id: "q6",
    question: "Puis-je contacter directement le PDG ?",
    answer:
      "Oui. Vous pouvez joindre directement Ismael Barry, PDG, sur WhatsApp au +258 84 382 9969 pour toute demande ou commande.",
  },
];

/* -------------------------------------------------------------------------- */
/*  Réseaux / contact                                                            */
/* -------------------------------------------------------------------------- */

const socials: SocialLink[] = [
  {
    label: "WhatsApp (Ismael Barry — PDG)",
    url: "https://wa.me/258843829969",
    type: "whatsapp",
  },
  {
    label: "Facebook",
    url: "https://www.facebook.com/share/1Q51MR12ni/",
    type: "facebook",
  },
  { label: "Instagram", url: "https://instagram.com/dalmitty", type: "website" },
  { label: "LinkedIn", url: "https://linkedin.com/in/dalmitty", type: "linkedin" },
  { label: "Site web", url: "https://dalmitty-mode.vercel.app", type: "website" },
];

/* -------------------------------------------------------------------------- */
/*  Export agrégé                                                                */
/* -------------------------------------------------------------------------- */

export const portfolio: SiteData = {
  profile,
  heroGradient,
  nav,
  stats,
  products,
  why,
  steps,
  testimonials,
  faq,
  socials,
};

/** Accès rapides typés (utilisés par les composants partagés). */
export {
  profile,
  heroGradient,
  nav,
  stats,
  products,
  why,
  steps,
  testimonials,
  faq,
  socials,
};