import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Intro from './sections/Intro';
import MLTypes from './sections/MLTypes';
import Algorithms from './sections/Algorithms';
import Playground from './sections/Playground';
import Quiz from './sections/Quiz';
import Multimedia from './sections/Multimedia';
import { motion, useScroll, useSpring } from 'framer-motion';

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-blue-50 dark:bg-blue-950 transition-colors duration-300">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent z-[60] origin-left"
        style={{ scaleX }}
      />
      
      <Navbar />
      
      <main>
        <Hero />
        <Intro />
        <MLTypes />
        <Algorithms />
        <Playground />
        <Quiz />
        <Multimedia />
      </main>
    </div>
  );
}

export default App;
