# walk through memory lane 🌸

A personalized NFC-triggered memory website for friends.

## How to add your photos & captions

**You only ever need to touch one file: `src/memories.js`**

1. Drop your photos into `src/assets/<friendname>/`
   ```
   src/assets/julia/disneyland.jpg
   src/assets/julia/birthday.jpg
   src/assets/chelle/graduation.jpg
   ```

2. Open `src/memories.js` and uncomment + fill in each friend's section:
   ```js
   import julia1 from "./assets/julia/disneyland.jpg";
   import julia2 from "./assets/julia/birthday.jpg";

   export const julia = {
     name: "Julia",
     cards: [
       {
         images: [julia1, julia2],
         caption: "we stood in that line for 2 hours and it was absolutely worth it",
       },
       // add more cards...
     ],
   };
   ```

3. Each card supports 1–4 images. They display as a polaroid grid automatically.

## Local preview

```bash
npm install
npm run dev
```

Then open:
- `http://localhost:5173/memory-lane/#julia` — Julia's page
- `http://localhost:5173/memory-lane/#chelle` — Richelle's page
- etc.

## Deploy to GitHub Pages

1. Create a GitHub repo named `memory-lane`
2. Push this folder to it
3. Go to repo Settings → Pages → Source: **GitHub Actions**
4. Push to `main` — it auto-deploys ✓

Your live URLs will be:
```
https://<your-username>.github.io/memory-lane/#julia
https://<your-username>.github.io/memory-lane/#chelle
```

Program each NFC sticker with the matching URL and stick it to the laser-cut card.

## NFC sticker URLs to program

| Friend     | URL                                                    |
|------------|--------------------------------------------------------|
| Julia      | `https://<username>.github.io/memory-lane/#julia`      |
| Richelle   | `https://<username>.github.io/memory-lane/#chelle`     |
| Josephine  | `https://<username>.github.io/memory-lane/#josephine`  |
| Hanzel     | `https://<username>.github.io/memory-lane/#hanzel`     |
| Agatha     | `https://<username>.github.io/memory-lane/#agatha`     |
