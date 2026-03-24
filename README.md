# 🎮 Epic Games Store Clone

Next.js + Zustand project replicating the Epic Games landing page.

---

## 🚀 Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open in browser
http://localhost:3000
```

---

## 📁 Project Structure

```
epic-games/
├── app/
│   ├── page.jsx              ← Landing Page (Home)
│   ├── games/
│   │   └── page.jsx          ← Games Showcase Page
│   ├── layout.jsx            ← Root Layout (Navbar included here)
│   └── globals.css           ← All global styles
│
├── components/
│   ├── Navbar.jsx            ← Top + Bottom nav bar
│   ├── HeroBanner.jsx        ← Auto-sliding hero with sidebar
│   ├── GameCard.jsx          ← Reusable game card component
│   ├── GamesOnSale.jsx       ← Sale slider + featured grid
│   ├── FreeGames.jsx         ← Free games section
│   ├── TopSellersSection.jsx ← 3-col lists + featured cards
│   ├── GamesWithAchievements.jsx ← Achievements slider + catalog
│   └── Footer.jsx            ← Social + links + copyright
│
├── store/
│   └── useGameStore.js       ← Zustand global state
│
├── data/
│   └── mockData.js           ← All mock game data
│
└── public/
    └── images/               ← Put your own game images here
```

---

## 🖼️ Adding Your Own Images

All image `src` attributes use placeholder Unsplash URLs.
To use your own images:

1. Put images in `public/images/` folder
2. Replace URLs in `data/mockData.js`:
   ```js
   image: "/images/your-game-image.jpg"
   ```

---

## 🗂️ Zustand Store

`store/useGameStore.js` manages:
- `heroGames` — hero slider data
- `gamesOnSale` — sale section data
- `freeGames` — free games data
- `topSellers / bestSellers / topUpcoming` — list sections
- `gamesWithAchievements` — achievements section
- `cart` — add/remove from cart
- `wishlist` — add/remove from wishlist
- `activeHeroIndex` — current hero slide

---

## 📄 Pages

| Route | Component |
|-------|-----------|
| `/` | Landing Page (Hero, Sale, Free, Sellers, Achievements, Footer) |
| `/games` | Games Showcase Grid |

---

## 📦 Libraries Used

| Library | Purpose |
|---------|---------|
| `next` | React framework, file-based routing |
| `zustand` | Global state management |
| `swiper` | Touch-friendly sliders/carousels |
