"use client";

import { useRef, type SyntheticEvent } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./Testimonials.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Sample data: replace with real students and real scores
const videos = [
  { src: "/video1.mp4", poster: "/video3.png", name: "Học viên A", score: "IELTS 8.0" },
  { src: "/video2.mp4", poster: "/video4.png", name: "Học viên B", score: "SAT 1500" },
];

const photos = [
  { src: "/student1.jpg", name: "Học viên C", score: "IELTS 7.5" },
  { src: "/student2.jpg", name: "Học viên D", score: "TOEFL 105" },
  { src: "/student3.jpg", name: "Học viên E", score: "SAT 1450" },
  { src: "/student4.jpg", name: "Học viên F", score: "IELTS 7.0" },
];

export default function Testimonials() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-card]", {
          y: 48,
          autoAlpha: 0,
          duration: 0.7,
          stagger: 0.1,
          scrollTrigger: { trigger: "[data-grid]", start: "top 80%" },
        });
      });
    },
    { scope: root }
  );

  // only one video plays at a time
  const pauseOthers = (e: SyntheticEvent<HTMLVideoElement>) => {
    root.current?.querySelectorAll("video").forEach((v) => {
      if (v !== e.currentTarget) v.pause();
    });
  };

  return (
    <section id="ket-qua" ref={root} className={styles.section}>
      <div className={styles.inner}>
        <h2 className={styles.title}>Thành tích học viên</h2>
        <p className={styles.intro}>IELTS, SAT, TOEFL và câu chuyện phía sau mỗi điểm số.</p>

        <div data-grid className={styles.grid}>
          {videos.map((item) => (
            <figure data-card key={item.src} className={`${styles.card} ${styles.video}`}>
              <video controls playsInline preload="none" poster={item.poster} onPlay={pauseOthers}>
                <source src={item.src} type="video/mp4" />
              </video>
              <figcaption>
                <span>{item.name}</span>
                <strong>{item.score}</strong>
              </figcaption>
            </figure>
          ))}

          {photos.map((item) => (
            <figure data-card key={item.src} className={`${styles.card} ${styles.photo}`}>
              <div className={styles.frame}>
                <Image
                  src={item.src}
                  alt={`${item.name}, ${item.score}`}
                  fill
                  sizes="(max-width: 900px) 50vw, 25vw"
                />
              </div>
              <figcaption>
                <span>{item.name}</span>
                <strong>{item.score}</strong>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}