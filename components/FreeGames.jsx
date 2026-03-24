"use client";
import useGameStore from "../store/useGameStore";

export default function FreeGames() {
  const freeGames = useGameStore((s) => s.freeGames);

  return (
    <section className="section">
      <div className="free-games-box">
        <div className="section-header">
          <h2 className="section-title">
            {/* Gift icon */}
            <span style={{ marginRight: 8 }}>🎁</span>
            Free Games
          </h2>
          <button className="view-more-btn">View More</button>
        </div>

        <div className="free-games-grid">
          {freeGames.map((game) => (
            <div className="free-game-card" key={game.id}>
              <div className="free-game-img-wrap">
                {/* Replace src with your own image */}
                <img
                  src={game.image}
                  alt={game.title}
                  className="free-game-img"
                />
              </div>
              <h4 className="free-game-title">{game.title}</h4>
              <p className="free-game-date">{game.availability}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
