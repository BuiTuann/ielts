"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./Courses.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Sample data: replace with your real courses and teachers
const courses = [
  {
    name: "Luyện thi IELTS",
    teacher: "Cô Minh Anh",
    image: "/teacher1.jpg",
    text: "Rèn đủ 4 kỹ năng, chữa bài viết và luyện nói trực tiếp trên lớp.",
  },
  {
    name: "Luyện thi SAT",
    teacher: "Thầy Quốc Huy",
    image: "/teacher2.jpg",
    text: "Nắm chắc Toán và Đọc – Viết, luyện đề theo đúng cấu trúc bài thi.",
  },
  {
    name: "Luyện thi TOEFL",
    teacher: "Cô Thu Hà",
    image: "/teacher3.jpg",
    text: "Làm quen với bài thi trên máy tính và xây dựng tiếng Anh học thuật.",
  },
];

export default function Courses() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-photo]", {
          clipPath: "inset(100% 0 0 0)",
          duration: 1,
          ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: { trigger: "[data-grid]", start: "top 75%" },
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="khoa-hoc" ref={root} className={styles.section}>
      <div className={styles.inner}>
        <h2 className={styles.title}>Khóa học nổi bật</h2>
        <p className={styles.intro}>Ba khóa học được chọn nhiều nhất, do giáo viên hàng đầu đứng lớp.</p>

        <div data-grid className={styles.grid}>
          {courses.map((course) => (
            <article key={course.name} className={styles.card}>
              <div data-photo className={styles.frame}>
                <Image
                  src={course.image}
                  alt={`${course.teacher} đang dạy lớp ${course.name}`}
                  fill
                  sizes="(max-width: 900px) 100vw, 33vw"
                />
              </div>
              <h3>{course.name}</h3>
              <p className={styles.teacher}>Giáo viên: {course.teacher}</p>
              <p className={styles.text}>{course.text}</p>
              <a href="#lien-he" className={styles.button}>Đăng ký tư vấn</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}