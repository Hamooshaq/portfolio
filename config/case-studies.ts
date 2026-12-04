export const productWork = [
  {
    title: "Wessky.co",
    role: "Co-Founder & CTO",
    focus:
      "Leading technical direction for a digital-first streetwear brand, including web development, product systems, and digital customer experience.",
    details: [
      "Develop and maintain the brand's web presence and digital product experience.",
      "Translate business and brand requirements into practical technical solutions.",
      "Support product launches through web, e-commerce, and digital workflows."
    ]
  },
  {
    title: "Kopi Rute",
    role: "Founder & CTO",
    focus:
      "Led technical and digital product development for a coffee business, connecting operational needs with web systems and product workflows.",
    details: [
      "Developed concepts for customer-facing and operational digital systems.",
      "Explored POS, inventory, and data-driven operational workflows.",
      "Connected business requirements with practical technical implementation."
    ]
  }
] as const;

export const notes = [
  {
    title: "Why explainability matters in prototypes",
    body:
      "A prototype is easier to evaluate when each decision can be inspected. In the forecasting repository, machine learning is kept inside the demand model while inventory and reorder decisions stay explicit."
  },
  {
    title: "Outputs explain systems faster than folders",
    body:
      "Source code is the evidence, but the portfolio should show behavior: dashboards, predictions, charts, errors, decisions, and the parts of the system a user would actually touch."
  },
  {
    title: "Interfaces should reveal system state",
    body:
      "The most useful dashboard is not the one with the most charts. It is the one that shows what changed, why it changed, and what action the user can reasonably take next."
  },
  {
    title: "Heavy artifacts should not become the website",
    body:
      "Datasets, checkpoints, virtual environments, and raw training folders stay out of the frontend. Only processed previews and small result artifacts belong in the experience."
  }
] as const;
