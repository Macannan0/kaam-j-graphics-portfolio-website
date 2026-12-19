/* =============================================================
   PORTFOLIO DATA: the only file you edit to add new designs
   -------------------------------------------------------------
   HOW TO ADD A DESIGN
   1. Put the image in:  assets/images/portfolio/
        Easiest:  send Claude the design and it prepares three
                  web sizes for you (name.webp, name-900.webp, name-480.webp)
                  then write   file: "name"
        By hand:  drop in ONE image (jpg / png / webp) and write
                  image: "assets/images/portfolio/your-file.jpg"
   2. Copy one { ... } block below, paste it, change the values.
   3. Save. Gallery, filters and hero showcase update automatically.

   FIELDS
   title        Name of the piece
   category     One of the keys in CATEGORIES below
   type         Short label, e.g. "Event flyer"
   file         Base name of the three prepared sizes   (or use image)
   image        Path to a single image file              (or use file)
   width/height Pixel size of the full image (stops the page jumping while loading)
   description  Optional short note about the project
   featured     true = also appears in the moving hero showcase
   Order in this list = order on the website.
   ============================================================= */

window.CATEGORIES = {
  church:       "Church & Ministry",
  promotional:  "Promotions & Ads",
  celebrations: "Celebrations"
};

window.PROJECTS = [
  {
    title: "Christ Crusade",
    category: "church", type: "Event flyer",
    file: "christ-crusade", width: 1080, height: 1080,
    description: "Flyer for a joint hall crusade, built around a bold display title, a clear theme panel and the event dates.",
    featured: true
  },
  {
    title: "Photo Shoot Session",
    category: "promotional", type: "Promotional ad",
    file: "photo-shoot-session", width: 950, height: 1090,
    description: "Booking advert for a photography studio, presenting its services and contact details.",
    featured: true
  },
  {
    title: "Ruach Encounter: Called to Reflect",
    category: "church", type: "Event flyer",
    file: "ruach-encounter-called-to-reflect", width: 1000, height: 1080,
    description: "Speaker-led programme flyer with the theme, date and Telegram meeting details.",
    featured: true
  },
  {
    title: "Revival Friday",
    category: "church", type: "Event flyer",
    file: "revival-friday", width: 1000, height: 1145,
    description: "Prayer meeting flyer set in an elegant serif, with the theme scripture, date and time.",
    featured: true
  },
  {
    title: "Happy 35th Anniversary: Bishop Moses Opoku",
    category: "celebrations", type: "Anniversary graphic",
    file: "happy-35th-anniversary", width: 960, height: 1280,
    description: "Anniversary tribute for Bishop Moses Opoku of Glorious Temple of God Ministry Int'l, pairing a bold 35th headline and a written tribute with a cut-out portrait.",
    featured: true
  },
  {
    title: "Graduate With Us",
    category: "promotional", type: "Promotional ad",
    file: "graduate-with-us", width: 1020, height: 1431,
    description: "Graduation photography advert presenting six package tiers with their prices.",
    featured: true
  },
  {
    title: "Exposition of Theme: Gents' Wing",
    category: "church", type: "Event flyer",
    file: "exposition-of-theme-gents-wing", width: 935, height: 1080,
    description: "Theme exposition flyer in a gold-and-plum palette, with the theme statement and event details.",
    featured: true
  },
  {
    title: "Shiloh Encounter",
    category: "church", type: "Event flyer",
    file: "shiloh-encounter", width: 1030, height: 1080,
    description: "Bright, high-energy programme flyer pairing the guest minister with a large display title.",
    featured: true
  },
  {
    title: "RepairNear App",
    category: "promotional", type: "App promotion",
    file: "repairnear-app", width: 1080, height: 1080,
    description: "Download campaign graphic with app screens, a QR code and store badges.",
    featured: true
  },
  {
    title: "Bible Study: The Principle of Giving",
    category: "church", type: "Event flyer",
    file: "bible-study-principle-of-giving", width: 1289, height: 1600,
    description: "Bible study flyer using a calm serif headline and lifestyle photography to introduce the topic.",
    featured: true
  },
  {
    title: "Worship Day",
    category: "church", type: "Event flyer",
    file: "worship-day", width: 1000, height: 1080,
    description: "Fresh green flyer for a worship programme, featuring the ministering guest.",
    featured: true
  },
  {
    title: "Chaplaincy Weekly Activities",
    category: "church", type: "Schedule graphic",
    file: "chaplaincy-weekly-activities", width: 991, height: 1424,
    description: "Weekly schedule graphic arranging four recurring activities into clear day-by-day blocks."
  },
  {
    title: "Ruach Encounter: Growing in the Knowledge of God",
    category: "church", type: "Event flyer",
    file: "ruach-encounter-growing-in-knowledge", width: 1000, height: 1080,
    description: "Programme flyer contrasting the speaker portrait with strong condensed typography."
  },
  {
    title: "Matriculate With Us",
    category: "promotional", type: "Promotional ad",
    file: "matriculate-with-us", width: 1020, height: 1090,
    description: "Matriculation photography advert showing three package options and booking details."
  },
  {
    title: "Exposition of Theme: Ladies' Wing",
    category: "church", type: "Event flyer",
    file: "exposition-of-theme-ladies-wing", width: 935, height: 1068,
    description: "Companion piece to the Gents' Wing flyer, in a soft pink-and-purple palette."
  },
  {
    title: "Dawn Meeting",
    category: "church", type: "Event flyer",
    file: "dawn-meeting", width: 1080, height: 1080,
    description: "Early-morning meeting flyer with the speaker, theme and scripture references."
  },
  {
    title: "Gents' & Ladies' Hub",
    category: "church", type: "Event flyer",
    file: "gents-and-ladies-hub", width: 991, height: 1080,
    description: "Two-speaker programme flyer mixing script lettering with bold display type."
  },
  {
    title: "Wear the White Coat With Us",
    category: "promotional", type: "Promotional ad",
    file: "wear-the-white-coat", width: 1080, height: 1080,
    description: "White-coat ceremony photography advert with tiered package pricing."
  },
  {
    title: "Bible Study: Reflecting Christ",
    category: "church", type: "Event flyer",
    file: "bible-study-reflecting-christ", width: 1000, height: 1080,
    description: "Clean, editorial Bible study flyer with the topic, date and Telegram details."
  },
  {
    title: "Ruach Encounter",
    category: "church", type: "Event flyer",
    file: "ruach-encounter-orange", width: 1080, height: 1080,
    description: "Bright orange-and-blue programme flyer with the speaker, date and venue."
  },
  {
    title: "Glorious Birthday",
    category: "celebrations", type: "Birthday graphic",
    file: "glorious-birthday", width: 911, height: 1080,
    description: "Personal birthday celebration graphic with a warm message and a playful +1 badge."
  }
];
