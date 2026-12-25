import Header from "@/components/Header/Header";
import CourseList from "@/components/Khoahoc/CourseList";
import Materials from "@/components/Khoahoc/Materials";
import Method from "@/components/Method/Method";
import Commitment from "@/components/Khoahoc/Commitment";
import Signup from "@/components/Signup/Signup";
import Footer from "@/components/Footer/Footer";

export default function CoursesPage() {
  return (
    <>
      <Header />
      <main>
        <CourseList />
        <Materials />
        <Method />
        <Commitment />
        <Signup />
      </main>
      <Footer />
    </>
  );
}