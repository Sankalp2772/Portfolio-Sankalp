
import { CustomCursor } from './components/ui/CustomCursor';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { AchievementStrip } from './components/sections/AchievementStrip';
import { Flagship } from './components/sections/Flagship';
import { About } from './components/sections/About';
import { Education } from './components/sections/Education';
import { Skills } from './components/sections/Skills';
import { Journey } from './components/sections/Journey';
import { Expertise } from './components/sections/Expertise';
import { FeaturedProjects } from './components/sections/FeaturedProjects';
import { Certifications } from './components/sections/Certifications';
import { Leadership } from './components/sections/Leadership';
import { Stats } from './components/sections/Stats';
import { Vision } from './components/sections/Vision';
import { Contact } from './components/sections/Contact';

function App() {
  return (
    <div className="bg-background text-primary min-h-screen selection:bg-accent-blue/30 cursor-none relative">
      <CustomCursor />
      <Navbar />
      
      <main>
        <Hero />
        <AchievementStrip />
        <Flagship />
        <FeaturedProjects />
        <About />
        <Education />
        <Skills />
        <Journey />
        <Expertise />
        <Certifications />
        <Leadership />
        <Stats />
        <Vision />
        <Contact />
      </main>
    </div>
  );
}

export default App;
