import { useState } from "react";

function QuizApp() {
  const questions = [
    {
      q: "ReactJS dùng để làm gì?",
      options: ["Mobile App", "Web UI", "Hệ điều hành", "Cơ sở dữ liệu"],
      answer: 1
    },
    {
      q: "Props trong React là gì?",
      options: ["Trạng thái", "Thuộc tính", "Hook", "Component"],
      answer: 1
    },
    {
      q: "useState dùng để?",
      options: ["Quản lý vòng đời", "Quản lý router", "Quản lý state", "Quản lý CSS"],
      answer: 2
    }
  ];

  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState([]);

  const handleAnswer = (i) => {
    if (answered[current] !== undefined) return; // tránh chọn lại
    const newAns = [...answered];
    newAns[current] = i;
    setAnswered(newAns);
    if (i === questions[current].answer) {
      setScore(score + 1);
    }
  };

  return (
    <div>
      <h2>Bài 5: Quiz App</h2>
      {current < questions.length ? (
        <div>
          <p>{questions[current].q}</p>
          {questions[current].options.map((opt, i) => (
            <button key={i} onClick={() => handleAnswer(i)} style={{ display: "block", margin: "5px 0" }}>
              {opt}
            </button>
          ))}
          {answered[current] !== undefined && (
            <p>
              {answered[current] === questions[current].answer ? "✅ Đúng" : "❌ Sai"}
            </p>
          )}
          {answered[current] !== undefined && (
            <button onClick={() => setCurrent(current + 1)}>Câu tiếp</button>
          )}
        </div>
      ) : (
        <h3>Bạn đúng {score}/{questions.length} câu</h3>
      )}
    </div>
  );
}

export default QuizApp;
