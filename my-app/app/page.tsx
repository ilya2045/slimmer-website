import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Transformations from "./components/Transformations";
import Features from "./components/Features";
import Stats from "./components/Stats";
import Quiz from "./components/Quiz";
import BottomCTA from "./components/BottomCTA";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Transformations />
        <Features />
        <Stats />
        <Quiz />
        <BottomCTA />
      </main>
    </>
  );
}
