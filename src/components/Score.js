import { useLocation, useNavigate } from "react-router-dom";

function Score() {
  const location = useLocation();
  const navigate = useNavigate();

  const score = location.state?.score;
  const name = location.state?.name;

  return (
    <div>
      <h2>{name}, Your Score is: {score}</h2>
      <button onClick={() => navigate("/")}>Play Again</button>
    </div>
  );
}

export default Score;