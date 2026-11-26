import BoxComponent from "./boxes/boxes";
import { BoxComponentData } from "./data";

import HeroSection from "./hero-section/hero-section";
import { heroData } from "./hero-section/hero-data";

import LearnersSection from "./learners-section/learners-section";
import { learnersData } from "./learners-section/learners-data";

function App() {
  return (
    <div>
      {/* Existing Box Component */}
      <BoxComponent data={BoxComponentData} />

      {/* Hero Section */}
      <HeroSection data={heroData} />

      {/* Learners Section */}
      <LearnersSection data={learnersData} />
    </div>
  );
}

export default App;
