# Kong SokChhean Portfolio

A single-page portfolio styled with [Tailwind CSS v4 Play CDN](https://tailwindcss.com/docs/installation/play-cdn). Open `index.html` in a browser with internet access.

```text
portfolio/
├── index.html             # Generated page for preview and hosting
├── src/
│   ├── layout.html        # Page shell, Tailwind theme, and section order
│   ├── components/
│   │   ├── header.html
│   │   ├── footer.html
│   │   ├── icons.html
│   │   └── project-dialog.html
│   └── sections/
│       ├── hero.html
│       ├── work.html
│       ├── about.html
│       └── contact.html
├── assets/
│   ├── images/
│   └── js/
│       └── main.js        # Mobile navigation, project dialogs, and contact preview
├── scripts/
│   └── build.mjs          # Assembles the HTML using Node.js
└── README.md
```

## Personalize the portfolio

- Edit the introduction and illustration in `src/sections/hero.html` and the bio in `src/sections/about.html`.
- Edit the projects in `src/sections/work.html`. Each project button’s `data-description` supplies its dialog text.
- Edit the contact fields in `src/sections/contact.html`. The form shows a local message preview and keeps the entries in the page.
- To add a section, create its HTML file in `src/sections/` and place its include marker in `src/layout.html`, such as `<!-- include: sections/new-section.html -->`.

After editing, regenerate the page with Node.js from the project root, then refresh the browser.

```sh
node scripts/build.mjs
```

<details>
<summary>Image generation prompts</summary>

The portfolio illustrations were created with the built-in image generation tool.

- [favicon.png](assets/images/favicon.png) — Use case: stylized-concept. Create a single browser-tab favicon for a designer named Kong. It must read clearly as a 16-pixel visual, so use exactly two large, clean forms: one rounded-square tile sculpted from deep burnt-orange polymer clay (brick rust #a9361b), with one large raised ivory uppercase letter K centered on its face. The K is heavy, simple geometric sans serif with a clean silhouette and generous width, filling about 64 percent of the tile height. The tile is centered, viewed straight on, with softly beveled clay edges and a restrained handmade matte surface. Use soft frontal studio lighting for high contrast, with volumetric depth only on the tile and letter. Square 1:1 framing, with the tile filling 90 percent of canvas width and height and preserving a small even margin on every side. Include real alpha transparency outside the rounded tile, including all four corners. No drop shadow beyond the tile, backdrop, floor, noise, other characters, surrounding marks, checkerboard, borders, or watermark. The sole visible text is “K”.
- [clay-portrait.webp](assets/images/clay-portrait.webp) — Create a square 1:1 transparent-background PNG hero illustration for a contemporary front-end developer portfolio. Use case: stylized-concept. A single imaginary 17-year-old Cambodian male student, depicted as a finely crafted 3D claymation sculpture. He has short softly tousled black hair, warm medium brown skin, slightly rounded natural youthful features, a gentle confident smile, and is wearing a fully opaque rust-orange overshirt over a cream crew-neck tee. Casual modest clothing. Frame him from mid-torso up, in a slight three-quarter turn with his eyes facing the viewer, holding a small closed deep espresso laptop close to his torso, with both visible hands resting naturally on the laptop and a tiny ivory `</>` symbol on its lid. Show complete silhouette including hair, shoulders, elbows and a clean sculpted lower edge. Centered composition with a small, even margin at every side. Realistic matte polymer clay texture with soft hand-shaped details, appealing stylized proportions, gallery-quality warm key light from the upper left with mild ambient fill, nuanced orange, cream, caramel and espresso colors. Match the craft and warmth of a clay sculpture photographed for an editorial design site. Include true alpha transparency everywhere outside the figure and laptop. No backdrop, colored rectangle, floor, platform, halo, drop shadow, checkerboard baked into the image, text, logos, or watermarks.
- [forma.jpg](assets/images/forma.jpg) — Landscape portfolio project thumbnail (4:3) for the fictional minimalist furniture shop Forma. Realistic editorial product photography on a warm taupe/beige plaster backdrop and matching floor, one striking sculptural chair with cream bouclé upholstery, dark espresso tubular wood frame, floor shadows from afternoon window light, architectural quiet luxury, ample negative space around the chair, art-directed magazine composition. No words, graphics, humans or watermarks.
- [pulse.jpg](assets/images/pulse.jpg) — Landscape portfolio project thumbnail (4:3) for Pulse, a fictional finance dashboard concept. Present a convincingly designed matte near-black analytics app window centered on a deep midnight olive green studio background, subtle perspective from the right, green line chart and small stacked panels in the UI, pale mint highlights, cinematic product mockup with pristine sharp edges. Keep all meaningful elements centered with breathing room so image remains clear at thumbnail scale. No floating decorative elements, no multiple devices, no large captions, no watermark.
- [fieldnotes.jpg](assets/images/fieldnotes.jpg) — Landscape 4:3 high-end editorial travel photograph for a fictional website project called Fieldnotes, misty layered volcanic mountains in muted olive and sage green at dawn, a lone trail walker in dark clothing with a small rust-orange backpack on a path in the foreground to convey scale, golden morning haze, nature photography, clean silhouette, natural analog film grain, full bleed visual, good composition at small thumbnail size. No words, logos or watermark.

</details>
