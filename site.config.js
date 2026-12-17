// Settings for this site. After editing, refresh the browser.
// If you change "name", "description", "favicon" or "customDomain", also run: npm run sync

window.SITE_CONFIG = {
  name: "1000 Errors",
  description: "Bespoke LED light installations, laser cut art and visuals for clubs, festivals and events, by Bristol-based artist Olly Balsom. Available worldwide.",

  // Products in catalog/products.json with this tag appear on this site.
  tag: "1000errors",

  // Images go in this site's assets/ folder. Leave logo empty to show the name as text.
  logo: "assets/logo-light.png",
  favicon: "assets/favicon.png",

  hero: {
    title: "1000 Errors",
    text: "Striving for perfection, one error at a time.",
    image: "", // e.g. "assets/hero.jpg"
  },

  theme: {
    background: "#000000", // pure black
    surface: "#1a1a1f",
    text: "#f2f2f2",
    muted: "#9a9aa3",
    accent: "#f2f2f2",
    accentText: "#000000",
    border: "#2a2a31",
    radius: "10px",
    // Google Fonts, separated by | e.g. "Space+Grotesk:wght@400;700|Inter:wght@400;600"
    googleFonts: "Inter:wght@400;500;600;700",
    fontBody: "'Inter', sans-serif",    // e.g. "'Inter', sans-serif"
    fontHeading: "'Inter', sans-serif", // e.g. "'Space Grotesk', sans-serif"
  },

  // Menu categories are built automatically from each product's "productType" in catalog/products.json.
  // To group or rename them, list them here instead, e.g.
  // categories: {
  //   "Hoodies": ["Fashion Zip-Up Hoodie - AOP", "Microfleece Ziphoodie - AOP"],
  //   "Leggings": ["Yoga Leggings - AOP"],
  // },
  // The order here is the order categories appear in the shop.
  categories: {
    "Woodwork Art": ["Woodwork Art"],
    "Hoodies": ["Fashion Zip-Up Hoodie - AOP", "Microfleece Ziphoodie - AOP", "All-Over Hoodies", "Fashion Longline Hoodie - AOP"],
    "Belts": ["Belt"],
    "Leggings": ["Yoga Leggings - AOP"],
    "Accessories": ["Bracelet", "Dog Collar", "Fashion Face Mask - AOP"],
    "Swimwear": ["Swimwear"],
    "Shoes": ["Men's Shoes", "Canvas Shoes"],
    "Shirts": ["Short Sleeve Button Down Shirt - AOP"],
  },
  // Words for each category page (OK'd by Olly 2026-12-16): Google description, intro under the heading,
  // and parts shown under the products. A blank line starts a new paragraph; [label](/link) makes a link.
  categoryText: {
    "Hoodies": {
      "description": "Zip-up hoodies with all-over sacred geometry and psychedelic prints, designed in Bristol. Brushed fleece inside, prints that never crack. Sizes XS–4XL.",
      "intro": "Zip-up hoodies printed edge to edge with the same geometry as our light sculptures and festival visuals.",
      "sections": [
        {
          "heading": "The range",
          "text": "Each design starts as a drawing for our light work, then gets reworked to wrap around a body. Every panel is printed, cut and sewn separately so the pattern lines up across the seams."
        },
        {
          "heading": "Fabric and cut",
          "text": "Cotton-feel outside, brushed fleece inside (20% cotton, 75% polyester, 5% spandex), nylon zip. Standard or microfleece. The print won't peel, flake or crack."
        },
        {
          "heading": "What to wear it to",
          "text": "The cold hour before sunrise, the walk back to the tent, the long set in the field, or any day that needs something stranger than grey."
        },
        {
          "heading": "Sizing and delivery",
          "text": "XS to 4XL, with a size chart in cm and inches on each product. Made to order: allow 9–17 working days in the UK. Free UK delivery over £100. Made-to-order clothing can't be returned unless it's faulty.\n\n[Delivery & Returns](/delivery-returns)"
        }
      ]
    },
    "Leggings": {
      "description": "Psychedelic and sacred geometry yoga leggings, printed all over. Squat-proof four-way stretch, inner waistband pocket. Sizes XS–XL.",
      "intro": "Leggings printed with our mandalas and geometric patterns, made to move in.",
      "sections": [
        {
          "heading": "The range",
          "text": "Patterns from our light sculptures and visuals, from soft rasta tones to sharp black and white."
        },
        {
          "heading": "Fabric and cut",
          "text": "82% polyester, 18% spandex microfibre. Four-way stretch, squat-proof, flatlock seams, elastic waistband with a small inner pocket."
        },
        {
          "heading": "What to wear it to",
          "text": "Yoga, dancing until the lights come up, climbing, or the long drive home."
        },
        {
          "heading": "Sizing and care",
          "text": "XS to XL (size chart on each product). Wash cold, tumble dry low, no bleach, no iron. Made to order: 9–17 working days in the UK.\n\n[Delivery & Returns](/delivery-returns)"
        }
      ]
    },
    "Shirts": {
      "description": "Short sleeve button-down shirts with all-over sacred geometry prints: Celtic knots, Platonic solids, alien mazes. Light poplin, regular fit. XS–4XL.",
      "intro": "Short sleeve shirts for hot days, covered in geometry.",
      "sections": [
        {
          "heading": "The range",
          "text": "Celtic knots, Platonic solids and maze patterns, each drawn in our studio."
        },
        {
          "heading": "Fabric and cut",
          "text": "Lightweight 100% polyester poplin with a cotton feel, regular fit, spread collar, button front."
        },
        {
          "heading": "What to wear it to",
          "text": "Summer festivals, gigs, a wedding with a relaxed dress code, or any day too warm for a hoodie."
        },
        {
          "heading": "Sizing and delivery",
          "text": "XS to 4XL (chart on each product). Made to order: 9–17 working days in the UK.\n\n[Delivery & Returns](/delivery-returns)"
        }
      ]
    },
    "Swimwear": {
      "description": "Halter bikinis with sacred geometry prints. Double-layered stretch fabric, padded top, front buckle. Sizes XS to 5XL.",
      "intro": "Halter bikinis printed with our sacred geometry patterns.",
      "sections": [
        {
          "heading": "Fabric and cut",
          "text": "Double-layered 94% polyester, 6% spandex. Padded top with a front buckle, halter tie at the neck and ties at the sides."
        },
        {
          "heading": "What to wear it to",
          "text": "Festival lakes, beaches, hot tubs and saunas."
        },
        {
          "heading": "Sizing and delivery",
          "text": "XS to 5XL. Made to order: 9–17 working days in the UK.\n\n[Delivery & Returns](/delivery-returns)"
        }
      ]
    },
    "Shoes": {
      "description": "Men's high-top canvas shoes with black and white sacred geometry and mandala prints, designed by 1000 Errors. Sizes EU 38–46.",
      "intro": "High-top canvas shoes carrying our black and white geometry.",
      "sections": [
        {
          "heading": "What to wear them to",
          "text": "Festivals, everyday wear, and anywhere plain trainers feel too plain."
        },
        {
          "heading": "Sizing and delivery",
          "text": "US 6–14 / EU 38–46. Made to order: allow 18–23 working days.\n\n[Delivery & Returns](/delivery-returns)"
        }
      ]
    },
    "Belts": {
      "description": "Leather belts laser engraved in Bristol with sacred geometry and psychedelic patterns. Black or brown, sizes 20–48 inches.",
      "intro": "Leather belts laser engraved with patterns that run all the way round.",
      "sections": [
        {
          "heading": "The range",
          "text": "Flower of Life, Platonic solids and a cyber serpent. Each pattern changes as it goes round the belt."
        },
        {
          "heading": "Material",
          "text": "Real leather, laser engraved in our Bristol workshop, so the grain still shows through the pattern."
        },
        {
          "heading": "What to wear it to",
          "text": "Everyday jeans, festivals, a gift for someone who has everything."
        },
        {
          "heading": "Sizing and delivery",
          "text": "Small 20–28\", Medium 28–38\", Large 38–48\", in black or brown. Posted in about 2 weeks. 14-day returns.\n\n[Delivery & Returns](/delivery-returns)"
        }
      ]
    },
    "Accessories": {
      "description": "Laser engraved leather bracelets and a Flower of Life dog collar, made in our Bristol workshop with sacred geometry designs.",
      "intro": "Smaller leather pieces, engraved in our Bristol workshop: bracelets, and a collar for the dog.",
      "sections": [
        {
          "heading": "The range",
          "text": "Bracelets with the Seed of Life, a five-way Celtic mandala and a \"lost language\" script. A Flower of Life dog collar."
        },
        {
          "heading": "Sizing",
          "text": "Bracelets fit wrists up to 22 cm. The collar comes in XS to XL (necks 20–57 cm)."
        },
        {
          "heading": "Delivery",
          "text": "Posted in about 2 weeks. 14-day returns.\n\n[Delivery & Returns](/delivery-returns)"
        }
      ]
    },
    "Woodwork Art": {
      "description": "Light sculptures laser cut from birch plywood with colour-changing LEDs, hand finished in Bristol. Sacred geometry wall art from 30 to 80 cm.",
      "intro": "Layered sacred geometry, laser cut from birch plywood and lit from within. These are the pieces our clothing designs come from.",
      "sections": [
        {
          "heading": "The range",
          "text": "Wall mandalas, a lotus lamp and tree ornaments, each designed with exact geometry."
        },
        {
          "heading": "Materials",
          "text": "Quality birch plywood, never MDF. Hand finished and assembled in our Bristol workshop. Most have colour-changing LED lighting."
        },
        {
          "heading": "Where it goes",
          "text": "A living room wall, above a bed, a chill-out space, or a yoga studio."
        },
        {
          "heading": "Sizes and delivery",
          "text": "30 to 80 cm across. Posted in about a week. Free UK delivery over £100 and on all pieces 45 cm and up. 14-day returns, and a 12-month guarantee on the LEDs.\n\n[Delivery & Returns](/delivery-returns)"
        }
      ]
    }
  },
  // Shown at the end of the "All" shop listing, in this order (product handles from catalog/products.json).
  shopLast: [
    "sacred-patterns-black-white-halter-bikini",
    "celtic-knots-black-white-shirt",
    "platonic-energy-grey-black-shirt-1",
    "interstellar-brown-hoodie",
    "hexagon-fade-mens-high-top-canvas-shoes-1000-errors",
    "platonic-energy-burgundy-black-yoga-leggings",
  ],
  allProductsLabel: "All",

  // Header menu. Links starting with "/" go to pages in content.js (or /shop, /c/<category>).
  // Shop categories and project types are filters on those pages, so the menu stays flat.
  // (Dropdowns are still possible: { label: "Work", children: [ { label, href }, … ] }, or { label: "Shop", shop: true }.)
  menu: [
    { label: "Shop", href: "/shop" },
    { label: "Projects", href: "/projects" },
    { label: "Commissions", href: "/commissions" },
    { label: "VJ Shop", href: "/vj-shop" },
    { label: "Blog", href: "/blog" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],

  social: [
    { label: "Instagram", href: "https://www.instagram.com/1000_errors" },
    { label: "Facebook", href: "https://www.facebook.com/1000ErrorsLaserCutArt" },
  ],

  // The contact form is emailed here (via formsubmit.co). The first message triggers a
  // one-time activation email from FormSubmit to this address — click the link in it once.
  contactEmail: "contact@1000errors.uk",
  // Web3Forms access key (made for contact@1000errors.uk). When set, the form sends through Web3Forms instead of
  // FormSubmit (much faster). Leave "" to use FormSubmit.
  web3formsKey: "c5570ab1-2a7e-4fce-8415-0fdc6476c046",
  // Each contact form message also becomes a card in the To do app + a Telegram ping (Plan sync, action 'enquiry').
  // It can only add enquiry cards, so it's fine to be public. Leave "" to turn it off.
  enquiryUrl: "https://script.google.com/macros/s/AKfycbwSk7qD1vqN3v5B93T3t7A3KAvbtX7aVWiafB6Gr_9iZci6diwaUpyzXEv3_bysRVkoNQ/exec",

  // A line at the bottom of the shop and category pages.
  shopNote: {
    text: "Looking for something bigger, or one of a kind?",
    label: "Commission a bespoke piece",
    href: "/commissions",
  },

  // Optional: a "Commission a bespoke piece" link under sold-out products, e.g. "/contact" (the product name
  // is filled into the contact form). Left empty so sold-out pieces only offer "Notify me".
  commissionLink: "",

  // Mailing list (Mailchimp). mailchimpUrl: in Mailchimp go to Audience → Signup forms → Embedded forms,
  // and copy the address inside the form's action="…", e.g. "https://xxxx.us21.list-manage.com/subscribe/post?u=…&id=…".
  // Leave it empty and the pop-up and "Notify me" box stay hidden.
  mailingList: {
    mailchimpUrl: "",
    productField: "",            // optional: a Mailchimp text field's merge tag (e.g. "PRODUCT") to record which piece someone is waiting for
    tags: { popup: "", restock: "" }, // optional: Mailchimp tag IDs (numbers) to label where people signed up
    // Shown once, a while after someone arrives. Create the code in Stripe first (Product catalogue → Coupons → add a promotion code).
    popup: {
      title: "Get 10% off your first order",
      text: "Join the list for 10% off, and be first to hear when a new run of pieces is ready. New pieces are made in small batches and often sell out.",
      discountCode: "WELCOME10",
      button: "Get my 10% off",
      delaySeconds: 20,
      againAfterDays: 30,        // if they close it without joining
    },
    // The box under a sold-out product. Set restock: false to show only the commission link.
    restock: {
      title: "Notify me when this is next in stock",
      text: "Pieces are made in small runs. Leave your email and you'll hear first when this one is back.",
      button: "Notify me",
    },
  },

  footerText: "",

  // Shown on the /thank-you page after someone pays. printedMessage is used instead for printed-to-order
  // items ("printOnDemand": true in catalog/products.json: the hoodies, leggings, shirts, bikinis and shoes).
  thankYou: {
    message: "Thanks for your order, and for supporting me as an artist, it means a lot! Your piece is made to order in our Bristol workshop and is usually posted within about 1 week. You'll get an email as soon as it's on its way.",
    // Shown instead when the order includes a piece that takes longer to make (/thank-you/?item=2w, e.g. leather).
    otherMessages: {
      "2w": "Thanks for your order, and for supporting me as an artist, it means a lot! Your piece is made to order in our Bristol workshop and is usually posted within about 2 weeks. You'll get an email as soon as it's on its way.",
    },
    printedMessage: "Thanks for your order! Your item is printed just for you, so please allow about a week before it ships. You'll get an email with tracking as soon as it's on its way.",
  },

  // Trader details and legal pages, shown at the bottom of every page (required for an online shop in the UK).
  // The pages themselves are in content.js ("delivery-returns", "terms", "privacy").
  legal: {
    tradingAs: "1000 Errors",
    address: "Goodneston Road, Bristol BS16 3JX, UK",
    email: "hello@1000errors.uk",
    links: [
      { label: "Delivery & Returns", href: "/delivery-returns" },
      { label: "Terms", href: "/terms" },
      { label: "Privacy", href: "/privacy" },
    ],
  },

  // Search engines and link previews (Facebook, WhatsApp, iMessage…). Each page's own title, description
  // and image come from content.js and the product catalogue; these fill the gaps.
  seo: {
    homeTitle: "1000 Errors | LED light installations & laser cut art, Bristol UK",
    alternateName: ["Thousand Errors", "Olly Balsom"], // other names people search for (schema only, not shown)
    owner: "Olly Balsom",                            // shown to Google as the person behind the site and its projects
    ownerJobTitle: "Light installation artist, VJ and stage designer",
    location: { town: "Bristol", country: "GB" },    // town and country only, no street address
    areaServed: "Worldwide",
    // Website ownership tags. For Google Search Console, choose "URL prefix", then "HTML tag", and add the
    // content="…" code here as "google-site-verification": "…", then publish.
    verify: { "p:domain_verify": "f71c7614d74e7ed4854f7b5b6bbbbb04" }, // Pinterest website claim
    knowsAbout: ["Light installations", "Laser cutting", "LED lighting", "Sacred geometry", "Stage design",
      "Projection mapping", "VJing", "3D animation", "Festival installations"],
    shareImage: "assets/sacred-geometry-flower-garden-festival-night.jpg", // used when a page has no picture of its own
  },

  // Visitor stats (Umami Cloud, free, no cookie banner needed). Add the site at cloud.umami.is, copy its
  // Website ID (Settings → Websites → Edit) here, then publish. "Buy now" clicks and sent contact forms
  // show up under Events.
  analytics: {
    umamiId: "5b55d92f-c523-4951-a3f6-80aaf9e5c3aa",
    // Cloudflare Web Analytics (free, cookieless): its stats feed the To do app's Analytics tab (the PC reads them).
    cfBeacon: "d444954f2dba40958e881a773943187f",
  },

  // The basket checkout (see checkout/README.md). With this set, product pages get "Add to basket" and a basket in the
  // header, and everything is paid for in one Stripe checkout. endpoint: the checkout's address on Cloudflare once
  // it's online; until then the basket only works in the preview (npm run dev). Remove this to go back to one
  // Stripe link per size.
  checkout: {
    endpoint: "https://1000errors-checkout.headless-shopify-site-builder.workers.dev",
    // Stripe publishable keys (Stripe → Developers → API keys). They're public, not secret. With them, the payment
    // form opens on this site's /checkout page; without them, on Stripe's own page. The live one is used on the real
    // site (it must match the live key stored in Cloudflare); the test one in the preview (npm run dev, stripe.key).
    publishableKey: "pk_live_51UN1iWKEQbqpdA13bYVthUYnh1UDO8KcUkixgh5L80EvZXuDlmEl59Em69P8Lnc71BIK7NYSclV3gyiFcZb9fhIX00D2QvV7wh",
    testPublishableKey: "pk_test_51UMvBbGyqlS03NxEN4kSb1yOzm6XdwnV0ASteNQ0c5TZBoCetEpTebmsqKErPIS30oBZDGDDvXMz4tic6X1QHUVt00rl3l7cp2",
  },

  // Returns policy, given to Google with each product (run npm run sync after changing it).
  // days: how long after delivery a buyer can send it back (0 = no returns). buyerPaysPostage: who pays to post it back.
  // page: optional link to a page explaining the policy, e.g. "/returns".
  returns: { days: 14, buyerPaysPostage: true, page: "/delivery-returns" },

  // Your own domain for GitHub Pages, e.g. "1000errors.com" (then run npm run sync). Share links,
  // canonical tags and sitemap.xml use it. (Not decided yet: .com or .uk.)
  customDomain: "1000errors.uk",

  // Set by `npm run eject`. When true, `npm run sync` no longer overwrites this site's
  // index.html / app.js / styles.css etc, so you can customise them freely.
  ejected: false,
};
