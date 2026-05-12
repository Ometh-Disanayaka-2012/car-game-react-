import { useEffect, useState } from "react";
import "./Game.css";

export default function App() {
  const [playerX, setPlayerX] = useState(110);
  const [enemyY, setEnemyY] = useState(-100);
  const [enemyX, setEnemyX] = useState(100);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const move = (e) => {
      if (e.key === "ArrowLeft") {
        setPlayerX((x) => Math.max(0, x - 20));
      }

      if (e.key === "ArrowRight") {
        setPlayerX((x) => Math.min(220, x + 20));
      }
    };

    window.addEventListener("keydown", move);

    return () => window.removeEventListener("keydown", move);
  }, []);

  useEffect(() => {
  const game = setInterval(() => {
    setEnemyY((y) => {
      const newY = y + 10;

      // collision
      if (
        newY > 480 &&
        Math.abs(enemyX - playerX) < 50
      ) {
        alert("Game Over!");
        window.location.reload();
      }

      // reset enemy
      if (newY > 600) {
        setScore((s) => s + 1);
        setEnemyX(Math.random() * 220);
        return -100;
      }

      return newY;
    });
  }, 50);

  return () => clearInterval(game);
}, [enemyX, playerX]);
  return (
    <div className="game">
      <div className="road">

        <div className="score">
          Score: {score}
        </div>

        <div
          className="car player"
          style={{
            left: `${playerX}px`,
            transform: "rotate(-90deg)",
          }}
        >
          🚗
        </div>

        <div
          className="car enemy"
          style={{
            left: `${enemyX}px`,
            top: `${enemyY}px`,
            transform: "rotate(90deg)",
          }}
        >
          🚙
        </div>

      </div>
    </div>
  );
}