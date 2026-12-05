import { Project } from "../types/project";

export const projects: Project[] = [
  {
    id: "1",
    slug: "marketa",
    title: "Marketa - Multi-Vendor Marketplace",
    category: "web",
    image: "/marketa.webp",
    shortDescription: "A full-stack multi-vendor e-commerce marketplace connecting buyers, sellers, and admins in one ecosystem.",
    description: "Marketa is a full-stack multi-vendor e-commerce marketplace where buyers, sellers, and administrators interact in a unified ecosystem. Buyers can search and filter products by category, manage wishlists and carts, leave verified reviews, pay securely with Stripe, and track orders in real time. Sellers get a dedicated dashboard to manage products, discounts, inventory, order fulfillment, and interactive revenue analytics, while administrators oversee user roles, account and product moderation, and platform-wide analytics.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Node.js", "Express.js", "MongoDB", "Better Auth", "Stripe"],
    liveLink: "https://marketa-seven.vercel.app",
    githubClient: "https://github.com/tawsifast/e-commerce",
    githubServer: "https://github.com/tawsifast/e-commerce-server",
    challenges: [
      "Designing role-based access control (RBAC) across Buyer, Seller, and Administrator workflows.",
      "Integrating secure Stripe payments alongside real-time inventory control and multi-store order tracking.",
      "Building interactive seller and platform-wide analytics dashboards with smooth, responsive UX."
    ],
    futurePlans: [
      "Adding real-time buyer-seller messaging for order inquiries.",
      "Introducing AI-powered personalized product recommendations.",
      "Expanding multi-currency support and automated seller payout scheduling."
    ]
  },
  {
    id: "2",
    slug: "sweet-byte-ai",
    title: "Sweet-Byte-AI",
    category: "web",
    image: "/sweet.png",
    shortDescription: "AI-Powered Confectionery E-Commerce Platform.",
    description: "Built a full-stack confectionery e-commerce platform connecting dessert buyers with bakery management through AI-generated content and real-time order tracking, with role-aware routing to dedicated customer and owner/admin environments.",
    technologies: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Tailwind CSS", "OpenAI API"],
    liveLink: "https://sweet-byte-ai.vercel.app",
    githubClient: "https://github.com/tawsifast/sweet-backery",
    challenges: [
      "Integrating AI for dynamic product description generation.",
      "Managing complex state for the shopping cart and checkout process.",
      "Implementing robust role-based access control (RBAC) for different user types."
    ],
    futurePlans: [
      "Enhancing the AI to recommend products based on user preferences.",
      "Adding a real-time chat support feature for customers.",
      "Expanding the platform to support multiple bakery vendors."
    ]
  },
  {
    id: "3",
    slug: "nexus-home",
    title: "Nexus Home",
    category: "web",
    image: "/propertyRental.png",
    shortDescription: "Property Rental & Booking Platform featuring real-time workflows.",
    description: "NexusHome a property rental marketplace enabling property owners to list rentals and tenants to discover, book, and pay reservation fees online — featuring role-based dashboards, real-time booking workflows, and Stripe-powered secure payments.",
    technologies: ["Next.js", "JavaScript", "Tailwind CSS", "Stripe", "MongoDB", "Express", "Node.js"],
    liveLink: "https://nexushome-phi.vercel.app",
    githubClient: "https://github.com/tawsifast/Nexus-Home",
    challenges: [
      "Integrating Stripe for secure and seamless payment processing.",
      "Designing complex database schemas for property listings and bookings.",
      "Ensuring real-time updates for property availability."
    ],
    futurePlans: [
      "Adding a virtual tour feature for property listings.",
      "Implementing a messaging system between tenants and property owners.",
      "Expanding payment options to include cryptocurrency.",
     "Advanced property recommendations with AI"
    ]
  }
];
