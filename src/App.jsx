import { useCallback, useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { Footer, Navbar, ScrollProgress, Splash } from "./components/layout";
import { About, Contact, Education, Experience, Hero, Projects, Skills, Stack } from "./sections";

const App = () => {
  // splash timeline: the hero mounts (and plays its entrance) once the splash starts opening,
  // and the navbar logo appears the moment the splash logo lands on it
  const [revealed, setRevealed] = useState(false);
  const [landed, setLanded] = useState(false);
  const onReveal = useCallback(() => setRevealed(true), []);
  const onDone = useCallback(() => setLanded(true), []);

  return (
    <>
      <Splash onReveal={onReveal} onDone={onDone} />
      <ScrollProgress />
      <Navbar ready={revealed} logoVisible={landed} />

      <main>
        {revealed ? <Hero /> : <div aria-hidden className="h-[100svh]" />}
        <About />
        <Stack />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>

      <Footer />
      <ToastContainer position="bottom-right" autoClose={3500} theme="light" />
    </>
  );
};

export default App;
