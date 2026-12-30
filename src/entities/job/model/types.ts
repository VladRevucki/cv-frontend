export interface Job {
  id: string;
  company: string;
  role: string;
  description: string;
  period: string;
  color: 'cyan' | 'indigo' | 'slate';
  tags: string[];
  highlight?: string;
}
