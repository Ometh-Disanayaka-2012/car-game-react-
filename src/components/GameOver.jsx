export default function GameOver({ restart }) {
  return (
    <div className="gameOver">
      <h1>Game Over</h1>

      <button onClick={restart}>
        Restart
      </button>
    </div>
  );
}