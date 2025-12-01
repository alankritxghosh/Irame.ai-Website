import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturesBento } from './components/FeaturesBento';
import { WorkflowTimeline } from './components/WorkflowTimeline';
import { FooterCTA } from './components/FooterCTA';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <FeaturesBento />
      <WorkflowTimeline />
      <FooterCTA />
    </div>
  );
}
