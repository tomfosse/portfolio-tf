export interface Project {
  name: string;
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
    name: "AI Support Desk",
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
    name: "Cab Manager",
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
    name: "Tradespeople Manager",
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
