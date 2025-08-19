function getStudentSummary(student) {
  // Tính điểm trung bình (làm tròn 2 chữ số)
  const avg =
    student.listMonhoc.reduce((sum, subj) => sum + subj.score, 0) /
    student.listMonhoc.length;
  const avgRounded = +avg.toFixed(2);

  // Xếp loại học sinh
  let rank = "";
  if (avgRounded >= 8.5) rank = "Học sinh giỏi";
  else if (avgRounded >= 7) rank = "Học sinh khá";
  else if (avgRounded >= 5) rank = "Học sinh trung bình";
  else rank = "Học sinh yếu";

  // Tìm môn tốt nhất và kém nhất
  const sorted = [...student.listMonhoc].sort((a, b) => b.score - a.score);
  const best = sorted[0];
  const worst = sorted[sorted.length - 1];

  // Trả về kết quả dạng template string
  return `
    Tóm tắt học sinh: ${student.name} (${student.age} tuổi)
    - Điểm trung bình: ${avgRounded}
    - Xếp loại: ${rank}
    - Môn học tốt nhất: ${best.subject} (${best.score})
    - Môn học kém nhất: ${worst.subject} (${worst.score})
  `;
}
const student = {
  name: "Dev",
  age: 20,
  listMonhoc: [
    { subject: "Math", score: 9 },
    { subject: "English", score: 7.5 },
    { subject: "Physics", score: 6 },
    { subject: "Literature", score: 8.5 }
  ]
};

console.log(getStudentSummary(student));
