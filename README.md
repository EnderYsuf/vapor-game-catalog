# VAPOR - Digital Game Recommendation Library

A modern, responsive frontend digital game recommendation library built with **Next.js App Router**, **React**, **TypeScript**, and **Tailwind CSS**. Developed as a final project for the **"Introduction to Web Design"** course (Topic 6: *Digital Recommendation Library*) at Manash Kozybayev North Kazakhstan University.

## Live Demo

- **Vercel Deployment:** [https://vapor-game-catalog.vercel.app](https://vapor-game-catalog.vercel.app)
- **GitHub Repository:** [https://github.com/EnderYsuf/vapor-exam-project.git](https://github.com/EnderYsuf/vapor-exam-project.git)

## Purpose

VAPOR provides a clean, distraction-free game discovery experience inspired by horizontal store capsule layouts. Users can quickly search, filter by genre, sort titles, inspect detailed game overviews, and curate a session wishlist without page reloads.

## Features

- **Navbar Discovery & Live Search:** Filter games in real time by title or tags (`SearchInput`) and switch genres with live title counts via an accessible dropdown menu (`Navbar`).
- **Multi-Criteria Sorting:** Sort the catalog by **Default**, **Top Rated**, or **Newest First** release year.
- **Interactive Game Capsules & Smart Previews:** Clickable cards (`GameCard`) featuring emoji logos (with a `🎮` fallback), genre badges, ratings, and smart sentence previews that automatically append the next sentence if the first is shorter than 20 characters.
- **Detailed Spotlight Panel:** Clicking any game card smoothly scrolls to the top and opens a full overview panel (`GameDetail`) with multi-sentence descriptions, release metadata, tags, and a wishlist toggle.
- **Session Wishlist System:** Add or remove games from a personal wishlist, track saved counts in the navbar and hero banner, filter exclusively by wishlisted titles, or reset with dedicated empty-state actions.
- **Dynamic Recommendations:** Suggests top-rated games or titles matching the currently selected game's genre (`Recommendations`).
- **Mobile-First Responsive Design:** Tested across mobile (`360 px`), tablet (`768 px`), and desktop (`1280 px`) viewports with full keyboard navigation (`Enter`, `Space`, `Escape`, and `:focus-visible` states).

## Technologies Used

- **Framework:** Next.js (App Router)
- **Library:** React
- **Language:** TypeScript
- **Styling:** Tailwind CSS & CSS3 Custom Properties
- **Deployment & Version Control:** GitHub & Vercel

## Project Structure

```text
├── app/
│   ├── globals.css          # Base resets, CSS custom properties, and Tailwind CSS import
│   ├── layout.tsx           # Root HTML layout and page metadata
│   └── page.tsx             # Main page state management and layout composition
├── components/
│   ├── GameCard.tsx         # Clickable horizontal game capsule with smart description preview
│   ├── GameDetail.tsx       # Expandable spotlight panel for selected game overview
│   ├── GameList.tsx         # Responsive CSS Grid catalog and empty states
│   ├── HeroBanner.tsx       # Library summary banner with live stats and quick-sort action
│   ├── Navbar.tsx           # Sticky navigation bar with Discover dropdown, search, and wishlist
│   ├── Recommendations.tsx  # Dynamic genre/rating-based game suggestions
│   └── SearchInput.tsx      # Accessible search form control
├── data/
│   └── games.ts             # Typed dataset of 10 curated games and extracted genres
└── types/
    └── game.ts              # TypeScript interface definitions
```

## Local Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/EnderYsuf/vapor-exam-project.git
   cd vapor-exam-project
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

4. **Verify production build:**
   ```bash
   npm run build
   ```

## Author

- **Yusuf Nechaev** - Group ISU-25  
- **Course:** Introduction to Web Design (Manash Kozybayev North Kazakhstan University, 2026)  
- **Instructor:** Semenyuk Vladislav
