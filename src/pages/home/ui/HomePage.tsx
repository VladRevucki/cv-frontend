import { Hero } from '../../../widgets/hero';
import { Achievements } from '../../../widgets/achievements';
import { Experience } from '../../../widgets/experience';
import { Stack } from '../../../widgets/stack';
import { Portfolio } from '../../../widgets/portfolio';

export function HomePage() {
  return (
    <main id="top" className="max-w-6xl mx-auto px-4 lg:px-8 lg:pb-2">
      <Hero />
      <Achievements />
      <Experience />
      <Stack />
      <Portfolio />
    </main>
  );
}
