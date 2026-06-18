import Header from "./components/header.jsx";
import Hero from "./components/hero.jsx";
import About from "./components/about.jsx";
import Skills from "./components/skills.jsx";
import Stats from "./components/stats.jsx";
import Resume from "./components/resume.jsx";
import Gallery from "./components/gallery.jsx";
import Contact from "./components/contact.jsx";
import Footer from "./components/footer.jsx";
function App() {
  return (
    <>
      <Header />
      <main className="main">
        <Hero />
        <About />
        <Skills />
        <Stats />
        <Resume />
        <Gallery />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
