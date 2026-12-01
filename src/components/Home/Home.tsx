import TopBar from "../Header/TopBar";
import Navbar from "../Header/Navbar";
import HeroSection from "../Hero/HeroSection";
import AboutSection from "../about/AboutSection";
import HowItWorks from "../HowItWorks/HowItWorks";
import Services from "../Services/Services";
import Testimonials from "../Testimonials/Testimonials";
import ClientPortal from "../ClientPortal/ClientPortal";
import ContactCTA from "../ContactCTA/ContactCTA";
import Footer from "../Footer/Footer";

export default function Home() {
  return (
    <>
      {/* Sticky Header */}
      <header className="sticky top-0 z-[100] w-full">
        <TopBar />
        <Navbar />
      </header>

      {/* Main Website Content */}
      <main>
        <section id="home" className="scroll-mt-32">
          <HeroSection />
        </section>

        <section id="how-it-works" className="scroll-mt-32">
          <HowItWorks />
        </section>

        <section id="about" className="scroll-mt-32">
          <AboutSection />
        </section>

        <section id="services" className="scroll-mt-32">
          <Services />
        </section>

        <section id="testimonials" className="scroll-mt-32">
          <Testimonials />
        </section>

        <section id="client-portal" className="scroll-mt-32">
          <ClientPortal />
        </section>

        <section id="contact" className="scroll-mt-32">
          <ContactCTA />
        </section>
      </main>

      <Footer />
    </>
  );
}
