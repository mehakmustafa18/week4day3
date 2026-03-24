"use client";
import useGameStore from "../../store/useGameStore";
import GameCard from "../../components/GameCard";

export default function GamesPage() {
  const gamesOnSale = useGameStore((s) => s.gamesOnSale);
  const gamesWithAchievements = useGameStore((s) => s.gamesWithAchievements);

  // Combine all games for showcase
  const allGames = [
    ...gamesOnSale,
    ...gamesWithAchievements.filter(
      (g) => !gamesOnSale.find((og) => og.id === g.id)
    ),
  ];

  return (
    <main className="main-content">
      <section className="section">
        <h1 className="page-title">Browse Games</h1>
        <div className="games-showcase-grid">
          {allGames.map((game) => (
            <GameCard key={`${game.id}-${game.title}`} game={game} size="small" />
          ))}
        </div>
      </section>
    </main>
  );
}
