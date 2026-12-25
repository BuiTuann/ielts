"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import styles from "./Hero.module.css";

gsap.registerPlugin(useGSAP);

const pic = (tags: string, n: number) => `https://loremflickr.com/800/600/${tags}?lock=${n}`;
const ticker = ["IELTS", "SAT", "TOEFL", "Tiếng Anh trẻ em", "Tiếng Anh người lớn", "Ôn thi cuối cấp"];

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline()
          .from("[data-fade]", { y: 40, autoAlpha: 0, duration: 0.7, stagger: 0.12 })
          .from("[data-pop]", { scale: 0.5, autoAlpha: 0, duration: 0.8, stagger: 0.15, ease: "back.out(1.7)" }, 0.2);

        gsap.to("[data-float]", { y: -14, duration: 1.8, ease: "sine.inOut", yoyo: true, repeat: -1, stagger: 0.4 });
        gsap.to("[data-track]", { xPercent: -50, duration: 25, ease: "none", repeat: -1 });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className={styles.hero}>
      <div className={styles.inner}>
        <div>
          <h1 data-fade className={styles.title}>
            Học đúng cách, <span>bứt phá điểm số</span>
          </h1>
          <p data-fade className={styles.text}>
            Lớp học sôi nổi, giáo viên theo sát và lộ trình rõ ràng cho từng học viên.
          </p>
          <div data-fade className={styles.actions}>
            <a href="#lien-he" className={styles.primary}>Đăng ký tư vấn</a>
            <a href="#khoa-hoc" className={styles.secondary}>Xem khóa học</a>
          </div>
        </div>

        <div className={styles.collage}>
          <img data-pop className={styles.main} src="/hero.jpg" alt="Giáo viên đang giảng bài cho học viên" />
          <img data-pop className={styles.small} src={pic("students,smile", 41)} alt="" />
          <img data-pop className={styles.small} src={pic("study,group", 42)} alt="" />
          <span data-float className={`${styles.sticker} ${styles.one}`}>IELTS 8.0</span>
          <span data-float className={`${styles.sticker} ${styles.two}`}>SAT 1500</span>
        </div>
      </div>

      <div className={styles.ticker} aria-hidden="true">
        <div data-track className={styles.track}>
          {[...ticker, ...ticker, ...ticker, ...ticker].map((t, i) => (
            <span key={i}>{t} ★</span>
          ))}
        </div>
      </div>
    </section>
  );
}