import styles from "./Results.module.css";

// All sample data: replace with real, consented results before launch
const stats = [
  ["320+", "học viên đạt IELTS 8.0 trở lên"],
  ["180+", "học viên đạt SAT 1450 trở lên"],
  ["250+", "học viên đạt TOEFL 100 trở lên"],
  ["12.000+", "học viên đã hoàn thành khóa học"],
];

const students = [
  ["Minh Khôi", "IELTS 8.0", "Phần Writing của mình tiến bộ rõ nhờ được chữa bài rất kỹ."],
  ["Thảo Vy", "SAT 1520", "Luyện đề đều đặn giúp mình không còn sợ thiếu thời gian."],
  ["Gia Bảo", "TOEFL 108", "Thi thử trên máy nhiều nên ngày thi mình khá bình tĩnh."],
  ["Ngọc Hân", "IELTS 7.5", "Cô sửa phát âm từng âm một, giờ mình tự tin nói hơn hẳn."],
  ["Đức Anh", "SAT 1480", "Thầy giải thích Toán dễ hiểu, không bắt học mẹo máy móc."],
  ["Khánh Linh", "IELTS 8.0", "Lịch học online linh hoạt, hợp với lịch trên trường của mình."],
  ["Tuấn Kiệt", "TOEFL 102", "Kỹ năng ghi chú khi nghe là điều mình học được nhiều nhất."],
  ["Phương Anh", "IELTS 7.0", "Lộ trình rõ ràng, mình biết mỗi tuần cần làm gì."],
  ["Hải Đăng", "SAT 1500", "Mỗi lỗi sai đều được xem lại, nên ít khi lặp lại."],
  ["Mai Chi", "IELTS 7.5", "Lớp ít người, ai cũng được nói và được góp ý."],
  ["Quang Minh", "Thi vào 10: 9.5", "Mình nắm lại ngữ pháp từ gốc và làm đề nhanh hơn."],
  ["Bảo Ngọc", "TOEFL 105", "Giáo viên nhiệt tình, hỏi ngoài giờ vẫn được trả lời."],
  ["Nhật Nam", "IELTS 6.5", "Từ chỗ ngại nói, mình đã trả lời được cả câu dài."],
  ["Thanh Trúc", "THPT: 9.6", "Khóa ôn cấp tốc giúp mình tập trung đúng phần còn yếu."],
  ["Anh Thư", "SAT 1460", "Phần Đọc khó với mình, nhưng chia nhỏ ra thì dễ theo hơn."],
];
const womenIds = [5, 9, 10, 16, 20, 23, 25, 32];
const menIds = [3, 8, 11, 12, 13, 14, 15];
const women = ["Thảo Vy", "Ngọc Hân", "Khánh Linh", "Phương Anh", "Mai Chi", "Bảo Ngọc", "Thanh Trúc", "Anh Thư"];
const men = students.map(([name]) => name).filter((name) => !women.includes(name));

function photoFor(name: string) {
  const id = women.includes(name)
    ? womenIds[women.indexOf(name)]
    : menIds[men.indexOf(name)];
  return `https://i.pravatar.cc/600?img=${id}`;
}

export default function Results() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <h1>Kết quả học viên</h1>
        <p className={styles.note}>Số liệu và đánh giá dưới đây là nội dung minh họa.</p>

        <div className={styles.stats}>
          {stats.map(([value, label]) => (
            <div key={label}>
              <strong>{value}</strong>
              <p>{label}</p>
            </div>
          ))}
        </div>

        <div className={styles.grid}>
            {students.map(([name, score, review], i) => (
            <figure key={name} className={styles.card}>
                <img src={photoFor(name, i)} alt="" width={72} height={72} loading="lazy" />
                <small> Đánh giá mẫu</small>
                <blockquote>{review}</blockquote>
                <figcaption>
                <b>{name}</b>
                <span>{score}</span>
                </figcaption>
            </figure>
            ))}
        </div>
      </div>
    </section>
  );
}