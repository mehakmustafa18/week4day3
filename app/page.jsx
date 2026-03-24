import HeroBanner from "../components/HeroBanner";
import GamesOnSale from "../components/GamesOnSale";
import FreeGames from "../components/FreeGames";
import TopSellersSection from "../components/TopSellersSection";
import GamesWithAchievements from "../components/GamesWithAchievements";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <main className="main-content">
        <HeroBanner />
        <GamesOnSale />
        <FreeGames />
        <TopSellersSection />
        <GamesWithAchievements />
      </main>
      <Footer />
    </>
  );
}
