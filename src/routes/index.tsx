import { createFileRoute } from '@tanstack/react-router';
import Hero from '../components/Hero';
import InfoSection from '../components/InfoSection';
import ActionCards from '../components/ActionCards';
import TrendingFAQs from '../components/TrendingFAQs';

export const Route = createFileRoute('/')({ component: Home });

function Home() {
  return (
    <div className="flex flex-col w-full pb-20">
      <Hero />
      <InfoSection />

      <div className="max-w-7xl mx-auto px-4 w-full">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Main Content Area: Key Actions */}
          <div className="flex-[2] w-full">
            <h2 className="text-2xl font-bold text-slate-800 mb-8">Key actions</h2>
            <ActionCards />
          </div>

          {/* Sidebar Area: Trending FAQs */}
          <div className="flex-1 w-full lg:max-w-md">
            <TrendingFAQs />
          </div>
        </div>
      </div>
    </div>
  );
}
