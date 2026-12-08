/* =========================================================
   1. HERO SLIDER DATA (5 slides with varied headlines & copy)
   ========================================================= */
const heroSlides = [
  {
    tag: "Special Collection",
    title: "Bakers Oven\nBaking At Its Best",
    desc: "Celebrate your sweet moments with handcrafted premium cakes.",
    image: "4573-1796037681.webp",
    alt: "Lavender ombre anniversary cake",
  },
  {
    tag: "Trendy Cakes",
    title: "Designer Cakes\nMade To Remember",
    desc: "Handcrafted multi-tier & theme cakes tailored for your celebrations.",
    image: "4574-1796038680.webp",
    alt: "Couple photo frame cake",
  },
  {
    tag: "Fresh Every Morning",
    title: "Oven-Fresh Flavours\nEvery Single Day",
    desc: "Signature fruit, Biscoff, and chocolate cakes delivered across Gurgaon.",
    image: "iREbEn3QlKzHb17QIzQ4u0m8FIZ3VTBJlxXtkc2R.webp",
    alt: "Fresh fruit cake",
  },
  {
    tag: "Anniversary Specials",
    title: "Sweeten Every\nMilestone Together",
    desc: "Heart-shaped, rose-topped and photo cakes for your special day.",
    image: "4571-1796037502.webp",
    alt: "Cherry heart cake",
  },
  {
    tag: "Customized To Suit Your Taste",
    title: "You Dream It,\nWe Bake It Fresh",
    desc: "Tell us your idea and our cake experts will craft it just for you.",
    image: "4572-1796037592.webp",
    alt: "Pastel love mini cakes",
  },
];

/* =========================================================
   2. CAKES DATA (Best Seller, New Collections, Trending & Birthday Cakes)
   ========================================================= */
