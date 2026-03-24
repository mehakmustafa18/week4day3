"use client";
import useGameStore from "../store/useGameStore";

export default function GameCard({ game, size = "small" }) {
  const addToCart = useGameStore((s) => s.addToCart);
  const addToWishlist = useGameStore((s) => s.addToWishlist);

  return (
    <div className={`game-card game-card--${size}`}>
      <div className="game-card-img-wrap">
        {}
        <img src={game.image} alt={game.title} className="game-card-img" />
        {game.discount && (
          <span className="game-card-badge">{game.discount}%</span>
        )}
        {}
      </div>
      <div className="game-card-info">
        <h4 className="game-card-title">{game.title}</h4>
        {game.description && size === "large" && (
          <p className="game-card-desc">{game.description}</p>
        )}
        <div className="game-card-price-row">
          {game.discount && (
            <span className="price-badge">{game.discount}%</span>
          )}
          {game.originalPrice && (
            <span className="price-original">₹{game.originalPrice}</span>
          )}
          <span className="price-final">
            {game.discountedPrice
              ? `₹${game.discountedPrice}`
              : game.price === "Free"
                ? "Free"
                : `₹${game.price}`}
          </span>
        </div>
      </div>
    </div>
  );
}
