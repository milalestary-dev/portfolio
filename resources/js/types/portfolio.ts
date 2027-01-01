export type ProjectCategory = 'web' | 'figma' | 'playground';

export interface ProjectCard {
  id: number;
  title: string;
  slug: string;
  category: ProjectCategory;
  summary: string;
  year: string;
  tech_stack: string[];
  thumbnail_url: string;
  is_featured: boolean;
}

export interface ProjectNav {
  title: string;
  slug: string;
  category: ProjectCategory;
}

export interface ProjectImage {
  id: number;
  image_url: string;
  caption: string | null;
  sort_order: number;
}

export interface ProjectDetail extends ProjectCard {
  problem: string | null;
  solution: string | null;
  content: string | null;
  role: string;
  timeline: string | null;
  demo_url: string | null;
  repo_url: string | null;
  figma_url: string | null;
  images: ProjectImage[];
}

export interface SiteSettingsMap {
  hero_title: string;
  hero_subtitle: string;
  availability_text: string;
  about_bio: string;
  email: string;
  github_url: string;
  linkedin_url: string;
  instagram_url: string;
}

export interface Achievement {
  id: number;
  title: string;
  issuer: string;
  year: string;
  description: string | null;
  certificate_url: string | null;
  credential_url: string | null;
}
