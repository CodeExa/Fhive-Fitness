import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Space from "@/components/Space";
import Programs from "@/components/Programs";
import Membership from "@/components/Membership";
import Coaches from "@/components/Coaches";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <About />
        <Space />
        <Programs />
        <Membership />
        <Coaches />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
