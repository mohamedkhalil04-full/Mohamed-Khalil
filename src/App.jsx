import Header from './component/header/header';
import Hero from './component/hero/hero';
import Projects from './component/projects/projects';
import About from './component/about/about';
import Skills from './component/skills/skills';
import Footer from './component/footer/footer';
import { useEffect, useState } from 'react';

function App() {
  const [showScrollBtn, setshowScrollBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setshowScrollBtn(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      id="up"
      className="mx-auto w-[98%] max-[600px]:w-[98%] min-[601px]:max-[1000px]:w-[90%] min-[1001px]:w-[90%] px-[1.7rem] min-[1001px]:px-[4.8rem] border-2 border-(--border) bg-(--secondary)"
    >
      <Header />
      <Hero />
      <div className="my-12 w-[calc(100%+3.4rem)] ml-[1.7rem] min-[1001px]:w-[calc(100%+9.6rem)] min-[1001px]:ml-[-4.8rem] border-b border-(--border)" />
      <About />
      <div className="my-12 w-[calc(100%+3.4rem)] ml-[1.7rem] min-[1001px]:w-[calc(100%+9.6rem)] min-[1001px]:ml-[-4.8rem] border-b border-(--border)" />
      <Skills />
      <div className="my-12 w-[calc(100%+3.4rem)] ml-[1.7rem] min-[1001px]:w-[calc(100%+9.6rem)] min-[1001px]:ml-[-4.8rem] border-b border-(--border)" />
      <Projects />
      <div className="my-12 w-[calc(100%+3.4rem)] ml-[1.7rem] min-[1001px]:w-[calc(100%+9.6rem)] min-[1001px]:ml-[-4.8rem] border-b border-(--border)" />
      <Footer />

      <a
        href="#up"
        className="transition-opacity duration-700"
        style={{ opacity: showScrollBtn ? 1 : 0 }}
      >
        <button className="scrollTop icon-cheveron-up"></button>
      </a>
    </div>
  );
}

export default App;
