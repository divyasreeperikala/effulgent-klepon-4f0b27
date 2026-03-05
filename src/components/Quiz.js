import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import questions from "../data";

function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);

  const navigate = useNavigate();
  const location = useLocation();
  const name = location.state?.name;

  const handleAnswer = (option) => {
    let updatedScore = score;

    if (option === questions[currentQuestion].answer) {
      updatedScore = score + 1;
      setScore(updatedScore);
    }

    const nextQuestion = currentQuestion + 1;

    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      navigate("/score", { state: { score: updatedScore, name } });
    }
  };

  return (
    <div>
      <h2>Welcome {name}</h2>
      <h3>{questions[currentQuestion].question}</h3>

      {questions[currentQuestion].options.map((option, index) => (
        <button key={index} onClick={() => handleAnswer(option)}>
          {option}
        </button>
      ))}
    </div>
  );
}

export default Quiz;