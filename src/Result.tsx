import type { Question } from "./type";

interface Props {
  questions: Question[];
  answers: (number | null)[];
  restart: () => void;
}

export default function Result({ questions, answers, restart }: Props) {
  const wrong = answers
    .map((ans, i) => ({
      index: i,
      user: ans,
      correct: questions[i].answerIndex
    }))
    .filter(x => x.user !== x.correct);

  return (
    <div className="container">
      <div className="card">
        <h1>النتيجة النهائية</h1>

        <p>عدد الإجابات الصحيحة: {questions.length - wrong.length}</p>
        <p>عدد الإجابات الخاطئة: {wrong.length}</p>

        <button className="btn big" onClick={restart}>
          إعادة الامتحان
        </button>
      </div>

      {wrong.length > 0 && (
        <div className="card wrong-box">
          <h2>الأخطاء</h2>
          <ul className="wrong-list">
            {wrong.map((w, idx) => (
              <li key={idx} className="wrong-item">
                <strong>السؤال {w.index + 1}:</strong> {questions[w.index].text}
                <div>إجابتك: <span className="bad">{questions[w.index].options[w.user!]}</span></div>
                <div>الصحيح: <span className="good">{questions[w.index].options[w.correct]}</span></div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
