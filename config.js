/**
 * ✨ EDIT THIS FILE to customize the birthday greeting! ✨
 *
 * This is the ONLY file you need to modify.
 * No need to touch HTML, CSS, or any other JavaScript files.
 *
 * AVAILABLE SECTION TYPES:
 *   "greeting"      → Opening greeting with recipient's name
 *   "announcement"  → Birthday announcement text
 *   "chatbox"       → Chat message with typing animation
 *   "ideas"         → Sequential text reveals, one by one
 *   "quote"         → Styled quote card with optional author
 *   "countdown"     → Animated 3-2-1 countdown
 *   "stars"         → Twinkling stars background
 *   "fireworks"     → Colorful firework sparks burst
 *   "balloons"      → Floating balloon animation
 *   "profile"       → Profile photo with birthday wish
 *   "confetti"      → Confetti burst animation
 *   "closing"       → Closing message with replay button
 *
 * HOW TO USE:
 *   REMOVE a section  → Delete its object from the sections array
 *   DUPLICATE          → Copy-paste any section object
 *   REORDER            → Move the section object up/down in the array
 *   EDIT TEXT          → Change the string values
 */

const CONFIG = {
  // ── Recipient Info ────────────────────────────────────────────
  name: "Medina Sayang",
  photo: "./img/medina2.jpeg",       // Place your photo in the img/ folder
  music: "./music/hbd.mpeg",      // Place your music in the music/ folder

  // ── Theme Colors ──────────────────────────────────────────────
  // A toggle button lets the viewer switch between dark & light mode.
  colors: {
    primary: "#f472b6",           // Main accent color (rose pink)
    accent: "#60a5fa",            // Secondary accent color (sky blue)
    dark: {
      background: "#0f172a",      // Slate 900
      text: "#f1f5f9",            // Slate 100
    },
    light: {
      background: "#fafaf9",      // Stone 50
      text: "#1e293b",            // Slate 800
    },
  },

  // ── Default Color Mode ────────────────────────────────────────
  // Options: "dark" or "light"
  defaultMode: "dark",

  // ── Sections ──────────────────────────────────────────────────
  // Add, remove, duplicate, or reorder as you wish!
  sections: [
    {
      type: "greeting",
      title: "Hi",
      subtitle: "Sayangkuhh yang paling akuu Banggakan",
    },
    {
      type: "countdown",
      from: 3,                    // Countdown from this number
      goText: "🎂",              // Text shown after countdown ends
    },
    {
      type: "announcement",
      text: "Happy Birthday Medina Sayang!! :D",
    },
    {
      type: "chatbox",
      message:
        "Happy birthday to youu Sayang!! Semoga Tahun ini menjadikan kamu perempuan yag kuat yaa, semoga setiap langkahmu dipenuhi senyum, setiap harimu dipenuhi kehangatan, dan setiap momenmu dipenuhi kebahagiaan yang tak ada habisnya, semakin berbakti kepada orang tuayaa, dan semoga tetap menjadi muslimah yang bertakwa yaa sayang!, Kamu pantas mendapatkan semua hal terbaik di dunia.",
      buttonText: "Send",
    },
    {
      type: "ideas",
      lines: [
        "Itu yang awalnya ingin aku lakukan.",
        "Tapi kemudian aku berhenti.",
        "Aku sadar, aku ingin melakukan sesuatu yang lebih <strong>special</strong>.",
        "Because,",
        "Hari ini, kemarin, dan selamanya, kamu yang paling spesial <span>:)</span>",
      ],
      bigLetters: "SO",
    },
    {
      type: "quote",
      text: "Selamat ulang tahun, my favorite person. Terima kasih sudah jadi rumah paling nyaman buat aku, Usia boleh bertambah, tapi cintaku ke kamu nggak pernah berkurang. Semoga hubungan kita makin erat dan penuh warna:)",
      author: "Abang_rzl",
    },
    {
      type: "stars",
      count: 40,
    },
    {
      type: "balloons",
      count: 25,
    },
    {
      type: "profile",
      wishTitle: "Happy Birthday!",
      wishText: "Sayangkuhhh jadilah pribadi yang lebih baik okkeyyy abang di sampingmuu! ;)",
    },
    {
      type: "fireworks",
      count: 24,
    },
    {
      type: "confetti",
      count: 9,
    },
    {
      type: "closing",
      text: "Semoga semua doa dan harapanmu terkabul. Kecuali kalau kamu berdoa minta pacar baru, itu tidak bisa diproses. 😤❤️.",
      replayText: "ILOVE YOUUU MEDINA SAYANG❤️",
    },
  ],
};
