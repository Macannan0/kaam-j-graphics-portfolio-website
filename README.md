# KAAM-J GRAPHICS: Portfolio Website

The portfolio website of **KAAM-J GRAPHICS**, the graphic design brand of
Kofi Annan Akpah Michael John. KAAM-J is built from his initials.

**Live site:** https://macannan0.github.io/kaam-j-graphics-portfolio-website/

Built with plain **HTML, CSS and JavaScript**. No frameworks and no build step:
open `index.html` and it works.

The site has five pages: Home, About, Portfolio, Services and Contact.

## Run it on your computer

1. Open this folder in **VS Code**.
2. Install the **Live Server** extension (once).
3. Right-click `index.html` and choose **Open with Live Server**.

The page reloads automatically every time you save a file.

## Add a new design to the portfolio

1. Put the image in `assets/images/portfolio/`.
2. Open `js/projects.js`, copy one `{ ... }` block, paste it where you want the
   design to appear, and change the title, category, file name and size.
3. Save. The Portfolio gallery, the filters, the Services previews, the hero
   showcase and the six "Recent designs" on Home all update automatically.

Full instructions are at the top of `js/projects.js`.

## Folder structure

```
index.html              Home: hero, recent designs, call to action
about.html              About: name story, photo collage, tabs
portfolio.html          Portfolio: full gallery with filters
services.html           Services, process and pricing
contact.html            Contact details and the enquiry form
css/style.css           all styling (brand colours & fonts in section 2)
js/projects.js          portfolio data: edit this to add designs
js/portfolio.js         gallery, filters, Services previews and full-size viewer
js/main.js              header, mobile menu, hero showcase, About tabs,
                        enquiry form, photo collage, scroll animations
assets/
  fonts/                Anton + Archivo (self-hosted, SIL Open Font License)
  images/branding/      logo, favicon, app icons
  images/portfolio/     designs in three web sizes (.webp, -900.webp, -480.webp)
  images/profile/       photos of Michael for the About collage
```

### Header and footer

The header (menu) and footer are written out on every page. If you change a menu
item, a footer link or a contact link there, make the same change in all five
HTML files. Each page marks its own menu item with `aria-current="page"`.

### Linking to one category

`portfolio.html?filter=church` opens the Portfolio with that category chosen.
The categories are `church`, `promotional` and `celebrations`, and the
"See examples" links on the Services page use them.

## Status

Live on GitHub Pages (published from the `main` branch; every push updates the
site within a minute or two).
Lighthouse on the live five-page site (December 2026): 99 to 100 for Performance
and 100 for Accessibility, Best Practices and SEO on every page, mobile and
desktop; no axe accessibility violations.

## Photos and animation

- The About collage shows five photos at a time and swaps in the others from the
  list at the top of section 8 in `js/main.js`. Add or remove photos there.
- Animations switch off automatically for visitors whose phone or computer is
  set to reduce motion. Without JavaScript, everything is shown without animation.

## Changing contact details

- Contact links (WhatsApp, email, Instagram, TikTok, Pinterest, LinkedIn) are in
  `contact.html`, and again in the footer of all five pages.
- The enquiry form sends to the WhatsApp number and email set at the top of
  section 7 in `js/main.js`. The WhatsApp number is written as 233 (Ghana) followed
  by the number without its first 0.
- The form stores nothing and needs no server: it opens WhatsApp or the visitor's
  email app with their brief written out, and they tap Send there.

## Credits

Development approach based on a personal-portfolio tutorial by the
Easy Tutorials YouTube channel, redesigned and extended for KAAM-J GRAPHICS.
Fonts: Anton and Archivo, both under the SIL Open Font License (licences in `assets/fonts/`).
