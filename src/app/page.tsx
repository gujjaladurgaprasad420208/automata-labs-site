import { Hero } from '@/components/sections/Hero';
import { Services } from '@/components/sections/Services';
import { Showcase } from '@/components/sections/Showcase';
import { Footer } from '@/components/sections/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950">
      <Hero />
      <Services />
      <Showcase />
      <Footer />
    </main>
  );
}
