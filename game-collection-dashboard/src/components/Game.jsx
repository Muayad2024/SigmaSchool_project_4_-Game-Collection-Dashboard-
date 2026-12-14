import './Game.css';

function Game({ image, title, platform, rating }) {
  return (
    <div className="game-card">
      <img src={"https://minigamesville.com/wp-content/uploads/2025/08/Subway_Surfers-768x768.png"} alt={`${title} cover`} className="game-image" />
      <div className="game-info">
        <h3>{title}</h3>
        <p><strong>Platform:</strong> {platform}</p>
        <p><strong>Rating:</strong> ⭐ {rating}/10</p>
      </div>
    </div>
  );
}

export default Game;