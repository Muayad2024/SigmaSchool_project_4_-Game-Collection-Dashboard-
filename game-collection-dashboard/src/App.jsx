import { useState } from 'react';
import Game from './components/Game';
import './App.css';

function App() {
  // 1 & 2 & 3: Create state with at least 3 games
  const [games, setGames] = useState([
    {
      id: 1,
      title: "The Legend of Zelda: Breath of the Wild",
      platform: "Nintendo Switch",
      image: "https://static0.srcdn.com/wordpress/wp-content/uploads/sharedimages/2025/02/zelda-breath-of-the-wild-cove.jpg?q=49&fit=contain&w=480&dpr=2",
      rating: 9.8
    },
    {
      id: 2,
      title: "God of War Ragnarök",
      platform: "PlayStation 5",
      image: "https://upload.wikimedia.org/wikipedia/en/e/ee/God_of_War_Ragnar%C3%B6k_cover.jpg",
      rating: 9.4
    },
    {
      id: 3,
      title: "Hades",
      platform: "PC",
      image: "https://upload.wikimedia.org/wikipedia/en/c/cc/Hades_cover_art.jpg",
      rating: 9.2
    }
  ]);

  // 5: State for filtering
  const [filterPlatform, setFilterPlatform] = useState("All");

  // Create a list of unique platforms for the dropdown
  const platforms = ["All", ...new Set(games.map(game => game.platform))];

  // Filter the games based on selection
  const filteredGames = filterPlatform === "All" 
    ? games 
    : games.filter(game => game.platform === filterPlatform);

  return (
    <div className="app-container">
      <header className="header">
        <h1>Game Collection</h1>
        {/* 6: Display total number in top right */}
        <div className="game-count">
          Total Games: {games.length}
        </div>
      </header>

      <div className="filter-section">
        <label htmlFor="platform-filter">Filter by Platform: </label>
        <select 
          id="platform-filter"
          value={filterPlatform} 
          onChange={(e) => setFilterPlatform(e.target.value)}
        >
          {platforms.map(platform => (
            <option key={platform} value={platform}>{platform}</option>
          ))}
        </select>
      </div>

      <main className="game-grid">
        {/* 4: Display the Game component for each item */}
        {filteredGames.length > 0 ? (
          filteredGames.map(game => (
            <Game 
              key={game.id}
              image={game.image}
              title={game.title}
              platform={game.platform}
              rating={game.rating}
            />
          ))
        ) : (
          <p>No games found for this platform.</p>
        )}
      </main>
    </div>
  );
}

export default App;