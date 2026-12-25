"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./Header.module.css";

const links = [
  { href: "/khoa-hoc", label: "Khóa học" },
  { href: "/ve-chung-toi", label: "Về chúng tôi" },
  { href: "/ket-qua", label: "Kết quả" },
  { href: "#lien-he", label: "Liên hệ" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          Bứt Phá <span>Academy</span>
        </Link>

        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Đóng" : "Menu"}
        </button>

        <nav id="main-nav" className={`${styles.nav} ${open ? styles.open : ""}`}>
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}