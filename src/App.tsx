import { useState } from "react";
import type { Question } from "./type";
import questionsData from "./questions.json";
import HeaderBar from "./HeaderBar";
import Home from "./Home";
import Quiz from "./Quiz";
import Result from "./Result";

export default function App() {
  const questions: Question[] = questionsData;
  const total = questions.length;

  const [view, setView] = useState<"home" | "quiz" | "result">("home");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);

  const start = () => {
    setAnswers(Array(total).fill(null));
    setIndex(0);
    setView("quiz");
  };

  const selectAnswer = (value: number) => {
    const next = [...answers];
    next[index] = value;
    setAnswers(next);
  };

  const next = () => index < total - 1 && setIndex(index + 1);
  const prev = () => index > 0 && setIndex(index - 1);
  const finish = () => setView("result");
  const restart = () => {
    setAnswers([]);
    setIndex(0);
    setView("home");
  };

  return (
    <>
      <HeaderBar />

      {view === "home" && <Home total={total} start={start} />}

      {view === "quiz" && (
        <Quiz
          questions={questions}
          index={index}
          selected={answers[index]}
          selectAnswer={selectAnswer}
          next={next}
          prev={prev}
          finish={finish}
        />
      )}

      {view === "result" && (
        <Result
          questions={questions}
          answers={answers}
          restart={restart}
        />
      )}
    </>
  );
}
