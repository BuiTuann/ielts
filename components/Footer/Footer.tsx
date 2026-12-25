import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <p className={styles.logo}>Bứt Phá Academy</p>
          <p>Trung tâm luyện thi IELTS, SAT và TOEFL.</p>
        </div>

        <nav className={styles.links} aria-label="Liên kết cuối trang">
          <a href="#khoa-hoc">Khóa học</a>
          <a href="#ve-chung-toi">Về chúng tôi</a>
          <a href="#ket-qua">Kết quả</a>
          <a href="#lien-he">Liên hệ</a>
        </nav>

        <address className={styles.contact}>
          <p>Địa chỉ: 123 Đường Mẫu, Hà Nội</p>
          <p>Điện thoại: 0900 000 000</p>
          <p>Email: hello@example.com</p>
        </address>
      </div>
      <p className={styles.copy}>© {new Date().getFullYear()} Bứt Phá Academy</p>
    </footer>
  );
}