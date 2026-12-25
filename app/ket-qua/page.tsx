import Header from "@/components/Header/Header";
import Results from "@/components/Results/Results";
import Signup from "@/components/Signup/Signup";
import Footer from "@/components/Footer/Footer";

export default function ResultsPage() {
  return (
    <>
      <Header />
      <main>
        <Results />
        <Signup />
      </main>
      <Footer />
    </>
  );
}