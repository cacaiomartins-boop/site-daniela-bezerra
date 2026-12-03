import { useEffect } from "react";
import Intro from "./components/Intro";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import { startFit } from "./fit";
import { About, Contact, Faq, Office, Psicanalise, Publications, Themes, Trajectory } from "./components/Sections";

export default function App() {
  // Revela os elementos conforme entram na tela (fade curto e desenho das linhas).
  useEffect(() => {
    const els = document.querySelectorAll(".reveal, .draw");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => startFit(), []);

  return (
    <>
      <Intro />
      <Header />
      <main>
        <Hero />
        <Psicanalise />
        <Themes />
        <About />
        <Trajectory />
        <Publications />
        <Office />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
