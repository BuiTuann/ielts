import styles from "./Materials.module.css";

const items = [
  ["Giáo trình chọn lọc", "Biên soạn theo từng trình độ, đi từ nền tảng đến nâng cao."],
  ["Đề luyện cập nhật", "Ngân hàng đề bám sát cấu trúc thi mới, bổ sung thường xuyên."],
  ["Thi thử định kỳ", "Làm bài như thi thật, được chữa lỗi và nhận xét chi tiết."],
];

export default function Materials() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <h2>Giáo trình và đề luyện thi</h2>
        <div className={styles.grid}>
          {items.map(([title, text]) => (
            <div key={title} className={styles.item}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}