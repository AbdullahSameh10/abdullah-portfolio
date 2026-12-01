import { About, Certificates, Contact, Experience, Hero, Projects, Services, Skills } from "@Components/sections";


export default function Home() {
  return (
    <div className="relative -mt-[74px] flex flex-col">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Services />
      <Experience />
      <Certificates />
      <Contact />
    </div>
  );
}
