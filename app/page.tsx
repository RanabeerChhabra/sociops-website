import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ClientLogos from "@/components/ClientLogos";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Founder from "@/components/Founder";
import ReelStrip from "@/components/ReelStrip";
import PostsGrid from "@/components/PostsGrid";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import CursorGlow from "@/components/CursorGlow";

export default function Home() {
  return (
    <>
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <ClientLogos />
        <Services />
        <Portfolio />
        <Founder />
        <ReelStrip />
        <PostsGrid />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