const cakes = [
  /* Best Seller */
  { id: 1, collection: "Best Seller", category: "Birthday Cakes", name: "Royal Caramel Cake", priceInr: 750, image: "RN28NiB4qY7WurnKLww5at3aKW4IaypOurJO8cPg.webp",
    flavour: "Caramel & Chocolate", pal: "caramel",
    desc: "Rich chocolate sponge layered with silky caramel cream and topped with crunchy almond flakes and chocolate shards." },
  { id: 2, collection: "Best Seller", category: "Birthday Cakes", name: "Lotus Biscoff Cake", priceInr: 900, image: "C2WKgUhnidxHhsk0u1v2iwaavS8sxpVAG3iIOyBw.webp",
    flavour: "Biscoff", pal: "caramel",
    desc: "Creamy caramelised biscuit frosting with a Biscoff spread drip, finished with crushed Lotus Biscoff crumble." },
  { id: 3, collection: "Best Seller", category: "Corporate Cakes", name: "Coffee Cappuccino Cake", priceInr: 700, image: "YzKpwT1v88E5fRQnRMX8y9XcoMFZIL82Y8w7206a.webp",
    flavour: "Coffee", pal: "coffee",
    desc: "Soft coffee-infused sponge with cappuccino cream rosettes and chocolate leaf garnish for coffee lovers." },
  { id: 4, collection: "Best Seller", category: "Birthday Cakes", name: "Fresh Fruit Cake", priceInr: 700, image: "iREbEn3QlKzHb17QIzQ4u0m8FIZ3VTBJlxXtkc2R.webp",
    flavour: "Vanilla & Mixed Fruits", pal: "fruit",
    desc: "Light vanilla sponge with whipped cream, loaded with seasonal fresh fruits and a crunchy almond border." },
  { id: 5, collection: "Best Seller", category: "Corporate Cakes", name: "Blackforest Cake", priceInr: 650, image: "zBcAsAnCJXlByqb7RFjvxgWqKqykzwIdBM8GTPON.webp",
    flavour: "Chocolate & Cherry", pal: "choc",
    desc: "The all-time classic: chocolate sponge, whipped cream, cherries and chocolate shavings with white chocolate curls." },

  /* New Collections */
  { id: 6, collection: "New Collections", category: "Anniversary Cakes", name: "Couple Photo Frame Cake", priceInr: 1950, image: "4574-1796038680.webp",
    flavour: "Vanilla with Red Velvet Hearts", pal: "redvelvet",
    desc: "A two-layer anniversary cake with an edible photo frame of your favourite picture, fondant hearts and fresh roses." },
  { id: 7, collection: "New Collections", category: "Wedding Cakes", alsoIn: "Anniversary Cakes", name: "Lavender Ombre Cake", priceInr: 1850, image: "4573-1796037681.webp",
    flavour: "Vanilla Blueberry", pal: "lavender",
    desc: "A soft lavender-to-white ombre cake decorated with pearls, a fresh white rose and baby's breath flowers." },
  { id: 8, collection: "New Collections", category: "Anniversary Cakes", name: "Pastel Love Cake", priceInr: 1090, image: "4572-1796037592.webp",
    flavour: "Vanilla Cream", pal: "pink",
    desc: "Cute heart-patterned pastel cake with swirl-textured top and golden foil accents, perfect for gifting." },
  { id: 9, collection: "New Collections", category: "Anniversary Cakes", name: "Cherry Heart Cake", priceInr: 1450, image: "4571-1796037502.webp",
    flavour: "Vanilla & Strawberry", pal: "strawberry",
    desc: "A heart-shaped cake with strawberry glaze centre, piped cream borders and glossy red cherries." },
  { id: 10, collection: "New Collections", category: "Birthday Cakes", name: "Red Rose Designer Cake", priceInr: 1600, image: "4570-1796037185.webp",
    flavour: "Red Velvet", pal: "redvelvet",
    desc: "Red velvet cake with cream cheese frosting, red velvet crumb border, fresh red roses and a personalised message." },

  /* Trending Cakes */
  { id: 11, collection: "Trending Cakes", category: "Birthday Cakes", name: "Mango Mania Cheese Cake", priceInr: 900, image: "5n40tlCDdlgxBv44HykdgqYNqNyVw3DNiexYn4Eb.webp",
    flavour: "Alphonso Mango & Cream Cheese", pal: "mango",
    desc: "Creamy mango cheesecake topped with swirled mango compote, whipped cream rosettes, pistachios and a glossy cherry." },
  { id: 12, collection: "Trending Cakes", category: "Corporate Cakes", name: "Lotus Biscoff Cheese Cake", priceInr: 1300, image: "0sPqczs8y09fV8cxloXpGh6mGIGBXTHeAH0SejKB.webp",
    flavour: "Lotus Biscoff & Cream Cheese", pal: "caramel",
    desc: "Velvety cheesecake on a Biscoff biscuit crust, topped with smooth Biscoff spread, white chocolate drizzle and crushed crumble." },
  { id: 13, collection: "Trending Cakes", category: "Anniversary Cakes", name: "4 Flavour Heart Cheese Cake", priceInr: 900, image: "skvPLmYLSKXjCsjYONW6lp9T2LdDLiHtZmWY3Elc.webp",
    flavour: "Blueberry, Cherry, Biscoff & Hazelnut", pal: "redvelvet",
    desc: "A heart-shaped four-in-one cheesecake featuring blueberry, cherry, Lotus Biscoff, and chocolate hazelnut quadrants." },
  { id: 14, collection: "Trending Cakes", category: "Birthday Cakes", name: "Mango Cheese Cake", priceInr: 900, image: "I4iBdno0MwTDTOCqpDcH2wbg00Prc1RWo175zdlb.webp",
    flavour: "Fresh Mango & Cream Cheese", pal: "mango",
    desc: "Silky cheesecake crowned with fresh mango cubes, mango glaze, whipped cream peaks, edible gold leaf and chocolate shards." },
  { id: 15, collection: "Trending Cakes", category: "Birthday Cakes", name: "Dino Bento Cake", priceInr: 650, image: "3348-1749133182.webp",
    flavour: "Vanilla Cream", pal: "green",
    desc: "Adorable mini lunchbox bento cake hand-piped with a cute green dinosaur and birthday cupcake, packed in a Bakers Oven box." },
  { id: 16, collection: "Trending Cakes", category: "Anniversary Cakes", name: "White Bento Cake", priceInr: 650, image: "3349-1749133243.webp",
    flavour: "Vanilla & Red Velvet", pal: "pink",
    desc: "Minimalist white-frosted bento cake dotted with tiny red buttercream hearts—ideal for intimate celebrations and gifting." },
  { id: 17, collection: "Trending Cakes", category: "Birthday Cakes", name: "Emoji in Love Bento Cake", priceInr: 650, image: "3350-1749133321.webp",
    flavour: "Vanilla Cream", pal: "pink",
    desc: "Playful Flork-style doodle bento cake with blushing pink hearts, packed in a cute Bakers Oven lunchbox." },
  { id: 18, collection: "Trending Cakes", category: "Birthday Cakes", name: "Washroom Bento Cake", priceInr: 650, image: "3351-1749133396.webp",
    flavour: "Vanilla Cream", pal: "cream",
    desc: "Hilarious crown-wearing doodle bento cake—a fun, lighthearted surprise for friends and sibling birthdays." },
  { id: 19, collection: "Trending Cakes", category: "Corporate Cakes", name: "Tiramisu Cake", priceInr: 1800, image: "Ax2mgbXhHcBu18oalMz9xvAy4xfQHSpjswxBTQ5X.webp",
    flavour: "Espresso, Mascarpone & Cocoa", pal: "coffee",
    desc: "Authentic coffee-soaked sponge and mascarpone cream dusted with rich cocoa, bordered with crisp ladyfinger biscuits." },
  { id: 20, collection: "Trending Cakes", category: "Birthday Cakes", name: "Nutella Crunch Cake", priceInr: 690, image: "EGgMJ2kyiMZsPcrZ9xnSorDmgLsFAJBFKA7ZJ0Xo.webp",
    flavour: "Nutella & Dark Chocolate", pal: "choc",
    desc: "Glossy dark chocolate and Nutella glaze cake finished with golden pearls, white chocolate discs and a crunchy brownie crumb border." },
  { id: 21, collection: "Trending Cakes", category: "Birthday Cakes", name: "Ferrero Rocher Cake", priceInr: 850, image: "NifKDESgOqAm5TgMaO5hI7T4G5BwAqEek3lB6moh.webp",
    flavour: "Hazelnut & Milk Chocolate", pal: "caramel",
    desc: "Smooth hazelnut chocolate truffle cake garnished with halved Ferrero Rocher pralines and crisp chocolate discs." },

  /* Birthday Cakes */
  { id: 22, collection: "Birthday Cakes", category: "Birthday Cakes", name: "Music Instrument Cake", priceInr: 5650, image: "4401-1785924200.webp",
    flavour: "Belgian Chocolate & Vanilla", pal: "cream",
    desc: "Custom designer birthday cake featuring handcrafted fondant grand piano, acoustic guitar, drum set and musical notes." },
  { id: 23, collection: "Birthday Cakes", category: "Birthday Cakes", name: "Red Guitar Cake", priceInr: 2950, image: "4403-2-1785925140.webp",
    flavour: "Chocolate Truffle", pal: "redvelvet",
    desc: "Electric red guitar-shaped fondant birthday cake with detailed strings, frets and pearl border—perfect for music lovers." },
  { id: 24, collection: "Birthday Cakes", category: "Birthday Cakes", name: "Lily Cake", priceInr: 2650, image: "4404-1786950971.webp",
    flavour: "Vanilla & Strawberry", pal: "pink",
    desc: "Elegant white buttercream cake adorned with fresh pink lilies, delicate sugar pearls and hand-piped birthday lettering." },
  { id: 25, collection: "Birthday Cakes", category: "Birthday Cakes", name: "Pink Lily Cake", priceInr: 2150, image: "4405-1786951036.webp",
    flavour: "Strawberry Cream", pal: "pink",
    desc: "Soft blush-pink ribbed cake finished with a sprinkle border and crowned with a blooming pink lily." },
  { id: 26, collection: "Birthday Cakes", category: "Birthday Cakes", name: "Birthday Queen Lily Cake", priceInr: 1800, image: "4406-1786951137.webp",
    flavour: "Vanilla & Mixed Berry", pal: "pink",
    desc: "Heart-shaped pastel pink vintage piped cake topped with a fresh magenta lily and personalised message." },
  { id: 27, collection: "Birthday Cakes", category: "Birthday Cakes", name: "Roblox Brick Wall Cake", priceInr: 2600, image: "4536-1795618827.webp",
    flavour: "Chocolate Fudge", pal: "blue",
    desc: "Vibrant sky-blue Roblox theme cake wrapped with a fondant brick wall, colourful building blocks and character toppers." },
  { id: 28, collection: "Birthday Cakes", category: "Birthday Cakes", name: "Roblox Character Cake", priceInr: 1950, image: "4537-1795619002.webp",
    flavour: "Vanilla & Chocolate Chips", pal: "blue",
    desc: "White and blue sprinkle-covered birthday cake topped with Roblox characters, age topper and custom name stars." },
  { id: 29, collection: "Birthday Cakes", category: "Birthday Cakes", name: "Roblox Gaming Cake", priceInr: 3700, image: "4541-1795865035.webp",
    flavour: "Double Chocolate", pal: "blue",
    desc: "Two-tier blue Roblox gaming cake loaded with colourful fondant blocks, pet simulator cutouts and custom initial badge." },

  /* Wedding Cakes (fixed price per design) */
  { id: 30, collection: "Wedding Cakes", category: "Wedding Cakes", name: "Floral Cake & Cupcakes", priceInr: 2350, image: "4460-1789368847.webp",
    flavour: "Vanilla Cream", pal: "pink", fixedLabel: "As shown",
    desc: "A white floral cake with gold accents on a tiered stand of pink and ivory rosette cupcakes." },
  { id: 31, collection: "Wedding Cakes", category: "Wedding Cakes", name: "Engagement Ring Cake", priceInr: 6150, image: "4220-1763969794.webp",
    flavour: "Vanilla Cream", pal: "cream", fixedLabel: "As shown",
    desc: "Two-tier ivory cake with a Mr & Mrs ring topper, golden Love lettering, pearls and a couple photo." },
  { id: 32, collection: "Wedding Cakes", category: "Wedding Cakes", alsoIn: "Anniversary Cakes", name: "White Rose Tier Cake", priceInr: 3700, image: "4219-1762177194.webp",
    flavour: "Vanilla Cream", pal: "cream", fixedLabel: "As shown",
    desc: "Two-tier white cake with white roses, baby's breath and edible gold flakes." },
  { id: 33, collection: "Wedding Cakes", category: "Wedding Cakes", alsoIn: "Anniversary Cakes", name: "Three Tier Cake", priceInr: 7500, image: "4218-1762177156.webp",
    flavour: "Vanilla Cream", pal: "pink", fixedLabel: "As shown",
    desc: "Three-tier pink ombre cake with cream roses, caramel drip and gold leaf." },
  { id: 34, collection: "Wedding Cakes", category: "Wedding Cakes", name: "Red White Cake", priceInr: 6150, image: "4217-1762176553.webp",
    flavour: "Vanilla Cream", pal: "redvelvet", fixedLabel: "As shown",
    desc: "Two-tier red fondant cake with cascading white and red flowers and golden pearls." },
  { id: 35, collection: "Wedding Cakes", category: "Wedding Cakes", name: "Floral Symphony Cake", priceInr: 3700, image: "4216-1762177242.webp",
    flavour: "Vanilla Cream", pal: "pink", fixedLabel: "As shown",
    desc: "Two-tier white and pink cake decorated with pink roses, pearls and baby's breath." },
  { id: 36, collection: "Wedding Cakes", category: "Wedding Cakes", name: "Mr & Mrs Cake", priceInr: 14150, image: "4215-1762176483.webp",
    flavour: "Vanilla Cream", pal: "blue", fixedLabel: "As shown",
    desc: "Three-tier quilted white cake with royal blue bows, golden beads and a Mr & Mrs topper." },
  { id: 37, collection: "Wedding Cakes", category: "Wedding Cakes", name: "Floral Bouquet Cake", priceInr: 3600, image: "4213-1762176391.webp",
    flavour: "Vanilla Cream", pal: "cream", fixedLabel: "As shown",
    desc: "Two-tier ivory cake with a bouquet of white roses and delicate piped dots." },

  /* Gift Hampers (fixed price per pack) */
  { id: 38, collection: "Gift Hampers", category: "Gift Hampers", name: "Assorted Cookies 4 Jar", priceInr: 890, image: "assorted-cookies-4-jar-1793713575.webp",
    flavour: "Assorted Cookies", pal: "redvelvet", fixedLabel: "4 jars",
    desc: "Festive red gift box with four jars of assorted cookies and a golden rope handle." },
  { id: 39, collection: "Gift Hampers", category: "Gift Hampers", name: "Assorted Cookies (Pack of 3)", priceInr: 650, image: "assorted-cookies-3-jar-1793632453.webp",
    flavour: "Assorted Cookies", pal: "redvelvet", fixedLabel: "Pack of 3",
    desc: "Festive red gift box with three jars of assorted cookies and a golden rope handle." },
  { id: 40, collection: "Gift Hampers", category: "Gift Hampers", name: "Assorted Cookies (Pack of 2)", priceInr: 450, image: "assorted-cookies-1793632220.webp",
    flavour: "Assorted Cookies", pal: "redvelvet", fixedLabel: "Pack of 2",
    desc: "Festive red gift box with two jars of assorted cookies and a golden rope handle." },
  { id: 41, collection: "Gift Hampers", category: "Gift Hampers", name: "2 Cookies Hamper", priceInr: 430, image: "2-cookies-hamper-1793630997.webp",
    flavour: "Assorted Cookies", pal: "gold", fixedLabel: "1 hamper",
    desc: "Ribbon-tied cookie gift bag, shown in four festive designs." },
  { id: 42, collection: "Gift Hampers", category: "Gift Hampers", name: "3 Cookies Hamper", priceInr: 680, image: "3-cookies-hamper-1793630711.webp",
    flavour: "Assorted Cookies", pal: "gold", fixedLabel: "1 hamper",
    desc: "Handled window box with three cookies, shown in four festive designs." },

  /* Anniversary Cakes */
  { id: 43, collection: "Anniversary Cakes", category: "Anniversary Cakes", name: "Anniversary Couple Cake", priceInr: 2350, image: "4319-1770704460.webp",
    flavour: "Confirm when ordering", pal: "redvelvet", fixedLabel: "As shown",
    desc: "White cake with an illustrated couple, red roses, hearts and a calendar marking your special date." },
  { id: 44, collection: "Anniversary Cakes", category: "Anniversary Cakes", name: "Pure Love Cake", priceInr: 3150, image: "4317-1770704229.webp",
    flavour: "Confirm when ordering", pal: "redvelvet", fixedLabel: "As shown",
    desc: "An all-red cake wrapped in layers of fondant hearts." },

  /* Corporate & Profession Theme Cakes */
  { id: 45, collection: "Corporate Cakes", category: "Corporate Cakes", name: "Lawyer Theme Cake", priceInr: 2550, image: "3370-1749534912.webp",
    flavour: "Confirm when ordering", pal: "gold", fixedLabel: "As shown",
    desc: "Lawyer figurine, gavel, law books and golden scales of justice." },
  { id: 46, collection: "Corporate Cakes", category: "Corporate Cakes", name: "Soldier Cake", priceInr: 2100, image: "3338-1749128767.webp",
    flavour: "Confirm when ordering", pal: "green", fixedLabel: "As shown",
    desc: "Green army theme cake with soldier cutouts, the Indian flag and a personalised name." },
  { id: 47, collection: "Corporate Cakes", category: "Corporate Cakes", name: "Corporate Life Cake", priceInr: 3050, image: "whatsapp-image-2025-05-24-at-74914-pm-1-1748157503.webp",
    flavour: "Confirm when ordering", pal: "cream", fixedLabel: "As shown",
    desc: "Work-life theme with a figurine, laptop, phone, car, aeroplane and coffee mug." },
  { id: 48, collection: "Corporate Cakes", category: "Corporate Cakes", name: "Budding Painter Cake", priceInr: 1950, image: "3194-1751264400.webp",
    flavour: "Confirm when ordering", pal: "lavender", fixedLabel: "As shown",
    desc: "Artist theme cake with an easel, butterfly painting and paint palette." },
  { id: 49, collection: "Corporate Cakes", category: "Corporate Cakes", name: "Doctor Cake", priceInr: 2150, image: "9-1748779434.webp",
    flavour: "Confirm when ordering", pal: "blue", fixedLabel: "As shown",
    desc: "Pale blue fondant cake with a stethoscope, capsules and the doctor's name." },
  { id: 50, collection: "Corporate Cakes", category: "Corporate Cakes", name: "Architect Cake", priceInr: 3500, image: "whatsapp-image-2025-05-15-at-45706-pm-1747482198.webp",
    flavour: "Confirm when ordering", pal: "cream", fixedLabel: "As shown",
    desc: "Floor plans, measuring tape, drawing tools and an architect figurine." },
  { id: 51, collection: "Corporate Cakes", category: "Corporate Cakes", name: "Surgeon Cake", priceInr: 4250, image: "RU8Gtzm4l2dNOAPpSVGQLaOWjeMiW6qQKuU9Vxwr.png",
    flavour: "Confirm when ordering", pal: "blue", fixedLabel: "As shown",
    desc: "Operation theatre theme with surgeon figurines, instruments and an ID card topper." },
];

