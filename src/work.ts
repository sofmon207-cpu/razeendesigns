export type Artwork = { title: string; src: string; featured?: boolean; note?: string; before?: string };

export const collections: { name: string; items: Artwork[] }[] = [
  {
    name: "Thumbnails",
    items: [
      { title: "Fortnite — 1 HP", src: "/work/fortnite-1-hp.webp", note: "I put the nearly empty health bar above the attacker. Your eye goes from Jonesy’s expression to the last sliver of red, then down to the shot coming through the wall.", featured: true },
      { title: "Minecraft — One Life", src: "/work/minecraft-one-life.webp", before: "/work/minecraft-before.webp", note: "The lava tells you what could go wrong. I placed ONE LIFE in the open sky so you know how much the jump matters without covering the landing or the chest.", featured: true },
      { title: "League of Legends — Baron Steal", src: "/work/league-of-legends-baron-steal.webp", featured: true },
      { title: "Rainbow Six Siege — 1v5 Clutch", src: "/work/rainbow-six-siege-1v5-clutch.webp", featured: true },
      { title: "GTA VI — Trailer Review", src: "/work/gta-vi-trailer-review.webp" },
      { title: "GTA VI — Player Guide", src: "/work/gta-vi-player-guide.webp" },
      { title: "Travel Vlog", src: "/work/travel-vlog.webp" },
      { title: "Another Podcast", src: "/work/another-podcast.webp" },
    ],
  },
  {
    name: "Logos",
    items: [
      { title: "Deadly Sniper", src: "/work/deadly-sniper.webp", featured: true },
      { title: "Shiragiku", src: "/work/shiragiku.webp", note: "I framed the astronaut in a sharp crest and repeated its purple edges in the lettering. The bright outline keeps the mascot separate from the galaxy behind it.", featured: true },
      { title: "Night Hunter", src: "/work/night-hunter.webp" },
      { title: "Shadow Reaper", src: "/work/shadow-reaper.webp" },
      { title: "Venom Strike", src: "/work/venom-strike.webp" },
      { title: "AR Foods", src: "/work/ar-foods.webp" },
      { title: "Verilynq", src: "/work/verilynq-light.webp" },
      { title: "Red Hook Detail Co", src: "/work/red-hook-detail-co.webp" },
    ],
  },
  {
    name: "Posters",
    items: [
      { title: "The Last Signal", src: "/work/the-last-signal.webp" },
      { title: "Quaid-e-Azam", src: "/work/quaid-e-azam.webp" },
      { title: "Noire — Titanium Watch", src: "/work/noire-titanium-watch.webp" },
    ],
  },
  {
    name: "Mockups",
    items: [
      { title: "AR Foods — Signage", src: "/work/ar-foods-signage.webp" },
      { title: "Verilynq — Hoodie", src: "/work/verilynq-hoodie.webp" },
      { title: "Verilynq — Cap", src: "/work/verilynq-cap.webp" },
      { title: "Verilynq — Business Card", src: "/work/verilynq-business-card.webp" },
      { title: "Verilynq — Mug", src: "/work/verilynq-mug.webp" },
      { title: "Verilynq — Desktop", src: "/work/verilynq-desktop.webp" },
    ],
  },
  {
    name: "Social media",
    items: [
      { title: "Power Bank", src: "/work/power-bank.webp" },
      { title: "Smart Watch", src: "/work/smart-watch.webp" },
    ],
  },
  {
    name: "Stream graphics",
    items: [
      { title: "Chilrando — Stream Overlay", src: "/work/chilrando-stream-overlay.webp" },
    ],
  },
  {
    name: "Mobile UI",
    items: [
      { title: "Fitness — Welcome", src: "/work/fitness-welcome.webp" },
      { title: "Fitness — Sign In", src: "/work/fitness-sign-in.webp" },
      { title: "Fitness — Dashboard", src: "/work/fitness-dashboard.webp" },
      { title: "Music — Welcome", src: "/work/music-welcome.webp" },
      { title: "Music — Sign In", src: "/work/music-sign-in.webp" },
      { title: "Music — Dashboard", src: "/work/music-dashboard.webp" },
    ],
  },
  {
    name: "Photo editing",
    items: [
      { title: "After the Rain", src: "/work/after-the-rain.webp" },
      { title: "Mountain Ridge", src: "/work/mountain-ridge.webp" },
      { title: "City Window", src: "/work/city-window.webp" },
    ],
  },
];
