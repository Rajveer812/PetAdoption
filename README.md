<div align="center">
  <img src="https://raw.githubusercontent.com/Rajveer812/PetAdoption/main/public/favicon.svg" width="80" alt="PetHaven Logo" />
  <br/>
  <h1>🐾 PetHaven - Next-Gen Pet Adoption Platform</h1>
  <p><strong>A highly interactive, gamified, and cinematic web application built with React & Framer Motion.</strong></p>
</div>

---

## 🌟 Project Overview
**PetHaven** is not just another pet catalog. It is a premium, mobile-first adoption experience designed to build an emotional connection between users and pets before they even meet. By combining cutting-edge **Glassmorphism UI**, physics-based animations, and AI-driven interactions, PetHaven redefines how we find our furry forever friends.

---

## 🚀 Key Features

### 🎨 Ultra-Premium UI & Animations
* **Glassmorphism Aesthetic**: Built from the ground up using semi-transparent frosted glass UI elements (`backdrop-blur`) for a sleek, modern look.
* **Physics-Based Interactions**: Powered by **Framer Motion**, every button click, page transition, and swipe feels deeply tactile and satisfying.
* **Seamless Dark Mode**: Full system-wide Light/Dark mode toggling driven by custom CSS variables.

### 🎮 Gamified Discovery
* **The Matchmaker (Swipe-to-Adopt)**: A Tinder-style interface where users can swipe right to "Like" or swipe left to "Pass" on potential pets using spring physics.
* **Pet Reels**: A TikTok-style vertical, snap-scrolling video feed featuring auto-play logic and Instagram-style interactive overlay actions.

### 🤖 Intelligent & Interactive Elements
* **Context-Aware AI Chatbot**: A floating chatbot that dynamically parses the currently viewed pet’s attributes (Category, Breed, Age) to provide highly specific answers (e.g. recommending different diets for a senior cat vs. a puppy).
* **Virtual Pet Mini-Game**: A Tamagotchi-inspired component where users can "Feed", "Play", and "Pet" the animal, triggering floating emojis and raising a dynamic "Happiness Level" bar.

### ✍️ Cinematic Adoption Checkout Wizard
A multi-step, animated funnel replacing the standard, boring "Buy Now" button:
1. **AI Naming Assistant**: A simulated AI generator that randomly assigns majestic names (e.g., "Sir Pawsalot").
2. **Pickup Scheduler**: An interactive calendar UI for selecting the exact shelter pickup date.
3. **Digital Signature Pad**: An HTML5 `<canvas>` element that allows users to **physically draw their signature** using a mouse or touch screen to finalize the adoption papers!

### 💖 Impact & Community
* **Sponsorship & Micro-Donations**: Users who can't adopt can "Sponsor" a pet. Successfully donating triggers a massive, full-screen physics-based **Confetti Explosion** (`canvas-confetti`).
* **Our Impact Dashboard**: A dedicated analytics page featuring animated numbers and custom CSS bar charts tracking the shelter's success.
* **Gamified User Profile**: A customized dashboard showing adoption timelines, active fosters, and unlockable achievement badges.

### 🌍 Real-World Integrations
* **3D AR Viewer**: Uses Google's `<model-viewer>` to display a fully interactive 3D model of the pet directly in the browser.
* **Interactive Map**: Integration of a real Google Maps iframe embed for exact shelter location routing.

---

## 💻 Technology Stack
* **Frontend**: React.js (v19)
* **Routing**: React Router DOM (v7)
* **Styling**: Tailwind CSS (v4) & Custom Vanilla CSS
* **Animations**: Framer Motion
* **State Management**: React Context API (Global state for Cart, Wishlist, Theme)
* **Icons**: Lucide React
* **Effects**: Canvas Confetti

---

## 🛠️ Local Development

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Rajveer812/PetAdoption.git
   ```
2. **Navigate to the project directory:**
   ```bash
   cd PetAdoption
   ```
3. **Install dependencies:**
   ```bash
   npm install
   ```
4. **Start the development server:**
   ```bash
   npm run dev
   ```
5. **Open your browser:** Navigate to `http://localhost:5173`

---

<div align="center">
  <p>Built with ❤️ by Rajveer.</p>
</div>
