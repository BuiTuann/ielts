import Courses from "@/components/Courses/Courses";
import Header from "@/components/Header/Header";
import Hero from "@/components/Hero/Hero";
import Testimonials from "@/components/Testimonials/Testimonials";
import Method from "@/components/Method/Method";
import Signup from "@/components/Signup/Signup";
import Footer from "@/components/Footer/Footer";
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Testimonials />
        <Courses />
        <Method />
        <Signup />
        <Footer />
      </main>
    </>
  );
}