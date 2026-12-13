export interface Project {
  slug: string;
  name: string;
  workflow: string[];
  category: string;
  description: string;
  technologies: string[];
  image: string;
  imageAlt: string;
  demoUrl: string;
  repositoryUrl: string;
}

export const projects = [
  {
    slug: "ai-support-desk",
    name: "AI Support Desk",
    workflow: [
      "Un e-mail arrive et devient un ticket dans la console.",
      "Claude consulte la commande et le centre d’aide pour rédiger une réponse.",
      "Les règles du support déterminent si la réponse part automatiquement ou si un agent doit la valider.",
    ],
    category: "Automatisation du support",
    description: "Un outil de support e-commerce qui trie les demandes et prépare des réponses à partir des commandes et du centre d’aide. L’équipe garde la validation des cas sensibles.",
    technologies: [
      "n8n",
      "Claude",
      "PostgreSQL"
    ],
    image: "/ai-support-desk.png",
    imageAlt: "Workflow de tri et de traitement des tickets dans n8n",
    demoUrl: "https://ai-support.freelance.tomfosse.com",
    repositoryUrl: "https://github.com/tomfosse/ai-support-desk"
  },
  {
    slug: "cab-manager",
    name: "Cab Manager",
    workflow: [
      "Le passager choisit ses adresses et consulte une estimation du tarif.",
      "La plateforme propose la course à un chauffeur selon sa position, son attente et ses courses précédentes.",
      "La centrale suit la flotte sur la carte pendant que le passager suit l’arrivée de son taxi.",
    ],
    category: "Mobilité en temps réel",
    description: "Une plateforme pour les coopératives de taxis. Les passagers réservent, les chauffeurs reçoivent les courses et la centrale suit la flotte en temps réel.",
    technologies: [
      "Expo",
      "NestJS",
      "PostGIS"
    ],
    image: "/cab-manager.png",
    imageAlt: "Interfaces passager et chauffeur et console de répartition de Cab Manager",
    demoUrl: "https://cab-manager.freelance.tomfosse.com",
    repositoryUrl: "https://github.com/tomfosse/cab-manager"
  },
  {
    slug: "tradespeople-manager",
    name: "Tradespeople Manager",
    workflow: [
      "Le coordinateur envoie un devis à signer en ligne.",
      "Il place le chantier dans le planning et retrouve les interventions qui doivent le précéder.",
      "Les artisans et les clients reçoivent un rappel avant le rendez-vous.",
    ],
    category: "Gestion des chantiers",
    description: "Une application pour coordonner les artisans et suivre les chantiers. Elle réunit le planning, les devis avec signature électronique et les rappels de rendez-vous.",
    technologies: [
      "Node.js",
      "SQLite",
      "Google Agenda"
    ],
    image: "/tradespeople.png",
    imageAlt: "Planning des chantiers dans Tradespeople Manager",
    demoUrl: "https://tradespeople.freelance.tomfosse.com",
    repositoryUrl: "https://github.com/tomfosse/scheduling-for-tradespeople"
  }
] satisfies Project[];
