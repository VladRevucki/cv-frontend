export interface Project {
  id: string;
  title: string;
  badge: string;
  domain: string;
  description: string;
  longDescription: string;
  tags: string[];
  liveUrl: string;
  repoUrl: string;
  accent: 'cyan' | 'indigo';
}
