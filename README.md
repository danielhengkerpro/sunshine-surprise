# Sunshine Surprise

Build a single-page, mobile-first birthday surprise website called "Happy Birthday, Sunshine" — a digital birthday experience designed to be opened on a phone (optimized for 320px–768px screens, TikTok traffic). Deliver the entire application as a single, fully functional `index.html` file containing HTML, inline CSS, and JavaScript (or React via CDN) so it can be opened directly in a browser without any build setup. It must feel warm, joyful, emotional, and premium. Use a soft pastel pink → peach → cream gradient background (linear-gradient, no harsh color stops). Fonts: "Parisienne" or "Great Vibes" for large script headings, "Dancing Script" for romantic accents, "Quicksand" for body text — load from Google Fonts.

### CRITICAL — THE FLOATING PETALS (most important visual element)

Do NOT use flower emojis (no 🌸 🌺 🌷 🌼 🏵️) anywhere in the design. Instead, create custom soft-textured petals:

- Render each petal as an inline SVG with a smooth petal shape (rounded teardrop / 5-petal blossom silhouette) filled with a soft radial or linear gradient (white → blush pink #FFC9DE, or white → soft peach #FFE3D0) and a gentle blur filter (feGaussianBlur or CSS filter: blur(0.5px)) so they look delicate, silky, almost watercolor.

- Petal texture must look soft and matte — like tissue paper or silk — never glossy, never cartoonish.

- 3–4 petal variants: a single rounded petal, a small 4-petal blossom, a curled petal (path with a slight fold), and a tiny scattered petal.

- Animate them falling continuously from top to bottom of the viewport: each petal gets a random horizontal start position, random size (12–30px), random fall duration (9–20s), a gentle sway (translateX oscillation via CSS keyframes with custom properties) and a slow spin/rotation. Layered opacity 0.45–0.75 for depth. Staggered delays so the screen is never empty.

- Density: ~16–20 petals on mobile, ~30 on desktop. They must stay subtle — background ambience.

- Additionally, float 3–5 soft pastel balloons (inline SVG — rounded balloon shape with a small knot and curved string, pastel pink/peach/lavender fills with a subtle vertical highlight) drifting slowly upward from the bottom; very subtle, low opacity, no emojis.

- Respect prefers-reduced-motion: reduce petal count and speed if the user has that setting.

### COLOR PALETTE & STYLING

Use these exact values as CSS variables:

--pink: #FFB6D9, --pink-soft: #FFE5EC, --hot: #FF69B4, --gold: #FFD9A0, --peach: #FFD9C4, --cream: #FFF8F3, --ink: #4A3B5C, --ink-soft: #8A7A9C

Cards: frosted glass effect (rgba(255,255,255,0.72) + backdrop-filter blur(14px) + 1px white border), soft shadows (0 12px 44px rgba(255,170,190,0.22)), radius 22px.

### EXPERIENCE FLOW (5 stages, in order)

1. Loading screen — full-screen soft gradient; a gently pulsing gift box (inline SVG — soft pink box with a ribbon, subtle scale pulse) above the script text "Preparing your surprise" with animated dots. Auto-fades after ~1.5s.

2. Password screen — frosted glass card: floating small cake icon (inline SVG, not emoji), script title "This one's for you", subtitle "Enter the date that made the world luckier", centered numeric PIN input (4–6 digits), gradient "Open" button (pink #FF9FCB → #E0559E, soft shadow, press-down scale). Hint below: "Hint: your birthday (MMDD) 🤫". Wrong password: shake the card and show "Hmm, not quite… try again 💗". Submit via button or Enter. Password: "0520" (configurable).

3. Gift box reveal — after unlock, show a CSS/SVG gift box (no photos): a soft pink gift box with ribbon, gently floating. Tap it: the lid pops up and rotates slightly (springy cubic-bezier(0.34,1.56,0.64,1)), a burst of small pastel confetti pieces (SVG rectangles/triangles/circles in pink, peach, lavender, gold) explodes upward and falls with gravity, and a "Happy Birthday!" banner in script font rises from inside the box. Below: "Tap the gift 🎁" pulsing gently. After ~1.4s, fade the whole screen out and reveal the main page.

4. Main page — sections scroll vertically (below).

5. Music — floating circular glass button fixed bottom-right (🎵 icon), accounting for safe-area-inset-bottom. Unlocks AudioContext on first user tap (e.g. Password or Gift tap) to satisfy iOS/Android autoplay policy. Music starts, loops, toggle mute/unmute, subtle pulsing ring while playing. Audio source: "music.mp3" in project root; if missing, show a one-time toast "Add music.mp3 next to this file 💿" — never throw console errors.

### MAIN PAGE SECTIONS (in order)

1. Hero — big script headline "Happy Birthday" (Parisienne, clamp(44px,11vw,68px)), recipient's name beneath in a gradient script (pink → gold), an age badge (soft gold pill: "Turning 21 ✨" — SVG sparkle, not emoji), subtitle in Dancing Script "Another year of you — and the world keeps getting luckier". Centered, generous padding, with text-wrap: balance.

2. Countdown card — frosted glass card: "Counting down to your next chapter" in script, with a live countdown (days : hours : minutes : seconds, Quicksand bold, gradient pink→gold numbers) until the next birthday (computed from a configurable birth date). If today IS the birthday: show "IT'S YOUR DAY! 🎉" with a gentle bounce instead.

3. Birthday letter — cream paper card (slightly rotated -1deg, double border, subtle paper texture via repeating-linear-gradient) with 5 warm paragraphs in Dancing Script (22px). Paragraphs fade up one by one on scroll (IntersectionObserver, stagger 150ms).

4. Why you're amazing — script heading, grid (1 col mobile, 2 cols ≥520px) of 6 tap-to-flip cards. Front: pastel circle + small line SVG icon (star, heart, sun, smile, book, music note) + short title. Tap flips 180° in 3D (perspective + preserve-3d + rotateY) to reveal a handwritten-style compliment on the back. Springy cubic-bezier(0.34,1.56,0.64,1).

5. Photo gallery — heading "Memories with you", horizontal snap-scroll row of polaroid frames (white frame, 8px padding, script caption, each rotated -3deg to +3deg). Photos from a configurable URL array with captions; empty slot = soft pastel gradient placeholder with a delicate line-art camera SVG.

6. Your journey — vertical 2px gradient line (pink → gold), 4 milestone dots (pulsing sparkle dot), cards alternating left/right on desktop, stacked left on mobile. Each: year (Quicksand bold, hot pink), title (script), short text. Slide-in on scroll.

7. Cake finale (signature moment) — a large inline SVG birthday cake (soft pink frosting, cream layers, gold accents) with 4–5 lit candles. Flame = small SVG teardrop with a flicker animation. Above it, script text: "Make a wish…". The entire cake is tappable: on tap, the candle flames flicker and fade out one by one (each with a tiny smoke puff — soft gray-white SVG circle fading up), then a big confetti explosion (30+ pastel SVG pieces bursting with random velocities, rotation, gravity fall) plus "Happy Birthday, [name]! 🎉" fades in with "Your wish is on its way ✨". Include a small "Relight candles 🕯️" button afterwards so the user can replay the effect. Make the whole cake a ≥44px touch target; add a hint below: "tap the cake to blow the candles".

8. Footer — tiny centered "made with love" in Dancing Script.

### INTERACTIONS & MOTION RULES

- All scroll reveals use IntersectionObserver (threshold ~0.15), add a "visible" class, then unobserve. Start: opacity 0 + translateY(28px). Transition: 0.8s, cubic-bezier(0.22,1,0.36,1).

- Springy cubic-bezier(0.34,1.56,0.64,1) for taps/presses; buttery cubic-bezier(0.65,0.05,0.36,1) for reveals. Buttons press down with scale(0.95).

- Confetti and candle flames are transform/opacity-only animations for smoothness on older phones.

- Pause heavy animations off-screen; keep petals and balloons running (transform-only, cheap).

- Zero console errors. All audio promises caught. Clean, commented code.

### EASY CUSTOMIZATION (build this in)

At the top of the script, create one clearly-commented CONFIG object:

const CONFIG = {

  recipientName: "Sunshine",

  senderName: "Yours, with love",

  ageText: "Turning 21 ✨",

  birthday: "2003-05-20",          // used for password, countdown, age

  password: "0520",                // hint: birthday MMDD

  passwordHint: "Your birthday (MMDD) 🤫",

  musicFile: "music.mp3",

  letter: [ /* 5 warm paragraphs */ ],

  reasons: [ /* 6 {icon,title,text} items */ ],

  photos: [ /* {src, caption} items — empty src = placeholder */ ],

  journey: [ /* 4 {year,title,text} items */ ],

  countdownEnabled: true,

  showCake: true

};

Every text, date, password, photo, and music file driven by this object — a non-coder personalizes the whole site in under 10 minutes by editing only these values. Render sections from CONFIG (map over arrays), never hardcode content.

### DEFAULT BIRTHDAY COPY

- Letter: (1) "Happy birthday to the person who makes life softer, brighter, and so much more fun." (2) "I hope this year gives you everything you give everyone else — love, laughter, and a little bit of magic." (3) "Thank you for being you: the kind of person the world needs more of." (4) "May your cake be sweet, your wishes come true, and your year be full of golden hours." (5) "I'll be right here cheering for you — today and every day after."

- Reasons: (1) "Your smile" — "It lights up every room you walk into." (2) "Your heart" — "So much kindness in one person." (3) "Your laugh" — "My favorite sound in the world." (4) "Your spirit" — "Nothing can dim your light." (5) "Your dreams" — "Watching you chase them is a gift." (6) "Just you" — "The world is better with you in it."

- Journey: (1) "The beginning" — "A star was added to the world." (2) "Growing up" — "Little by little, becoming unforgettable." (3) "The adventures" — "Every year better than the last." (4) "Today" — "The best chapter is just starting."

- Photos: 6 slots — "little you", "growing up", "party days", "golden hours", "our favorite times", "today, and forever more".

### TECHNICAL REQUIREMENTS

- Mobile-first: test at 320px, 375px, 768px. No horizontal overflow. Touch targets ≥44px. Safe-area padding for notched phones (`env(safe-area-inset-*)`).

- Desktop ≥900px: content max-width 640px centered; gallery/timeline adapt gracefully.

- No external images except Google Fonts and the user's own photos/music. All petals, balloons, cake, candles, confetti, icons are inline SVG. No stock photos, no emoji graphics for decorative elements.

- No console errors, no unhandled promise rejections. Handle missing music/photos gracefully.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/88fcc82f-0e8d-4a43-ae08-de21542388dd).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