const palettes = {
  choc: ["#6b4332", "#3d2418", "#c0392b"],
  caramel: ["#d9a066", "#7a4a24", "#f3e0c2"],
  coffee: ["#c9a27a", "#6a4a33", "#3d2418"],
  cream: ["#fff6ec", "#f0d49b", "#d62818"],
  fruit: ["#fffaf0", "#f0d49b", "#e74c3c"],
  strawberry: ["#f8b7c8", "#f6d6a8", "#c2185b"],
  mango: ["#ffd35a", "#f8e0a0", "#ff9f1a"],
  redvelvet: ["#fff8f3", "#a8281f", "#7a0f0f"],
  lavender: ["#c6a8e6", "#f3e6f7", "#ffffff"],
  rainbow: ["#ffffff", "#ff8fab", "#4cc9f0"],
  blue: ["#8ecae6", "#fff1c9", "#ffb703"],
  pink: ["#f9c5d1", "#fff1e6", "#d62828"],
  gold: ["#fff2cc", "#e9b44c", "#b8860b"],
  green: ["#bfe3b4", "#fff1c9", "#2d6a4f"],
  oreo: ["#f5f0e6", "#2b2b2b", "#555555"],
};

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

function imageFor(cake) {
  return "images/" + (cake.image || slugify(cake.name) + ".webp");
}

