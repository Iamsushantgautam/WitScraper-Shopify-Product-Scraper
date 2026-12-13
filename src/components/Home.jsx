import Hero from './Hero';
import WhyChoose from './WhyChoose';
import Features from './Features';
import ToolsSummary from './ToolsSummary';
import InstallGuide from './InstallGuide';
import CreatorSpotlight from './CreatorSpotlight';

function Home() {
  return (
    <main>
      <Hero />
      <WhyChoose />
      <Features />
      <ToolsSummary />
      <InstallGuide />
      <CreatorSpotlight />
    </main>
  );
}

export default Home;
