import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import MissionVision from "@/components/MissionVision";
import WomenLeadership from "@/components/WomenLeadership";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <MissionVision />
      <WomenLeadership />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
