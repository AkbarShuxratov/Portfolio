import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Hobbies from "@/components/Hobbies";
import Contact from "@/components/Contact";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Hero />
      <About />
      <Projects />
      <Hobbies />
      <Contact />
    </main>
  );
};

export default Index;
