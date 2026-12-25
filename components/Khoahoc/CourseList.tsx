"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import styles from "./CourseList.module.css";

gsap.registerPlugin(useGSAP);

const courses = [
  { name: "Luyện thi IELTS", image: "ielts", text: "Rèn đủ 4 kỹ năng, chữa bài viết và luyện nói." },
  { name: "Luyện thi SAT", image: "sat", text: "Toán và Đọc – Viết theo cấu trúc bài thi." },
  { name: "Luyện thi TOEFL", image: "toefl", text: "Tiếng Anh học thuật và thi thử trên máy tính." },
  { name: "Tiếng Anh trẻ em", image: "children", text: "Học qua trò chơi, kể chuyện và giao tiếp." },
  { name: "Tiếng Anh người lớn", image: "adults", text: "Giao tiếp trong công việc và đời sống." },
  { name: "Ôn thi cuối cấp", image: "exams", text: "Củng cố ngữ pháp, từ vựng và luyện đề." },
];

export default function CourseList() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-card]", { y: 32, autoAlpha: 0, duration: 0.6, stagger: 0.08 });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className={styles.section}>
      <div className={styles.inner}>
        <h1>Khám phá khóa học</h1>
        <div className={styles.grid}>
          {courses.map((c) => (
            <Link data-card key={c.image} href="/khoa-hoc/chi-tiet" className={styles.card}>
              <div className={styles.frame}>
                <Image
                  src={`/courses/${c.image}.jpg`}
                  alt={`Giáo viên đang dạy lớp ${c.name}`}
                  fill
                  sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                />
              </div>
              <h2>{c.name}</h2>
              <p>{c.text}</p>
              <span>Xem chi tiết</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}