"use client";
import useGameStore from "../store/useGameStore";

function ListItem({ game }) {
  return (
    <div className="list-item">
      {/* Replace src with your own image */}
      <img src={game.image} alt={game.title} className="list-item-img" />
      <div className="list-item-info">
        <span className="list-item-title">{game.title}</span>
        <span className="list-item-price">
          {typeof game.price === "number" ? `₹${game.price}` : game.price}
        </span>
      </div>
    </div>
  );
}

export default function TopSellersSection() {
  const topSellers = useGameStore((s) => s.topSellers);
  const bestSellers = useGameStore((s) => s.bestSellers);
  const topUpcoming = useGameStore((s) => s.topUpcoming);
  const featuredSaleGames = useGameStore((s) => s.featuredSaleGames);

  return (
    <section className="section">
      {/* Three Column Lists */}
      <div className="three-col-grid">
        {/* Top Sellers */}
        <div className="list-col">
          <div className="list-col-header">
            <h3 className="list-col-title">Top Sellers</h3>
            <button className="view-more-btn">view more</button>
          </div>
          {topSellers.map((game) => (
            <ListItem key={game.id} game={game} />
          ))}
        </div>

        {/* Best Seller */}
        <div className="list-col">
          <div className="list-col-header">
            <h3 className="list-col-title">Best Seller</h3>
            <button className="view-more-btn">view more</button>
          </div>
          {bestSellers.map((game) => (
            <ListItem key={game.id} game={game} />
          ))}
        </div>

        {/* Top Upcoming */}
        <div className="list-col">
          <div className="list-col-header">
            <h3 className="list-col-title">Top Upcoming game</h3>
            <button className="view-more-btn">view more</button>
          </div>
          {topUpcoming.map((game) => (
            <ListItem key={game.id} game={game} />
          ))}
        </div>
      </div>

      {/* Featured Large Cards Grid (same as on sale) */}
      <div className="featured-grid" style={{ marginTop: "2rem" }}>
        {featuredSaleGames.map((game) => (
          <div className="feat-card" key={game.id}>
            <img src={game.image} alt={game.title} className="feat-card-img" />
            <div className="feat-card-info">
              <h4 className="feat-card-title">{game.title}</h4>
              <p className="feat-card-desc">{game.description}</p>
              <span className="feat-card-price">₹{game.price}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
