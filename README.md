# KAAM-J GRAPHICS: Portfolio Website

The portfolio website of **KAAM-J GRAPHICS**, the graphic design brand of
Kofi Annan Akpah Michael John. KAAM-J is built from his initials.

Built with plain **HTML, CSS and JavaScript**. No frameworks and no build step:
open `index.html` and it works.

## Run it on your computer

1. Open this folder in **VS Code**.
2. Install the **Live Server** extension (once).
3. Right-click `index.html` and choose **Open with Live Server**.

The page reloads automatically every time you save a file.

## Add a new design to the portfolio

1. Put the image in `assets/images/portfolio/`.
2. Open `js/projects.js`, copy one `{ ... }` block, paste it where you want the
   design to appear, and change the title, category, file name and size.
3. Save. The gallery, filters and hero showcase update automatically.

Full instructions are at the top of `js/projects.js`.

## Folder structure

```
index.html              the page: all sections
css/style.css           all styling (brand colours & fonts in section 2)
js/projects.js          portfolio data: edit this to add designs
js/portfolio.js         gallery, filters and full-size viewer
js/main.js              header, mobile menu, hero showcase, About tabs
assets/
  fonts/                Anton + Archivo (self-hosted, SIL Open Font License)
  images/branding/      logo, favicon, app icons
  images/portfolio/     designs in three web sizes (.webp, -900.webp, -480.webp)
  images/profile/       portrait photo goes here
```

## Status

Done: header and navigation, hero, About, Portfolio.
In progress: Services, Contact (with enquiry form), Footer.

## Credits

Development approach based on a personal-portfolio tutorial by the
Easy Tutorials YouTube channel, redesigned and extended for KAAM-J GRAPHICS.
Fonts: Anton and Archivo, both under the SIL Open Font License (licences in `assets/fonts/`).