function placeholderFor(cake) {
  const p = palettes[cake.pal] || palettes.cream;
  let drips = "";
  for (let i = 0; i < 7; i++) {
    drips += '<rect x="' + (95 + i * 30) + '" y="188" width="24" height="' + (22 + (i % 3) * 14) + '" rx="12" fill="' + p[0] + '"/>';
  }
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">' +
    '<rect width="400" height="400" fill="#fbeff0"/>' +
    '<ellipse cx="200" cy="318" rx="150" ry="26" fill="#ffffff" stroke="#ecd5d9"/>' +
    '<rect x="95" y="190" width="210" height="122" rx="10" fill="' + p[1] + '"/>' +
    '<rect x="95" y="246" width="210" height="14" fill="' + p[0] + '" opacity="0.6"/>' +
    drips +
    '<ellipse cx="200" cy="190" rx="105" ry="30" fill="' + p[0] + '"/>' +
    '<circle cx="200" cy="168" r="14" fill="' + p[2] + '"/>' +
    '<circle cx="150" cy="180" r="10" fill="' + p[2] + '"/>' +
    '<circle cx="250" cy="180" r="10" fill="' + p[2] + '"/>' +
    "</svg>";
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

function setCakeImage(img, cake) {
  img.onerror = function () {
    img.onerror = null;
    img.src = placeholderFor(cake);
  };
  img.src = imageFor(cake);
}

const sizes = [
  { label: "500 g", mult: 1 },
  { label: "1 kg", mult: 1.9 },
  { label: "2 kg", mult: 3.7 },
];

const deliveryPincodes = [
  "122001", "122002", "122003", "122004", "122006", "122007", "122008",
  "122009", "122010", "122011", "122015", "122016", "122017", "122018", "122022",
];

const WHATSAPP_NUMBER = "919810812576";

function priceFor(cake, sizeIdx) {
  return Math.round((cake.priceInr * sizes[sizeIdx].mult) / 10) * 10;
}

/* Items with a fixedLabel (hampers, tier cakes, theme cakes) have one price and no size choice */
function sizeLabelFor(cake, sizeIdx) {
  return cake.fixedLabel || sizes[sizeIdx].label;
}

function formatInr(n) {
  return "\u20B9" + n.toLocaleString("en-IN");
}

/* =========================================================
   STATE & DOM REFERENCES
   ========================================================= */
let currentSlideIndex = 0;
let slideTimerId = null;
let activeCollection = "Best Seller";
let activeCategory = null;
let wishlistIds = [];
let cartItems = [];
let sizeChoice = {};
let modalCakeId = null;

const heroTag = document.getElementById("heroTag");
const heroTitle = document.getElementById("heroTitle");
const heroDesc = document.getElementById("heroDesc");
const heroImage = document.getElementById("heroImage");
const carouselDots = document.getElementById("carouselDots");
const prevSlideBtn = document.getElementById("prevSlideBtn");
const nextSlideBtn = document.getElementById("nextSlideBtn");

const headerSearchForm = document.getElementById("headerSearchForm");
const categoryBar = document.getElementById("categoryBar");
const catalogTitle = document.getElementById("catalogTitle");
const productGrid = document.getElementById("productGrid");
const filterBar = document.getElementById("filterBar");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const wishlistCount = document.getElementById("wishlistCount");
const cartCount = document.getElementById("cartCount");

const sideDrawer = document.getElementById("sideDrawer");
const drawerOverlay = document.getElementById("drawerOverlay");
const drawerTitle = document.getElementById("drawerTitle");
const drawerBody = document.getElementById("drawerBody");
const drawerFooter = document.getElementById("drawerFooter");
const openWishlistBtn = document.getElementById("openWishlistBtn");
const openCartBtn = document.getElementById("openCartBtn");
const closeDrawerBtn = document.getElementById("closeDrawerBtn");

/* =========================================================
   HERO SLIDER LOGIC
   ========================================================= */
function resetSlideTimer() {
  clearInterval(slideTimerId);
  slideTimerId = setInterval(function () {
    currentSlideIndex = (currentSlideIndex + 1) % heroSlides.length;
    updateHeroSlide();
  }, 5000);
}

function renderDots() {
  carouselDots.innerHTML = "";
  for (let i = 0; i < heroSlides.length; i++) {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", "Go to slide " + (i + 1));
    dot.className = i === currentSlideIndex ? "carousel-dot active" : "carousel-dot";
    dot.addEventListener("click", function () {
      currentSlideIndex = i;
      updateHeroSlide();
      resetSlideTimer();
    });
    carouselDots.appendChild(dot);
  }
}

function updateHeroSlide() {
  const slide = heroSlides[currentSlideIndex];
  heroTag.textContent = slide.tag;
  heroTitle.innerHTML = slide.title.replace("\n", "<br />");
  heroDesc.textContent = slide.desc;
  heroImage.src = "images/" + slide.image;
  heroImage.alt = slide.alt;
  renderDots();
}

prevSlideBtn.addEventListener("click", function () {
  currentSlideIndex = (currentSlideIndex - 1 + heroSlides.length) % heroSlides.length;
  updateHeroSlide();
  resetSlideTimer();
});

nextSlideBtn.addEventListener("click", function () {
  currentSlideIndex = (currentSlideIndex + 1) % heroSlides.length;
  updateHeroSlide();
  resetSlideTimer();
});

/* =========================================================
   PRODUCTS: RENDER, TABS, CATEGORY BAR, TOP SEARCH & SORT
   ========================================================= */
function sizeOptionsHtml(cake, selectedIdx) {
  let html = "";
  for (let i = 0; i < sizes.length; i++) {
    html +=
      '<option value="' + i + '"' + (i === selectedIdx ? " selected" : "") + ">" +
      sizes[i].label + " - " + formatInr(priceFor(cake, i)) + "</option>";
  }
  return html;
}

function syncActiveTabs() {
  const query = searchInput.value.trim();
  const filterBtns = filterBar.querySelectorAll(".filter-btn");
  const catPills = categoryBar.querySelectorAll(".category-pill");

  for (const b of filterBtns) {
    b.classList.toggle("active", !query && !activeCategory && b.dataset.collection === activeCollection);
  }
  for (const p of catPills) {
    p.classList.toggle("active", !query && p.dataset.category === activeCategory);
  }

  if (query) {
    catalogTitle.textContent = 'Search Results for "' + query + '"';
  } else if (activeCategory) {
    catalogTitle.textContent = activeCategory;
  } else if (activeCollection === "Best Seller") {
    catalogTitle.textContent = "Best Selling Cakes";
  } else {
    catalogTitle.textContent = activeCollection;
  }
}

function getVisibleCakes() {
  const query = searchInput.value.trim().toLowerCase();
  let list;
  if (query) {
    list = cakes.filter(function (c) {
      return (
        c.name.toLowerCase().includes(query) ||
        c.flavour.toLowerCase().includes(query) ||
        c.category.toLowerCase().includes(query) ||
        (c.alsoIn || "").toLowerCase().includes(query) ||
        c.collection.toLowerCase().includes(query)
      );
    });
  } else if (activeCategory) {
    list = cakes.filter(function (c) {
      return c.category === activeCategory || c.alsoIn === activeCategory;
    });
  } else {
    list = cakes.filter(function (c) {
      return c.collection === activeCollection;
    });
  }

  const sortMode = sortSelect.value;
  list = list.slice();
  if (sortMode === "low") list.sort(function (a, b) { return a.priceInr - b.priceInr; });
  if (sortMode === "high") list.sort(function (a, b) { return b.priceInr - a.priceInr; });
  if (sortMode === "name") list.sort(function (a, b) { return a.name.localeCompare(b.name); });
  return list;
}

function renderCakes() {
  syncActiveTabs();
  productGrid.innerHTML = "";
  const visibleCakes = getVisibleCakes();

  if (visibleCakes.length === 0) {
    productGrid.innerHTML = '<p class="no-results">No cakes found. Try another name or category.</p>';
    return;
  }

  for (const cake of visibleCakes) {
    const isSaved = wishlistIds.includes(cake.id);
    const sizeIdx = sizeChoice[cake.id] || 0;
    const card = document.createElement("article");
    card.className = "product-card";

    card.innerHTML = `
      <div class="product-img-wrap">
        <img
          alt="${cake.name}"
          loading="lazy"
          data-open-cake="${cake.id}"
        />
        <span class="veg-dot-badge" title="100% Vegetarian"></span>
        <button
          type="button"
          class="wishlist-heart-btn ${isSaved ? "saved" : ""}"
          data-wishlist-id="${cake.id}"
          aria-label="Toggle wishlist for ${cake.name}"
        >
          ${isSaved ? "&#9829;" : "&#9825;"}
        </button>
      </div>
      <div class="product-body">
        <h3 data-open-cake="${cake.id}">${cake.name}</h3>
        <p class="product-price" id="price-${cake.id}">${formatInr(priceFor(cake, sizeIdx))}</p>
        ${cake.fixedLabel
          ? `<p class="fixed-size-label">${cake.fixedLabel}</p>`
          : `<select class="size-select" data-size-id="${cake.id}" aria-label="Size for ${cake.name}">
          ${sizeOptionsHtml(cake, sizeIdx)}
        </select>`}
        <button type="button" class="add-cart-btn" data-cart-id="${cake.id}">
          + Add to Cart
        </button>
      </div>
    `;
    setCakeImage(card.querySelector("img"), cake);
    productGrid.appendChild(card);
  }
}

filterBar.addEventListener("click", function (event) {
  const btn = event.target.closest(".filter-btn");
  if (!btn) return;

  activeCollection = btn.dataset.collection;
  activeCategory = null;
  searchInput.value = "";
  renderCakes();
});

categoryBar.addEventListener("click", function (event) {
  const pill = event.target.closest(".category-pill");
  if (!pill) return;

  const chosen = pill.dataset.category;
  activeCategory = activeCategory === chosen ? null : chosen;
  searchInput.value = "";
  renderCakes();
  document.getElementById("best-selling").scrollIntoView({ behavior: "smooth" });
});

searchInput.addEventListener("input", renderCakes);
headerSearchForm.addEventListener("submit", function (event) {
  event.preventDefault();
  renderCakes();
  document.getElementById("best-selling").scrollIntoView({ behavior: "smooth" });
});
sortSelect.addEventListener("change", renderCakes);

/* =========================================================
   WISHLIST & CART (Demo Only — No Payment)
   ========================================================= */
function updateHeaderCounts() {
  wishlistCount.textContent = wishlistIds.length;
  let totalQty = 0;
  for (const item of cartItems) {
    totalQty += item.quantity;
  }
  cartCount.textContent = totalQty;
}

function toggleWishlist(id) {
  const isNowSaved = !wishlistIds.includes(id);
  if (isNowSaved) {
    wishlistIds.push(id);
  } else {
    wishlistIds = wishlistIds.filter(function (itemId) {
      return itemId !== id;
    });
  }
  updateHeaderCounts();
  const btn = productGrid.querySelector('[data-wishlist-id="' + id + '"]');
  if (btn) {
    btn.classList.toggle("saved", isNowSaved);
    btn.innerHTML = isNowSaved ? "&#9829;" : "&#9825;";
  }
}

function addToCart(id, sizeIdx) {
  let found = false;
  for (const entry of cartItems) {
    if (entry.id === id && entry.sizeIdx === sizeIdx) {
      entry.quantity += 1;
      found = true;
      break;
    }
  }
  if (!found) {
    cartItems.push({ id: id, sizeIdx: sizeIdx, quantity: 1 });
  }
  updateHeaderCounts();
}

function findCake(id) {
  return cakes.find(function (c) {
    return c.id === id;
  });
}

productGrid.addEventListener("click", function (event) {
  const wishBtn = event.target.closest("[data-wishlist-id]");
  if (wishBtn) {
    toggleWishlist(Number(wishBtn.dataset.wishlistId));
    return;
  }

  const cartBtn = event.target.closest("[data-cart-id]");
  if (cartBtn) {
    const id = Number(cartBtn.dataset.cartId);
    addToCart(id, sizeChoice[id] || 0);
    cartBtn.textContent = "Added!";
    setTimeout(function () {
      cartBtn.textContent = "+ Add to Cart";
    }, 800);
    return;
  }

  const openEl = event.target.closest("[data-open-cake]");
  if (openEl) {
    openModal(Number(openEl.dataset.openCake));
  }
});

productGrid.addEventListener("change", function (event) {
  const sel = event.target.closest("[data-size-id]");
  if (!sel) return;
  const id = Number(sel.dataset.sizeId);
  const cake = findCake(id);
  if (!cake) return;
  sizeChoice[id] = Number(sel.value);
  const priceEl = document.getElementById("price-" + id);
  if (priceEl) priceEl.textContent = formatInr(priceFor(cake, sizeChoice[id]));
});

function openDrawer(mode) {
  sideDrawer.classList.remove("hidden");
  drawerOverlay.classList.remove("hidden");
  if (mode === "wishlist") {
    renderWishlistDrawer();
  } else {
    renderCartDrawer();
  }
}

function closeDrawer() {
  sideDrawer.classList.add("hidden");
  drawerOverlay.classList.add("hidden");
}

function renderWishlistDrawer() {
  drawerTitle.textContent = "Your Wishlist";
  drawerBody.innerHTML = "";
  drawerFooter.innerHTML =
    '<div class="demo-no-payment-box">Saved items are for demo preview only.</div>';

  if (wishlistIds.length === 0) {
    drawerBody.innerHTML = "<p>Your wishlist is empty.</p>";
    return;
  }

  for (const id of wishlistIds) {
    const cake = findCake(id);
    if (!cake) continue;

    const row = document.createElement("div");
    row.className = "drawer-item";
    row.innerHTML = `
      <div>
        <strong>${cake.name}</strong><br />
        <span>${formatInr(cake.priceInr)} <small>(${sizeLabelFor(cake, 0)})</small></span>
      </div>
      <button type="button" class="remove-btn" data-remove-wish="${cake.id}">Remove</button>
    `;
    drawerBody.appendChild(row);
  }
}

function buildWhatsappLink(lines, subtotal) {
  let text = "Hello Bakers Oven, I would like to order:\n";
  for (const line of lines) {
    text += "- " + line + "\n";
  }
  text += "Estimated total: " + formatInr(subtotal);
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
}

function renderCartDrawer() {
  drawerTitle.textContent = "Your Cart (Preview)";
  drawerBody.innerHTML = "";

  if (cartItems.length === 0) {
    drawerBody.innerHTML = "<p>Your cart is empty.</p>";
    drawerFooter.innerHTML =
      '<div class="demo-no-payment-box">No payment option: academic student project only.</div>';
    return;
  }

  let subtotal = 0;
  const lines = [];
  for (const entry of cartItems) {
    const cake = findCake(entry.id);
    if (!cake) continue;

    const unit = priceFor(cake, entry.sizeIdx);
    const lineTotal = unit * entry.quantity;
    subtotal += lineTotal;
    lines.push(cake.name + " (" + sizeLabelFor(cake, entry.sizeIdx) + ") x " + entry.quantity + " = " + formatInr(lineTotal));

    const key = entry.id + "-" + entry.sizeIdx;
    const row = document.createElement("div");
    row.className = "drawer-item";
    row.innerHTML = `
      <div>
        <strong>${cake.name}</strong><br />
        <small>${sizeLabelFor(cake, entry.sizeIdx)} &middot; ${formatInr(unit)} each</small>
        <div class="qty-row">
          <button type="button" class="qty-btn" data-qty-minus="${key}" aria-label="Decrease quantity">&minus;</button>
          <span>${entry.quantity}</span>
          <button type="button" class="qty-btn" data-qty-plus="${key}" aria-label="Increase quantity">+</button>
          <strong>${formatInr(lineTotal)}</strong>
        </div>
      </div>
      <button type="button" class="remove-btn" data-remove-cart="${key}">Remove</button>
    `;
    drawerBody.appendChild(row);
  }

  drawerFooter.innerHTML = `
    <p><strong>Estimated Subtotal: ${formatInr(subtotal)}</strong></p>
    <a class="whatsapp-order-btn" href="${buildWhatsappLink(lines, subtotal)}" target="_blank" rel="noopener noreferrer">
      Send Order on WhatsApp
    </a>
    <div class="demo-no-payment-box">
      <strong>No Payment Option:</strong> This is a student demo. To place a real order, use Bakers Oven on Zomato or Swiggy (see footer).
    </div>
  `;
}

function findCartEntry(key) {
  const parts = key.split("-");
  const id = Number(parts[0]);
  const sizeIdx = Number(parts[1]);
  return cartItems.find(function (e) {
    return e.id === id && e.sizeIdx === sizeIdx;
  });
}

drawerBody.addEventListener("click", function (event) {
  const t = event.target;
  if (t.dataset.removeWish) {
    toggleWishlist(Number(t.dataset.removeWish));
    renderWishlistDrawer();
    return;
  }

  if (t.dataset.removeCart) {
    const entry = findCartEntry(t.dataset.removeCart);
    cartItems = cartItems.filter(function (e) {
      return e !== entry;
    });
  } else if (t.dataset.qtyPlus) {
    const entry = findCartEntry(t.dataset.qtyPlus);
    if (entry) entry.quantity += 1;
  } else if (t.dataset.qtyMinus) {
    const entry = findCartEntry(t.dataset.qtyMinus);
    if (entry) {
      entry.quantity -= 1;
      if (entry.quantity <= 0) {
        cartItems = cartItems.filter(function (e) {
          return e !== entry;
        });
      }
    }
  } else {
    return;
  }
  updateHeaderCounts();
  renderCartDrawer();
});

openWishlistBtn.addEventListener("click", function () {
  openDrawer("wishlist");
});
openCartBtn.addEventListener("click", function () {
  openDrawer("cart");
});
closeDrawerBtn.addEventListener("click", closeDrawer);
drawerOverlay.addEventListener("click", closeDrawer);

/* =========================================================
   CAKE DETAIL MODAL
   ========================================================= */
const cakeModal = document.getElementById("cakeModal");
const modalImg = document.getElementById("modalImg");
const modalTag = document.getElementById("modalTag");
const modalName = document.getElementById("modalName");
const modalDesc = document.getElementById("modalDesc");
const modalFlavour = document.getElementById("modalFlavour");
const modalSize = document.getElementById("modalSize");
const modalPrice = document.getElementById("modalPrice");
const modalAddBtn = document.getElementById("modalAddBtn");
const closeModalBtn = document.getElementById("closeModalBtn");

function updateModalPrice() {
  const cake = findCake(modalCakeId);
  if (!cake) return;
  modalPrice.textContent = formatInr(priceFor(cake, Number(modalSize.value)));
}

function openModal(id) {
  const cake = findCake(id);
  if (!cake) return;
  modalCakeId = id;
  modalImg.alt = cake.name;
  setCakeImage(modalImg, cake);
  modalTag.textContent = cake.collection;
  modalName.textContent = cake.name;
  modalDesc.textContent = cake.desc;
  modalFlavour.textContent = cake.flavour;
  modalSize.innerHTML = "";
  for (let i = 0; i < sizes.length; i++) {
    const opt = document.createElement("option");
    opt.value = i;
    opt.textContent = sizes[i].label;
    modalSize.appendChild(opt);
  }
  modalSize.value = String(sizeChoice[id] || 0);
  const hasSizes = !cake.fixedLabel;
  modalSize.classList.toggle("hidden", !hasSizes);
  document.querySelector('label[for="modalSize"]').classList.toggle("hidden", !hasSizes);
  updateModalPrice();
  cakeModal.classList.remove("hidden");
}

function closeModal() {
  cakeModal.classList.add("hidden");
}

modalSize.addEventListener("change", updateModalPrice);
modalAddBtn.addEventListener("click", function () {
  if (modalCakeId == null) return;
  addToCart(modalCakeId, Number(modalSize.value));
  modalAddBtn.textContent = "Added!";
  setTimeout(function () {
    modalAddBtn.textContent = "+ Add to Cart";
  }, 800);
});
closeModalBtn.addEventListener("click", closeModal);
cakeModal.addEventListener("click", function (event) {
  if (event.target === cakeModal) closeModal();
});
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeModal();
    closeDrawer();
  }
});

