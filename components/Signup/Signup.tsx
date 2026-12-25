"use client";

import { useState, type FormEvent } from "react";
import styles from "./Signup.module.css";

const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

export default function Signup() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");

    try {
      if (!endpoint) throw new Error("Missing form endpoint");
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!res.ok) throw new Error("Request failed");
      form.reset();
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="lien-he" className={styles.section}>
      <div className={styles.inner}>
        <div>
          <h2 className={styles.title}>Đăng ký tư vấn</h2>
          <p className={styles.intro}>Để lại thông tin, trung tâm sẽ liên hệ lại với bạn.</p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <label>
            Họ và tên
            <input name="name" autoComplete="name" required />
          </label>
          <label>
            Số điện thoại
            <input name="phone" type="tel" autoComplete="tel" pattern="[0-9+ ]{9,15}" required />
          </label>
          <label>
            Khóa học
            <select name="course" required defaultValue="">
              <option value="" disabled>Chọn khóa học</option>
              <option>IELTS</option>
              <option>SAT</option>
              <option>TOEFL</option>
            </select>
          </label>
          <label className={styles.consent}>
            <input type="checkbox" name="consent" required />
            Tôi đồng ý để trung tâm dùng thông tin này để liên hệ tư vấn.
          </label>

          <button type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Đang gửi..." : "Gửi đăng ký"}
          </button>

          <p role="status">
            {status === "done" && "Đã gửi đăng ký. Cảm ơn bạn!"}
            {status === "error" && "Chưa gửi được. Vui lòng thử lại hoặc gọi cho trung tâm."}
          </p>
        </form>
      </div>
    </section>
  );
}