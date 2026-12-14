export interface Project {
  id: string;
  slug: string;
  title: string;
  category: "web" | "mobile";
  role?: string;
  scope?: string;
  image: string;
  shortDescription: string;
  description: string;
  highlights?: string[];
  technologies: string[];
  liveLink: string;
  githubClient: string;
  githubServer?: string;
  challenges: string[];
  futurePlans: string[];
}
