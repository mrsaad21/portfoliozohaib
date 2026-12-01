import { useCallback, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import ScrollProgress from './components/ScrollProgress.jsx';
import Hero from './components/Hero.jsx';
import Showreel from './components/Showreel.jsx';
import Work from './components/Work.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Workflow from './components/Workflow.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import PlayerModal from './components/PlayerModal.jsx';

export default function App() {
  const [player, setPlayer] = useState(null); // { list, index }

  const open = useCallback((list, project) => {
    const index = Math.max(list.findIndex((p) => p.id === project.id), 0);
    setPlayer({ list, index });
  }, []);
  const close = useCallback(() => setPlayer(null), []);
  const navigate = useCallback((dir) => {
    setPlayer((pl) => (pl ? { ...pl, index: (pl.index + dir + pl.list.length) % pl.list.length } : pl));
  }, []);

  return (
    <div id="top">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero onOpen={open} />
        <Showreel onOpen={open} />
        <Work onOpen={open} />
        <About />
        <Skills />
        <Workflow />
        <Contact />
      </main>
      <Footer />
      {player && <PlayerModal player={player} onClose={close} onNavigate={navigate} />}
    </div>
  );
}
