"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./Method.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Placeholder numbers: replace with real ones before launch
const stats = [
  { value: 7, label: "trụ sở" },
  { value: 120, label: "giáo viên" },
  { value: 15000, label: "học viên" },
  { value: 10, label: "năm giảng dạy" },
];

const methods = [
  {
    title: "Cam kết đầu ra",
    text: "Mục tiêu và điều kiện cam kết được ghi rõ trong hợp đồng trước khi nhập học.",
  },
  {
    title: "Học offline và online",
    text: "Học tại trung tâm hoặc trực tuyến cùng giáo viên, chọn theo lịch của bạn.",
  },
  {
    title: "Ôn thi cấp tốc tăng band",
    text: "Lịch học dày, tập trung vào kỹ năng còn yếu và luyện đề sát ngày thi.",
  },
  {
    title: "Theo sát từng học viên",
    text: "Kiểm tra đầu vào, đánh giá định kỳ và điều chỉnh lộ trình theo kết quả.",
  },
];

const format = (n: number) => Math.round(n).toLocaleString("vi-VN");

export default function Method() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          const counter = { n: 0 };
          gsap.to(counter, {
            n: Number(el.dataset.count),
            duration: 1.6,
            ease: "power2.out",
            onUpdate: () => {
              el.textContent = format(counter.n);
            },
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          });
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="ve-chung-toi" ref={root} className={styles.section}>
      <div className={styles.inner}>
        <h2 className={styles.title}>Phương pháp giảng dạy</h2>

        <dl className={styles.stats}>
          {stats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>
                <span data-count={s.value}>{format(s.value)}</span>+
              </dd>
            </div>
          ))}
        </dl>

        <div className={styles.grid}>
          {methods.map((m) => (
            <div key={m.title} className={styles.item}>
              <h3>{m.title}</h3>
              <p>{m.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}