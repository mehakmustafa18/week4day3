"use client";
import useGameStore from "../store/useGameStore";

export default function HeroBanner() {
  const heroSidebar = useGameStore((s) => s.heroSidebar);
  const activeHeroIndex = useGameStore((s) => s.activeHeroIndex);
  const setActiveHeroIndex = useGameStore((s) => s.setActiveHeroIndex);

  const mainGame = {
    image: "/assets/17197708 1 (1).png",
    badge: "PRE-PURCHASE AVAILABLE",
    // title: "GOD OF WAR",
    description:
      "Kratos now lives as a man in the realm of Norse Gods and monsters. It is in this harsh, unforgiving world that he must fight to survive",
    cta: "PRE-PURCHASE NOW",
  };

  return (
    <section className="hero-section">
      {/* Main Hero — FIXED IMAGE */}
      <div className="hero-main">
        <div className="hero-img-wrap">
          <img src={mainGame.image} alt={mainGame.title} className="hero-img" />
          <div className="hero-overlay" />
          <div className="hero-content">
            <span className="hero-badge">{mainGame.badge}</span>
            <h2 className="hero-title">{mainGame.title}</h2>
            <p className="hero-desc">{mainGame.description}</p>
            <a href="#" className="hero-cta-btn">
              {mainGame.cta}
            </a>
          </div>
        </div>
      </div>

      {/* Sidebar — sirf highlight change hoti hai click pe */}
      <div className="hero-sidebar">
        {heroSidebar.map((game, i) => (
          <div
            key={game.id}
            className={`sidebar-item${i === activeHeroIndex ? " active" : ""}`}
            onClick={() => setActiveHeroIndex(i)}
          >
            <img src={game.image} alt={game.title} className="sidebar-thumb" />
            <span className="sidebar-title">{game.title}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
