/* Prairie Lighting: all editable content lives in this file.
   Replace the SAMPLE products, copy lines, and image paths with your own.
   Put photos in the /images folder and reference them like "images/winter-room.jpg". */
window.SITE = {
  brand: { name: "Prairie Lighting", first: "Prairie", second: "Lighting" },
  contactEmail: "", // e.g. "hello@yourdomain.com". Leave empty to hide email links.

  copy: {
    utility: "[YOUR REWARDS OR OFFER LINE]",
    strip: ["[SHIPPING OFFER]", "[GIFT DEADLINE LINE]", "[DELIVERY TIMING LINE]"],
    promoHeadline: "[SEASONAL PROMO HEADLINE]",
    tileOffer: "[OFFER]",
    heroOffer: "[UP TO OFFER LINE]",
    showroomsIntro: "[ONE OR TWO LINES ON HOW THE SEASONAL SHOWROOMS WORK]",
    checkoutNote: "Online checkout opens soon. Add a Stripe Payment Link to this product in products.js to turn on Buy now."
  },

  // Category links in the header and the promo banner. "type" matches a product's type.
  categories: [
    { label: "Table Lamps", type: "Table Lamp" },
    { label: "Floor Lamps", type: "Floor Lamp" },
    { label: "Pendants", type: "Pendant" },
    { label: "Sconces", type: "Sconce" },
    { label: "Shades", type: "Shade" },
    { label: "Bulbs", type: "Bulb" },
    { label: "Seasonal", href: "#/showrooms" },
    { label: "Gifts", type: "Gift" }
  ],

  // SAMPLE DATA. Prices are in US dollars. stripeLink = a Stripe Payment Link URL (optional).
  products: [
    { id: "sample-table-lamp-winter", name: "Sample Table Lamp", type: "Table Lamp", finish: "Antique brass", price: 189, season: "winter", image: "", stripeLink: "", description: "SAMPLE DATA: replace with your product copy." },
    { id: "sample-floor-lamp-winter", name: "Sample Floor Lamp", type: "Floor Lamp", finish: "Navy and brass", price: 299, season: "winter", image: "", stripeLink: "", description: "SAMPLE DATA: replace with your product copy." },
    { id: "sample-pendant-winter", name: "Sample Pendant", type: "Pendant", finish: "Aged copper", price: 249, season: "winter", image: "", stripeLink: "", description: "SAMPLE DATA: replace with your product copy." },
    { id: "sample-table-lamp-spring", name: "Sample Spring Table Lamp", type: "Table Lamp", finish: "Ivory and brass", price: 179, season: "spring", image: "", stripeLink: "", description: "SAMPLE DATA: replace with your product copy." },
    { id: "sample-floor-lamp-spring", name: "Sample Spring Floor Lamp", type: "Floor Lamp", finish: "Oat linen shade", price: 279, season: "spring", image: "", stripeLink: "", description: "SAMPLE DATA: replace with your product copy." },
    { id: "sample-sconce-spring", name: "Sample Sconce", type: "Sconce", finish: "Brushed brass", price: 129, season: "spring", image: "", stripeLink: "", description: "SAMPLE DATA: replace with your product copy." }
  ],

  // Showrooms. hotspots: x and y are percentages across and down the room photo, "product" is a product id.
  showrooms: {
    winter: {
      title: "The Winter Showroom", kicker: "Winter", status: "Now showing",
      intro: "[SHORT INTRO TO THE ROOM AND ITS MOOD]",
      image: "", alt: "Winter living room styled with Prairie Lighting lamps",
      hotspots: [
        { product: "sample-table-lamp-winter", x: 16, y: 56 },
        { product: "sample-pendant-winter", x: 50, y: 30 },
        { product: "sample-floor-lamp-winter", x: 80, y: 50 }
      ],
      next: { label: "Step into the Spring Showroom", button: "Pre-shop Spring", href: "#/showroom/spring" }
    },
    spring: {
      title: "The Spring Showroom", kicker: "Spring · Pre-shop", status: "Pre-shop early",
      intro: "[SHORT INTRO TO THE ROOM AND ITS MOOD]",
      image: "", alt: "Spring living room styled with Prairie Lighting lamps",
      hotspots: [
        { product: "sample-table-lamp-spring", x: 16, y: 56 },
        { product: "sample-sconce-spring", x: 50, y: 30 },
        { product: "sample-floor-lamp-spring", x: 80, y: 50 }
      ],
      next: { label: "Back to the Winter Showroom", button: "Shop Winter", href: "#/showroom/winter" }
    }
  },

  comingSoon: [{ title: "Summer", status: "Coming soon" }, { title: "Autumn", status: "Coming soon" }]
};