/* =========================================================
   DELIVERY PINCODE CHECKER
   ========================================================= */
const pincodeForm = document.getElementById("pincodeForm");
const pincodeInput = document.getElementById("pincodeInput");
const pincodeResult = document.getElementById("pincodeResult");

pincodeForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const pin = pincodeInput.value.trim();
  pincodeResult.className = "pincode-result";

  if (!/^\d{6}$/.test(pin)) {
    pincodeResult.classList.add("err");
    pincodeResult.textContent = "Please enter a valid 6-digit pincode.";
    return;
  }
  if (deliveryPincodes.includes(pin)) {
    pincodeResult.classList.add("ok");
    pincodeResult.textContent = "Great news! We deliver to " + pin + " (demo check).";
  } else {
    pincodeResult.classList.add("err");
    pincodeResult.textContent = "Sorry, we do not deliver to " + pin + " yet (demo check).";
  }
});

/* =========================================================
   FAQ ACCORDION
   ========================================================= */
const faqButtons = document.querySelectorAll(".faq-question");
for (const btn of faqButtons) {
  btn.addEventListener("click", function () {
    const item = btn.parentElement;
    const isOpen = item.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(isOpen));
  });
}

/* =========================================================
   CUSTOM CAKE FORM VALIDATION
   ========================================================= */
