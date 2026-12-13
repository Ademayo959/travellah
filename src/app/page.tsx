import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Partners from "@/components/Partners";
import Packages from "@/components/Packages";
import Faq from "@/components/Faq";
import Reviews from "@/components/Reviews";
import Cta from "@/components/Cta";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <Partners />
      <Packages />
      <Faq />
      <Reviews />
      <Cta />
      <Footer />
    </main>
  );
}
