"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./About.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Placeholder photos and sample text: replace with your own
const pic = (tags: string, n: number) => `https://loremflickr.com/800/600/${tags}?lock=${n}`;
const face = (n: number) => `https://i.pravatar.cc/600?img=${n}`;

const gallery = [1, 2, 3, 4, 5, 6].map((n) => pic("classroom,students", n + 10));

const history = [
  ["2016", "Lớp IELTS đầu tiên tại Hà Nội.", pic("classroom", 2)],
  ["2019", "Mở thêm SAT, TOEFL và lớp trẻ em.", pic("children,school", 3)],
  ["2021", "Bắt đầu các lớp học trực tuyến.", pic("laptop,study", 4)],
  ["2026", "7 trụ sở và hơn 120 giáo viên.", pic("graduation", 5)],
];

const beliefs = [
  ["Hiểu trước, nhớ sau", "Hiểu vì sao, không chỉ học mẹo."],
  ["Mỗi người một lộ trình", "Cách học đi theo điểm xuất phát của bạn."],
  ["Tiến bộ đo được", "Kiểm tra định kỳ, theo dõi rõ ràng."],
];

const teachers = [
  ["Cô Minh Anh", "IELTS", 47],
  ["Thầy Quốc Huy", "SAT", 52],
  ["Cô Thu Hà", "TOEFL", 44],
  ["Cô Lan Phương", "Tiếng Anh trẻ em", 49],
] as const;

export default function About() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-pop]", { scale: 0.6, autoAlpha: 0, rotate: 0, duration: 0.8, stagger: 0.15, ease: "back.out(1.6)" });
        gsap.to("[data-track]", { xPercent: -50, duration: 30, ease: "none", repeat: -1 });
        gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((el) => {
          gsap.from(el, { y: 60, autoAlpha: 0, duration: 0.7, scrollTrigger: { trigger: el, start: "top 85%" } });
        });
      });
    },
    { scope: root }
  );

  return (
    <div ref={root}>
      <section className={styles.hero}>
        <div>
          <h1>Nơi lớp học luôn có tiếng cười</h1>
          <p>Bứt Phá Academy: học thật, nói thật, tiến bộ thật.</p>
        </div>
        <div className={styles.collage}>
          <img data-pop src={pic("teacher,classroom", 21)} alt="" />
          <img data-pop src={pic("students,smile", 22)} alt="" />
          <img data-pop src={pic("study,group", 23)} alt="" />
        </div>
      </section>

      <div className={styles.marquee}>
        <div data-track className={styles.track}>
          {[...gallery, ...gallery].map((src, i) => (
            <img key={i} src={src} alt="" />
          ))}
        </div>
      </div>

      <section className={styles.section}>
        <h2>Một ngày ở Bứt Phá</h2>
        <video data-rise className={styles.video} src="/results/video-1.mp4" poster={pic("classroom", 30)} controls playsInline preload="none" />
      </section>

      <section className={styles.section}>
        <h2>Hành trình của chúng tôi</h2>
        <div className={styles.four}>
          {history.map(([year, text, src]) => (
            <article data-rise key={year} className={styles.card}>
              <img src={src} alt="" loading="lazy" />
              <strong>{year}</strong>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2>Chúng tôi tin rằng</h2>
        <div className={styles.beliefs}>
          {beliefs.map(([title, text]) => (
            <div data-rise key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={`${styles.section} ${styles.ceo}`}>
        <img data-rise src={face(60)} alt="" />
        <div data-rise>
          <h2>Ông Trần Hoàng Nam</h2>
          <p>Người sáng lập và CEO. Từng là giáo viên đứng lớp, thầy muốn học viên học tiếng Anh mà không còn lo lắng.</p>
          <blockquote>“Sự tự tin sẽ ở lại lâu hơn điểm số.”</blockquote>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Gặp gỡ giáo viên</h2>
        <div className={styles.four}>
          {teachers.map(([name, role, id]) => (
            <article data-rise key={name} className={styles.card}>
              <img src={face(id)} alt="" loading="lazy" />
              <strong>{name}</strong>
              <p>{role}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}