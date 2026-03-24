"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import useGameStore from "../store/useGameStore";
import GameCard from "./GameCard";

export default function GamesOnSale() {
  const gamesOnSale = useGameStore((s) => s.gamesOnSale);
  const featuredSaleGames = useGameStore((s) => s.featuredSaleGames);

  return (
    <section className="section">
      <div className="section-header">
        <h2 className="section-title">
          Game on sale <span className="arrow-link">›</span>
        </h2>
        <div className="swiper-nav-btns">
          <button className="swiper-nav-btn prev-sale">‹</button>
          <button className="swiper-nav-btn next-sale">›</button>
        </div>
      </div>

      {/* Small Cards Slider */}
      <Swiper
        modules={[Navigation]}
        slidesPerView={"auto"}
        spaceBetween={16}
        navigation={{ prevEl: ".prev-sale", nextEl: ".next-sale" }}
        breakpoints={{
          320: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
          1280: { slidesPerView: 5 },
        }}
        className="game-swiper"
      >
        {gamesOnSale.map((game) => (
          <SwiperSlide key={game.id}>
            <GameCard game={game} size="small" />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Large Featured Cards Grid */}
      <div className="featured-grid">
        {featuredSaleGames.map((game) => (
          <GameCard key={game.id} game={game} size="large" />
        ))}
      </div>
    </section>
  );
}
