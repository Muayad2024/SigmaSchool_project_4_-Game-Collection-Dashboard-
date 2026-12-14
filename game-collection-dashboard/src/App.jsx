import { useState } from 'react';
import Game from './components/Game';
import './App.css';

function App() {
  // Games State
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
    },
    // --- New games added below ---
    {
      id: 4,
      title: "Elden Ring",
      platform: "PC",
      image: "https://assets-prd.ignimgs.com/2021/06/12/elden-ring-button-03-1623460560664.jpg",
      rating: 9.6
    },
    {
      id: 5,
      title: "Super Mario Odyssey",
      platform: "Nintendo Switch",
      image: "https://upload.wikimedia.org/wikipedia/en/8/8d/Super_Mario_Odyssey.jpg",
      rating: 9.7
    },
    {
      id: 6,
      title: "The Last of Us Part II",
      platform: "PlayStation 5",
      image: "https://m.media-amazon.com/images/M/MV5BODIwYWZmYWMtYTliNC00YWQ5LTg5ZmEtNTZhNmUxNjdiMzNiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      rating: 9.3
    },
    {
      id: 7,
      title: "Hollow Knight",
      platform: "PC",
      image: "https://static0.gamerantimages.com/wordpress/wp-content/uploads/2024/12/mixcollage-07-dec-2024-08-04-am-836.jpg",
      rating: 9.1
    }
  ]);

  // Filtering State
  const [filterPlatform, setFilterPlatform] = useState("All");

  // Filter the games based on selection
  const filteredGames = filterPlatform === "All" ? games : games.filter(game => game.platform === filterPlatform);

  return (
    <div className="app-container">
      <header className="header">
        <h1 className="bitcount-grid-double-main">Game World</h1>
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
          {/* Hardcoded options */}
          <option value="All">All</option>
          <option value="Nintendo Switch">Nintendo Switch</option>
          <option value="PlayStation 5">PlayStation 5</option>
          <option value="PC">PC</option>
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