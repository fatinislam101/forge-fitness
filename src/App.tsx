import Navbar from "./components/layout/Navbar";
import Hero from "./components/home/Hero";
import About from "./components/home/About";
import Programs from "./components/home/Programs";
import Transformations from "./components/home/Transformations";
import Pricing from "./components/home/Pricing";
import Contact from "./components/home/Contact";
import Footer from "./components/layout/Footer";
import FAQ from "./components/home/FAQ";

function App() {
  return (
    <main className="min-h-screen bg-forge-black">
      <Navbar />
      <Hero />
      <About />
      <Programs />
      <Transformations />
      <Pricing />
<FAQ />
<Contact />
<Footer />

    </main>
  );
}

export default App;