const customCakeForm = document.getElementById("customCakeForm");
const formFeedback = document.getElementById("formFeedback");
const customerName = document.getElementById("customerName");
const customerPhone = document.getElementById("customerPhone");
const cakeDescription = document.getElementById("cakeDescription");
const referenceImage = document.getElementById("referenceImage");

customCakeForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const errors = [];
  const fields = [customerName, customerPhone, cakeDescription];
  for (const f of fields) f.classList.remove("invalid");

  const name = customerName.value.trim();
  const phone = customerPhone.value.replace(/[\s-]/g, "").replace(/^(?:\+91|91|0)/, "");
  const desc = cakeDescription.value.trim();

  if (name.length < 2) {
    errors.push("Please enter your name (at least 2 characters).");
    customerName.classList.add("invalid");
  }
  if (!/^[6-9]\d{9}$/.test(phone)) {
    errors.push("Enter a valid 10-digit Indian mobile number.");
    customerPhone.classList.add("invalid");
  }
  if (desc.length < 10) {
    errors.push("Describe your cake in at least 10 characters.");
    cakeDescription.classList.add("invalid");
  }
  if (referenceImage.files.length > 0 && referenceImage.files[0].size > 5 * 1024 * 1024) {
    errors.push("Reference image must be smaller than 5 MB.");
  }

  if (errors.length > 0) {
    formFeedback.className = "form-feedback error";
    formFeedback.innerHTML = "<ul>" + errors.map(function (e) { return "<li>" + e + "</li>"; }).join("") + "</ul>";
    return;
  }

  formFeedback.className = "form-feedback";
  formFeedback.textContent =
    "Thank you, " + name + "! Your custom cake demo inquiry has been recorded locally.";
  customCakeForm.reset();
});

