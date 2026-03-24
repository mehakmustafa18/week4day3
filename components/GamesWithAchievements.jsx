"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import useGameStore from "../store/useGameStore";
import GameCard from "./GameCard";

export default function GamesWithAchievements() {
  const gamesWithAchievements = useGameStore((s) => s.gamesWithAchievements);
  const catalogGames = useGameStore((s) => s.catalogGames);

  return (
    <section className="section">
      {/* Header */}
      <div className="section-header">
        <h2 className="section-title">
          Game with Achievements <span className="arrow-link">›</span>
        </h2>
        <div className="swiper-nav-btns">
          <button className="swiper-nav-btn prev-ach">‹</button>
          <button className="swiper-nav-btn next-ach">›</button>
        </div>
      </div>

      {/* Slider */}
      <Swiper
        modules={[Navigation]}
        slidesPerView={5}
        spaceBetween={16}
        navigation={{ prevEl: ".prev-ach", nextEl: ".next-ach" }}
        breakpoints={{
          320: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
          1280: { slidesPerView: 5 },
        }}
        className="game-swiper"
      >
        {gamesWithAchievements.map((game) => (
          <SwiperSlide key={game.id}>
            <GameCard game={game} size="small" />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Explore Catalog Banner */}
      <div className="catalog-banner">
        <div className="catalog-img-stack">
          <img src="/assets/Frame 221.png" alt="" />
        </div>
        <div className="catalog-text">
          <h3 className="catalog-title">Explore our Catalog</h3>
          <p className="catalog-desc">
            Browse by genre, features, price, and more to find your next
            favorite game.
          </p>
        </div>
      </div>
    </section>
  );
}
