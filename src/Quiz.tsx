import type { Question } from "./type";
import ProgressBar from "./ProgressBar";

interface Props {
  questions: Question[];
  index: number;
  selected: number | null;
  selectAnswer: (v: number) => void;
  next: () => void;
  prev: () => void;
  finish: () => void;
}

export default function Quiz({
  questions,
  index,
  selected,
  selectAnswer,
  next,
  prev,
  finish
}: Props) {
  const q = questions[index];
  const total = questions.length;

  return (
    <div className="container">
      <h1>السؤال {index + 1} / {total}</h1>
      <ProgressBar value={Math.round(((index + 1) / total) * 100)} />

      <div className="card">
        <div className="question-text">{q.text}</div>

        <ul className="options">
          {q.options.map((opt, i) => (
            <li key={i}>
              <label className={`option ${selected === i ? "selected" : ""}`}>
                <input
                  type="radio"
                  checked={selected === i}
                  onChange={() => selectAnswer(i)}
                />
                <span>{opt}</span>
              </label>
            </li>
          ))}
        </ul>
      </div>

      <div className="actions">
        <button className="btn secondary" onClick={prev} disabled={index === 0}>
           previous
        </button>

        {index < total - 1 ? (
          <button className="btn" onClick={next} disabled={selected === null}>
            next
          </button>
        ) : (
          <button className="btn finish" onClick={finish} disabled={selected === null}>
            إنهاء
          </button>
        )}
      </div>
    </div>
  );
}
