export interface CommunityProject {
  id: string;
  title: string;
  tagline: string;
  repoUrl?: string;
  liveUrl?: string;
  stack: string[];
  authorName: string;
  ownerId: string;
  createdAt: string;
  featured?: boolean;
}