/* =========================================================
   NEWSLETTER
   ========================================================= */
const newsletterForm = document.getElementById("newsletterForm");
const newsletterMsg = document.getElementById("newsletterMsg");
const newsletterEmail = document.getElementById("newsletterEmail");
newsletterForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const email = newsletterEmail.value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    newsletterEmail.classList.add("invalid");
    newsletterMsg.textContent = "Please enter a valid email address.";
    return;
  }
  newsletterEmail.classList.remove("invalid");
  newsletterMsg.textContent = "Subscribed (demo mode — no email stored).";
  newsletterForm.reset();
});

/* =========================================================
   BACK-TO-TOP BUTTON
   ========================================================= */
const backToTop = document.getElementById("backToTop");

function onScroll() {
  backToTop.classList.toggle("show", window.scrollY > 400);
}
window.addEventListener("scroll", onScroll);
backToTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* =========================================================
   SCROLL FADE-IN
   ========================================================= */
const revealTargets = document.querySelectorAll(
  "section.section-padded > .container, .why-us-section > .container, .delivery-section > .container"
);
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    function (entries) {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0, rootMargin: "0px 0px -40px 0px" }
  );
  for (const el of revealTargets) {
    el.classList.add("reveal");
    observer.observe(el);
  }
}

/* =========================================================
   ALWAYS-PLAYING VIDEO
   ========================================================= */
const bakeryVideo = document.querySelector(".custom-video-box video");
if (bakeryVideo) {
  bakeryVideo.muted = true;
  const keepPlaying = function () {
    if (bakeryVideo.paused) {
      bakeryVideo.play().catch(function () {});
    }
  };
  bakeryVideo.addEventListener("pause", keepPlaying);
  document.addEventListener("visibilitychange", keepPlaying);
  document.addEventListener("click", keepPlaying, { once: true });
  keepPlaying();
}

/* =========================================================
   INITIALIZE
   ========================================================= */
updateHeroSlide();
resetSlideTimer();
renderCakes();
updateHeaderCounts();
onScroll();