export interface Achievement {
  id: string;
  value: string;
  title: string;
  description: string;
  badge: string;
  icon: 'bolt' | 'clock' | 'refresh';
  color: 'cyan' | 'indigo' | 'emerald';
  badgeColor: string;
}
