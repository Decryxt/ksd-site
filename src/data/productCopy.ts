export type CategoryKey = "necklaces" | "bracelets" | "earrings" | "belly-chains" | "anklets" | "diamonds" | "high-end-pearls";

export type ProductCopy = {
  title?: string;
  shortDescription?: string;
  description?: string;
  details?: string[];
  price?: number;
  stripePriceId?: string;
  squareCheckoutUrl?: string;
  squareVariationId?: string;
  sku?: string;

  variants?: {
    name: string;
    squareVariationId: string;
  }[];

  status?: "active" | "coming-soon" | "sold-out" | "preorder";
  preorderShipDate?: string;

  collection?: string;
};

export const productCopy: Partial<Record<CategoryKey, Record<string, ProductCopy>>> = {
  necklaces: {
    "mothers-necklace": {
      price: 60,

      squareVariationId: "F5ZIGZ63EFHEPLOIS5XB6K7G",

      status: "preorder",
      preorderShipDate: "2026-04-28",

      shortDescription:
        "A limited Mother’s Day keepsake necklace designed to hold the ones she loves closest, with customizable boy or girl birthstone charms on a delicate gold-filled chain.",

      description:
        "The Mother’s Necklace is a sentimental keepsake designed to celebrate the people she loves most. Crafted with an 18” gold-filled chain and a delicate charm holder, this piece is made to be personalized with as many boy or girl birthstone charms as desired. Each pendant is chosen by figure and birth month, creating a necklace that feels deeply personal, meaningful, and made to treasure. Thoughtful, feminine, and giftable, it’s a limited-time design created especially for Mother’s Day.",

      details: [
        "Mother’s Day exclusive",
        "Preorder item",
        "18” gold-filled chain",
        "3 mm charm holder",
        "1.8 mm boy/girl charm design",
        "Add as many pendants as desired",
        "Each pendant includes a selected birth month stone",
      ],
    },

    "large-pearl-cross-necklace": {
      price: 55,

      stripePriceId: "price_1T8VytQfJ3BDSPk8uVP6km2H",

      squareCheckoutUrl: "https://square.link/u/wVLovtlm",

      squareVariationId: "KZISXRWMZAXJUZUTHJT23HXM",

      status: "sold-out",

      shortDescription:
        "An organically shaped freshwater pearl cross suspended on a delicate 14k gold-filled chain—bold, luminous, and reverently refined.",

      description:
        "The Large Pearl Cross Necklace is a statement in softness and strength. Sculpted from luminous freshwater pearl, the cross pendant carries a natural, organic texture that reflects light with subtle iridescence. Suspended from a delicate 14k gold-filled chain, it balances presence with elegance—bold in silhouette, yet effortlessly feminine. Designed to feel both meaningful and modern, it layers beautifully or stands alone as a radiant focal point.",

      details: [
        "Freshwater pearl cross pendant",
        "Each cross is organically shaped and unique",
        "14k gold-filled chain",
        "Lightweight statement design",
        "Hand-assembled in small batches",
      ],
    },

    "midnight-shore-choker": {
      price: 50,

      squareVariationId: "OL2BBVF6OS44RWFUF7EAPCIG",

      status: "sold-out",
      
      collection: "golden-hour-muse",

      shortDescription:
        "Deep sapphire beads with luminous gold accents—sleek, coastal, and quietly captivating.",

      description:
        "The Midnight Shore Choker captures the quiet contrast of ocean depth and golden light. Rich sapphire-toned beads wrap delicately around the neckline, accented by polished gold spheres that reflect warmth with every movement. Designed to sit close to the collarbone, it offers a refined, modern silhouette—minimal yet striking. Effortlessly elegant and endlessly versatile, it brings a subtle coastal edge to both everyday wear and elevated moments.",

      details: [
        "Deep sapphire-toned beaded choker",
        "Polished gold sphere accents",
        "Close-to-neck, choker-length fit",
        "Lightweight and comfortable for daily wear",
        "Hand-assembled in small batches",
      ],
    },

    "poppy-necklace": {
      price: 70,

      stripePriceId: "price_1T9EEhQfJ3BDSPk8DkY8TAW5",

      squareVariationId: "S4WJVASEO5AX6WCE2FJOOOAH",

      status: "active",

      collection: "golden-hour-muse",

      shortDescription:
        "A refined gold-filled beaded necklace with softly spaced polished accents—minimal, luminous, and effortlessly elevated.",

      description:
        "The Poppy Necklace is a study in understated shine. Designed with delicate gold-filled beads and finished with softly spaced polished accents, it creates a look that feels both refined and quietly statement-making. The silhouette sits beautifully along the neckline, catching light with a warm, fluid glow that feels timeless yet modern. Minimal enough for everyday wear yet elevated enough to stand alone, Poppy is the kind of piece that brings effortless polish to everything it’s paired with.",

      details: [
        "Gold-filled beaded necklace",
        "Spaced polished accent beads",
        "Weighted, refined silhouette",
        "Designed for everyday wear or layering",
        "Hand-assembled in small batches",
      ],
    },

    "sacred-heart-necklace": {
      price: 35,

      squareVariationId: "5S5K73WKSRA4PN44ICTUYP22",

      status: "sold-out",

      collection: "southern-solstice",

      shortDescription:
        "A textured sacred heart pendant with a deep garnet center, suspended from an 18k gold-filled chain for a romantic, meaningful everyday piece.",

      description:
        "The Sacred Heart Necklace is a romantic statement of warmth, devotion, and timeless beauty. Featuring a detailed textured heart pendant centered with a rich garnet stone, this piece brings a vintage-inspired feel to an effortless everyday necklace. Finished on an 18k gold-filled chain, it catches the light beautifully whether worn alone as a meaningful focal piece or layered into your favorite golden stack.",

      details: [
        "Sacred heart pendant design",
        "Garnet stone center",
        "18k gold-filled chain",
        "Textured vintage-inspired finish",
        "Perfect for layering or wearing alone",
      ],
    },

    "the-ever-necklace": {
      price: 45,

      squareVariationId: "EV7VGRILYCTI6YQCAMSLVBFJ",

      status: "active",

      collection: "southern-solstice",

      shortDescription:
        "A colorful gemstone necklace finished with a radiant sacred heart pendant—bold, romantic, and made to bring warmth to every outfit.",

      description:
        "The Ever Necklace is made for golden days, color-filled moments, and jewelry that feels like it carries a story. Soft pink, coral, orange, and lavender gemstone beads create a warm sunset-inspired strand, finished with a radiant sacred heart pendant in gold. Playful yet meaningful, this necklace brings a little vintage romance to your stack and makes a beautiful statement worn on its own.",

      details: [
        "Multicolor gemstone bead strand",
        "Pink, coral, orange, and lavender tones",
        "Radiant sacred heart pendant",
        "Gold-toned clasp and findings",
        "One-of-a-kind statement piece",
      ],
    },

    "turquoise-paradise-necklace": {
      price: 60,

      squareVariationId: "PUEFCZQ3WFTEBYWQ2YRGCAVB",

      status: "sold-out",

      collection: "southern-solstice",

      shortDescription:
        "Turquoise-inspired beads paired with polished gold accents—bold, sunlit, and made for a dreamy coastal-western stack.",

      description:
        "The Turquoise Paradise Necklace is made for warm days, golden light, and effortless statement styling. Vibrant turquoise-inspired beads are paired with polished gold accents for a bold yet easy-to-wear design that feels coastal, western, and sun-soaked all at once. Finished with a balanced beaded pattern and radiant shine, this necklace brings a pop of color to any outfit and looks beautiful worn alone or layered into your everyday stack.",

      details: [
        "Turquoise-inspired bead strand",
        "Polished gold accent beads",
        "Coastal-western statement design",
        "Bold pop of color",
        "Hand-assembled in small batches",
      ],
    },

    "gunsmoke-necklace": {
      price: 65,

      squareVariationId: "EYJTAORE3VMD7QSNMKA35GKD",

      status: "sold-out",

      collection: "southern-solstice",

      shortDescription:
        "Turquoise-inspired beads mixed with smoky black, silver, and polished gold accents—bold, western, and made for statement layering.",

      description:
        "The Gunsmoke Necklace is made for bold western styling with a sunlit coastal edge. Turquoise-inspired beads are paired with smoky black and silver-toned accents, then finished with polished gold beads for a rich mix of color, shine, and texture. Striking without feeling overdone, this necklace brings a rugged yet feminine statement to your stack and looks beautiful worn alone or layered with your everyday favorites.",

      details: [
        "Turquoise-inspired bead strand",
        "Smoky black and silver-toned accents",
        "Polished gold accent beads",
        "Bold western statement design",
        "One-of-a-kind handcrafted piece",
      ],
    },

    "flutter-necklace": {
      price: 35,

      squareVariationId: "FXNVWEQVO25S4SE6XT27EXX4",

      status: "sold-out",

      collection: "southern-solstice",

      shortDescription:
        "A sparkling butterfly pendant on an 18k gold-filled chain—delicate, feminine, and made to bring a little lightness to your everyday stack.",

      description:
        "The Flutter Necklace captures the soft, playful beauty of a butterfly in a piece designed for everyday wear. A shimmering pavé butterfly pendant hangs from an 18k gold-filled chain, catching the light with every movement. Delicate enough to layer and special enough to wear on its own, it adds a feminine golden touch to everything from sunlit dresses to your everyday basics.",

      details: [
        "Pavé butterfly pendant",
        "18k gold-filled chain",
        "Delicate sparkling finish",
        "Lightweight everyday wear",
        "Perfect for layering or wearing alone",
      ],
    },

    "the-signature-necklace": {
      price: 60,

      squareVariationId: "7WKS3OBT5KVEU3LVGUQ6GSK2",

      status: "active",

      collection: "golden-hour-muse",

      shortDescription:
        "A brushed gold medallion with delicate crystal accents—personal, luminous, and effortlessly timeless.",

      description:
        "The Signature Necklace is designed as a modern keepsake—minimal in form, yet rich in meaning. A softly brushed gold medallion creates a warm, satin-like glow, centered with an engraving. Surrounding crystal accents catch the light with subtle brilliance, adding just enough radiance to elevate the piece without overpowering its simplicity. Suspended from a fine gold chain, the silhouette feels clean, intentional, and endlessly wearable. Whether worn as a personal signature or a meaningful gift, it’s a piece that carries both presence and sentiment in perfect balance.",

      details: [
        "Brushed gold medallion pendant",
        "Engraved centerpiece",
        "Subtle crystal accent stones",
        "Delicate gold-toned chain",
        "Lightweight and comfortable for daily wear",
        "Hand-assembled in small batches",
      ],
    },

    "beaded-cross-choker": {
      price: 45,

      squareVariationId: "Q5CPCVIU4ZIL2DUHYFJ6ZAQG",

      status: "sold-out",

      shortDescription:
        "A delicate gold beaded choker centered with a luminous pearl cross—soft, radiant, and quietly statement-making.",

      description:
        "The Beaded Cross Choker is a refined balance of minimalism and meaning. Designed with a strand of polished gold-filled beads, it sits gently along the neckline, creating a soft, sculpted silhouette that catches light with every movement. At its center, a small freshwater pearl cross adds an organic, luminous focal point—subtle yet distinctive. The contrast between the structured beading and the natural texture of the pearl brings depth to the piece, making it feel both elevated and effortlessly wearable. Designed to layer or stand alone, it carries a quiet presence that feels timeless, feminine, and thoughtfully composed.",

      details: [
        "Gold-filled beaded choker",
        "Freshwater pearl cross pendant",
        "Structured yet delicate silhouette",
        "Light-catching polished finish",
        "Hand-assembled in small batches",
      ],
    },

    "boho-talisman-necklace": {
      price: 45,

      squareVariationId: "3EMPQEH47WAITLOOUSBKGPL2",

      status: "sold-out",

      shortDescription:
        "An organic freshwater pearl talisman set with delicate gold and gemstone details—textural, luminous, and quietly symbolic.",

      description:
        "The Boho Talisman Necklace is a piece defined by natural beauty and subtle storytelling. Centered around an organically shaped freshwater pearl, each pendant carries its own unique form and surface, softly reflecting light with an iridescent glow. Set into the pearl, delicate gold and gemstone accents create a talisman-like focal point—intimate, imperfect, and full of character. Suspended from a fine gold chain, the silhouette feels effortless yet elevated, blending coastal softness with a hint of vintage-inspired detail. Designed to be worn daily or layered with intention, it brings a sense of quiet individuality and warmth to any look.",

      details: [
        "Organic freshwater pearl pendant",
        "Embedded gold and gemstone details",
        "Each piece is naturally unique in shape",
        "Delicate gold chain",
        "Hand-assembled in small batches",
      ],
    },

    "sardine-dreams-necklace": {
      price: 55,

      squareVariationId: "JJGMDIQAUX4DTD6BG7PCPX35",

      status: "active",

      collection: "southern-solstice",

      shortDescription:
        "A polished gold chain finished with a vintage-inspired sardine charm and luminous pearl drop—playful, coastal, and effortlessly golden.",

      description:
        "The Sardine Dreams Necklace captures the playful spirit of sun-soaked coastlines and long summer days by the water. A polished gold chain is finished with a detailed sardine charm and an organic pearl drop, creating an unexpected pairing that feels both whimsical and refined. The mixed charms add movement, texture, and a collected seaside feel, while the warm golden finish makes it easy to style alone or layered with your favorite necklaces. Distinctive yet effortlessly wearable, it’s a coastal statement piece made for everyday adventures.",

      details: [
        "Polished gold chain",
        "Vintage-inspired sardine charm",
        "Organic pearl drop charm",
        "Safety-pin-style charm holder",
        "Playful coastal-inspired design",
        "Hand-assembled in small batches",
      ],
    },

    "shes-from-texas-necklace": {
      price: 45,

      squareVariationId: "P5TJI4Y7RBGX46EAYQWX6EON",

      status: "active",

      collection: "southern-solstice",

      shortDescription:
        "A gold-filled chain featuring a stainless steel 'She's From Texas' pendant, finished with a CZ accent for a subtle touch of sparkle and Texas pride.",

      description:
        "The She's From Texas Necklace is a timeless nod to Southern roots and Texas pride. A classic gold-filled chain is paired with a stainless steel pendant engraved with 'She's From Texas,' accented by a delicate CZ stone set in the center of the 'O' in 'From.' Designed for effortless everyday wear, the necklace comes with a 20-inch standard chain and a 2-inch extender for an adjustable fit. The stainless steel pendant is made to resist tarnishing, keeping this statement piece shining season after season.",

      details: [
        "Gold-filled 20-inch chain",
        "2-inch extender included",
        "Stainless steel 'She's From Texas' pendant",
        "CZ accent in the 'O' of 'From'",
        "Tarnish-resistant pendant",
        "Southern-inspired statement design",
      ],
    },

    "moonstone-pendant-necklace": {
      price: 75,

      squareVariationId: "Z4KXTX25GHHIM47BA7PFV2WU",

      status: "active",

      collection: "southern-solstice",

      shortDescription:
        "A delicate gold necklace featuring a textured circular pendant centered with luminous moonstone—timeless, feminine, and quietly radiant.",

      description:
        "The Moonstone Pendant Necklace is natural stone imported from India. Pairs an understated golden silhouette with the soft, natural glow of moonstone. Suspended from a delicate gold chain, the textured circular pendant features a luminous moonstone center that catches the light with an ethereal shimmer. Its organic detailing gives the piece a vintage, heirloom-inspired feel while remaining refined enough for everyday wear. Elegant on its own and effortless to layer, it brings a subtle touch of warmth, meaning, and celestial beauty to any look.",

      details: [
        "Delicate gold chain",
        "Textured circular pendant",
        "Luminous moonstone center",
        "Vintage-inspired detailing",
        "Designed for everyday wear or layering",
        "Hand-assembled in small batches",
      ],
    },

    "the-runway-necklace": {
      price: 50,

      squareVariationId: "RKR7BNTX6CDK4DMXRF5LB2VO",

      status: "sold-out",

      shortDescription:
        "A gold necklace anchored by a cluster of elongated baroque pearls—bold, luminous, and effortlessly editorial.",

      description:
        "The Runway Necklace is designed to make a statement through texture, movement, and form. Featuring a gold chain silhouette, the piece is centered by a cluster of elongated baroque freshwater pearls, each uniquely shaped and naturally luminous. The composition creates a sculptural focal point that feels both organic and elevated, catching light from every angle with a soft iridescent glow. Balanced by the delicacy of the chain, the design feels intentional yet effortless—bold enough to stand alone, yet fluid enough to layer. Inspired by coastal light and editorial styling, it brings a refined, runway-ready presence to any look.",

      details: [
        "Gold chain design",
        "Cluster of elongated baroque freshwater pearls",
        "Each pearl is naturally unique in shape",
        "Sculptural, statement silhouette",
        "Hand-assembled in small batches",
      ],
    },

    "sahara-necklace": {
      price: 100,

      status: "active",

      collection: "southern-solstice",

      shortDescription:
        "A sculptural crocodile pendant, hand carved, and paired with the signature Poppy Necklace, sunlit, and effortlessly Western.",

      description:
        "The Sahara Crocodile Necklace brings a touch of the untamed to your jewelry collection. A sculptural crocodile pendant is paired with our signature Poppy Necklace, creating a statement piece that feels earthy, elevated, and effortlessly bold. Available in two distinctive shades, choose luminous Turquoise for a softer sunlit look or deep Lapis for a richer, more dramatic finish.",

      details: [
        "Sculptural crocodile pendant",
        "Gold beaded design",
        "Available in Turquoise or Lapis",
        "Western-inspired statement design",
        "Hand-assembled in small batches",
        "Hand carved to perfection",
      ],

      variants: [
        {
          name: "Turquoise",
          squareVariationId: "QWTF2EGMKVHI6IASXO4SIQKJ",
        },
        {
          name: "Lapis",
          squareVariationId: "2JQSAINMNKTO5552C2AM277F",
        },
      ],
    },

    "sundial-necklace": {
      price: 40,

      squareVariationId: "2JOBJTAL7UQ3BXMSABRQ6Y7M",

      status: "active",

      collection: "golden-hour-muse",

      shortDescription:
        "A sculptural hammered brass spiral suspended on a delicate chain—warm, radiant, and effortlessly bold.",

      description:
        "The Sundial Necklace captures the quiet movement of light through a single sculptural form. Centered around a hand-textured hammered brass spiral, the pendant reflects light in soft, shifting tones—creating a warm, sunlit glow against the skin. The organic shape feels both intentional and free, echoing the natural rhythm of time and motion. Suspended from a fine gold-toned chain, the piece balances bold presence with everyday wearability. Earthy yet refined, it brings an artistic warmth and understated statement to any look.",

      details: [
        "Hammered brass spiral pendant",
        "Textured surface for natural light reflection",
        "Delicate gold-toned chain",
        "Lightweight and comfortable for daily wear",
        "Hand-assembled in small batches",
      ],
    },

    "poppy-necklace-summer-26": {
      price: 90,

      squareVariationId: "QWVD6G6S35CMX2FODGYICCFH",

      status: "active",

      collection: "southern-solstice",

      shortDescription:
        "A gold-filled beaded necklace finished with a personalized initial charm—sunlit, feminine, and effortlessly coastal.",

      description:
        "The Poppy Necklace Summer 26 is a personalized take on one of Katherine Sterling Designs’ signature golden silhouettes. Designed with luminous gold-filled beading, the necklace catches the light with a warm, polished glow while sitting beautifully along the neckline. A single initial charm adds a personal, keepsake-like detail, making the piece feel both meaningful and easy to wear. Refined yet playful, it brings a sunlit coastal elegance to everyday styling and layers effortlessly with other gold favorites.",

      details: [
        "Gold-filled beaded necklace",
        "Personalized single initial charm",
        "Polished gold bead detailing",
        "Designed for everyday wear or layering",
        "Lightweight, feminine silhouette",
        "Hand-assembled in small batches",
      ],
    },

    "lydia-necklace": {
      price: 85,

      squareVariationId: "RW64DN2GV66LHU3HUWUKJCD7",

      status: "sold-out",

      collection: "southern-solstice",

      shortDescription:
        "A radiant gold beaded necklace finished with a crystal butterfly charm—bold, feminine, and sun-warmed with Southern romance.",

      description:
        "The Lydia Necklace brings a golden, feminine softness to the Southern Solstice collection. Designed with polished gold-filled beading and accented by a luminous crystal butterfly charm, the piece catches the light with a warm, radiant glow. The butterfly detail adds a romantic sense of movement and transformation, while the structured beaded silhouette gives the necklace a bold yet wearable presence. Effortless on its own and striking when layered, Lydia feels sunlit, expressive, and deeply feminine—an ode to golden Southern warmth and heirloom-inspired charm.",

      details: [
        "Gold-filled beaded necklace",
        "Crystal butterfly charm centerpiece",
        "Polished gold bead detailing",
        "Warm, radiant statement silhouette",
        "Designed for everyday wear or layering",
        "Hand-assembled in small batches",
      ],
    },

    "poppy-x-initial-and-birthstone-necklace": {
      price: 90,

      squareVariationId: "RZN3KE4RZHQSGGCOFF7WEAKR",

      status: "active",

      shortDescription:
        "A polished gold beaded necklace personalized with initial charms and birthstones—sweet, sentimental, and made to feel uniquely yours.",

      description:
        "The Poppy X Initial & Birthstone Necklace is a personal keepsake designed with playful charm and meaningful detail. Crafted with a delicate strand of polished gold beads, the necklace features custom initial charms paired with dainty birthstone accents, creating a piece that feels intimate, sentimental, and effortlessly wearable. Each charm adds a small touch of story—whether chosen for children, loved ones, initials, or special months—while the gold beaded silhouette keeps the design bright, feminine, and timeless. Sweet yet elevated, it is perfect for everyday layering or wearing on its own as a personalized statement.",

      details: [
        "Polished gold beaded necklace",
        "Custom gold initial charms",
        "Dainty birthstone charm accents",
        "Personalized design made to order",
        "Lightweight and comfortable for daily wear",
        "Hand-assembled in small batches",
      ],
    },

    "luxury-strand-necklace": {
      price: 50,

      stripePriceId: "price_1T8W26QfJ3BDSPk8efg9LBpl",

      squareVariationId: "3A5CK3PFEDGOLCTQMZ5LZG34",

      status: "sold-out",

      shortDescription:
        "A refined vertical strand pendant on a delicate 14k gold-filled chain—minimal, luminous, and quietly elevated.",

      description:
        "The Luxury Strand Necklace is designed for understated elegance. A slender vertical strand pendant rests on a fine 14k gold-filled chain, catching light with a subtle shimmer that feels both modern and timeless. Clean in silhouette yet softly radiant, it’s the piece you reach for when you want polish without effort. Wear it alone for a refined statement or layer it into your everyday gold for a dimensional, elevated finish.",

      details: [
        "Vertical strand pendant design",
        "14k gold-filled chain",
        "Minimal, modern silhouette",
        "Lightweight and ideal for layering",
        "Hand-assembled in small batches",
      ],
    },

    "pearl-cross-necklace": {
      price: 50,

      stripePriceId: "price_1T8W2vQfJ3BDSPk8c3j0SknU",

      squareVariationId: "EY3NLB43LP6VWI6WIQ2I3F76",

      status: "active",

      shortDescription:
        "A delicate freshwater pearl cross framed in gold on a fine 14k gold-filled chain—soft, meaningful, and timeless.",

      description:
        "The Pearl Cross Necklace is a refined expression of faith and femininity. A softly luminous mother-of-pearl cross is framed in gold and suspended from a delicate 14k gold-filled chain, creating a look that feels both timeless and modern. Subtle in size yet rich in detail, it’s designed for everyday wear—layered effortlessly or worn alone as a quiet statement. Light-catching and meaningful, it brings warmth and softness to any look.",

      details: [
        "Freshwater Pearl cross pendant",
        "Gold-framed setting",
        "14k gold-filled chain",
        "Lightweight everyday design",
        "Hand-assembled in small batches",
      ],
    },

    "the-luxe-necklace": {
      price: 120,

      squareVariationId: "PD63FHSRJ73FGCBIMDI4FOYP",

      status: "active",

      shortDescription:
        "A timeless strand of polished 18k gold-plated beads, finished with an adjustable clasp and delicate star detail.",

      description:
        "The Luxe Necklace is a refined statement in effortless golden elegance. A continuous strand of luminous, polished 18k gold-plated beads creates a beautifully timeless silhouette with a rich, radiant finish. Designed for versatility, this necklace features an adjustable clasp with a delicate star ending, allowing it to sit beautifully on its own or alongside your favorite layered pieces. From sun-drenched afternoons to elevated evenings, The Luxe Necklace brings a touch of coastal glamour to every look.",

      details: [
        "18k gold-plated beads",
        "Polished, luminous gold finish",
        "19-inch total length",
        "Adjustable clasp with 2-inch shortening option",
        "Delicate star finishing detail",
        "Designed for effortless layering",
      ],
    },

    "golden-butterfly-pearl-necklace": {
      price: 85,

      squareVariationId: "WSQQHWACBEEXNFNNK3LLSELM",

      status: "active",

      shortDescription:
        "A golden beaded necklace featuring a luminous freshwater pearl and a sculptural butterfly accent.",

      description:
        "The Golden Butterfly Pearl Necklace captures the beauty of nature in a warm, golden silhouette. A luminous freshwater pearl rests beside a polished gold butterfly, creating a delicate focal point along a strand of gold-plated beads. Subtle variations in bead size and texture add dimension and character, while the butterfly brings a playful, free-spirited touch. Effortlessly elegant on its own or layered with your favorite necklaces, this piece embodies the charm of sun-drenched coastal days.",

      details: [
        "Luminous freshwater pearl",
        "Sculptural gold butterfly accent",
        "18k gold-plated beads",
        "Select 14k gold-plated beads",
        "Mixed bead sizes and textures",
        "19-inch necklace length",
      ],
    },

    "pink-solstice-necklace": {
      price: 80,

      squareVariationId: "RFABLPIUGJWFSR5ZFYVPV4CK",

      status: "active",

      shortDescription:
        "Vibrant pink beads mingle with polished 18k gold-plated accents in a playful necklace inspired by sun-drenched coastal days.",

      description:
        "The Pink Solstice Necklace brings a vibrant pop of color to effortless coastal styling. A strand of rich pink beads is thoughtfully accented with varying sizes of polished 18k gold-plated beads, creating a beautiful balance of color, texture, and golden radiance. Its playful silhouette captures the spirit of endless summer, while its delicate proportions make it perfect for everyday wear. Wear it alone for a colorful statement or layer it with your favorite gold necklaces for a collected, sun-kissed look.",

      details: [
        "Vibrant pink beaded design",
        "18k gold-plated accent beads",
        "Mixed bead sizes",
        "Polished golden finish",
        "17-inch necklace length",
        "Perfect for everyday wear and layering",
      ],
    },

    "star-of-the-sea-necklace": {
      price: 45,

      squareVariationId: "DNK67YFOYN6H3KZY6XPKEPYB",

      status: "active",

      collection: "southern-solstice",

      shortDescription:
        "A radiant gold starfish pendant with a sculptural spiral center—coastal, sunlit, and effortlessly statement-making.",

      description:
        "The Star Of The Sea Necklace is a bold coastal statement inspired by warm ocean light and seaside treasures. Centered around a polished gold starfish pendant, the design features a raised spiral detail that adds movement, texture, and a touch of bohemian charm. The hammered, reflective surface catches the light beautifully, creating a golden glow that feels both playful and elevated. Suspended from a sleek gold-toned chain, this necklace brings a sun-kissed, beach-luxe finish to any look—perfect worn alone as a statement piece or layered with delicate chains for a more collected coastal feel.",

      details: [
        "Gold starfish pendant necklace",
        "Raised spiral center detail",
        "Textured reflective finish",
        "Gold-toned chain",
        "Coastal-inspired statement design",
        "Lightweight and comfortable for wear",
        "Hand-assembled in small batches",
      ],
    },

    "the-faye-necklace": {
      price: 85,

      squareVariationId: "QH3N4WZ323WSM2YUJJPSMKEW",

      status: "active",

      shortDescription:
        "A sculptural trio of luminous ivory pearls accented with delicate golden detailing—organic, romantic, and effortlessly coastal.",

      description:
        "This necklace celebrates the beauty of organic pearl formations through a thoughtfully composed sculptural pendant. Two elongated baroque pearls are arranged above a rounded luminous pearl, separated by polished golden accents and suspended from a delicate gold box chain. The interplay of irregular textures, soft iridescence, and warm golden reflections evokes the effortless elegance of the Mediterranean coastline. Refined yet distinctive, this piece brings a contemporary expression to timeless pearl jewelry, designed to be worn alone or layered with your favorite golden essentials.",

      details: [
        "Delicate golden box chain",
        "Two elongated baroque pearls",
        "Rounded luminous ivory pearl",
        "Ribbed and polished golden accents",
        "Sculptural three-pearl pendant",
        "Organic texture and iridescent finish",
        "Mediterranean-inspired coastal elegance",
      ],
    },

    "the-foxy-necklace": {
      price: 80,

      squareVariationId: "W2XTYDFMF6MHZHLVAW5AYL5M",

      status: "active",

      shortDescription:
        "A luminous smoky-grey pearl suspended from a delicate golden chain, accented with a single sparkling gemstone—minimal, mysterious, and effortlessly elegant.",

      description:
        "The Foxy Necklace captures the allure of understated glamour through a beautifully minimal silhouette. A rounded smoky-grey pearl hangs from a delicate golden box chain, revealing subtle silvery undertones and a single sparkling gemstone accent. The contrast between cool pearl iridescence and warm golden detailing creates a refined expression of vintage European elegance. Intimate yet distinctive, Foxy transitions effortlessly from everyday styling to sophisticated evening wear. Wear it alone for a quiet statement or pair it with The Foxy Earrings for a beautifully coordinated ensemble.",

      details: [
        "Delicate golden box chain",
        "Luminous smoky-grey pearl pendant",
        "Single round sparkling gemstone accent",
        "Polished golden bail",
        "Subtle silvery iridescence",
        "Minimalist, vintage-inspired silhouette",
        "Pairs beautifully with The Foxy Earrings",
      ],
    },

    "the-lolita-necklace": {
      price: 100,

      squareVariationId: "YAH2T5YP74LWQ6GOHBKGIHHM",

      status: "active",

      shortDescription:
        "A luminous pearl pendant adorned with celestial detailing, paired with a golden medallion and a delicate sparkling cross—romantic, meaningful, and effortlessly refined.",

      description:
        "The Lolita Necklace brings together vintage European romance and contemporary coastal elegance. Suspended from a polished golden paperclip chain, a luminous pearl pendant features an intricate celestial centerpiece surrounded by a halo of sparkling stones. An organic golden medallion and delicate embellished cross introduce an intimate expression of faith and femininity. Rich in texture and quiet symbolism, Lolita feels like a treasured heirloom collected along the Mediterranean coast. Beautiful worn alone or layered with your favorite golden essentials.",

      details: [
        "Polished golden paperclip chain",
        "Luminous statement pearl pendant",
        "Celestial centerpiece with sparkling halo detailing",
        "Organic golden medallion",
        "Delicate stone-embellished cross charm",
        "Vintage European-inspired design",
        "Designed for effortless layering",
      ],
    },

    "the-harlowe-necklace": {
      price: 75,

      squareVariationId: "APLWMC7WU6BBWIM3EFMVTH3N",

      status: "active",

      shortDescription:
        "A striking turquoise-blue pendant framed by sculpted golden beads, blending Southwestern romance with refined everyday luxury.",

      description:
        "The Harlowe Necklace captures the warmth of desert sunlight and the captivating beauty of turquoise hues. Suspended from a delicate golden box chain, its elongated pendant combines a vibrant turquoise-blue bead with intricately sculpted sunburst beads, ribbed textures, and polished gold accents. The balance of organic veining and luminous golden details creates a distinctly vintage-inspired silhouette. Rooted in Southwestern romance with an elevated coastal sensibility, Harlowe is a timeless statement designed to be treasured, worn alone, or effortlessly layered.",

      details: [
        "Delicate golden box chain",
        "Turquoise-blue centerpiece with organic veining",
        "Intricately sculpted sunburst beads",
        "Ribbed and polished golden accents",
        "Elongated statement pendant",
        "Vintage Southwestern-inspired design",
        "Designed for effortless layering",
      ],
    },

    "lucky-star-necklace": {
      price: 55,

      stripePriceId: "price_1T8W0mQfJ3BDSPk8e0SCt6jB",

      squareVariationId: "6M27ETVVFB44CTZ5V6OJ55XA",

      status: "sold-out",

      shortDescription:
        "A delicate freshwater pearl star pendant on a fine 14k gold-filled chain—softly luminous and effortlessly celestial.",

      description:
        "The Lucky Star Necklace is a subtle nod to coastal nights and sunlit mornings. A softly sculpted mother-of-pearl star rests on a delicate 14k gold-filled chain, catching the light with a gentle, natural shimmer. Minimal yet meaningful, it’s designed to layer beautifully or stand alone as a refined everyday signature. Feminine, light, and quietly radiant, it brings a soft celestial glow to any look.",

      details: [
        "freshwater pearl star pendant",
        "14k gold-filled chain",
        "Lightweight and ideal for layering",
        "Minimal celestial design",
        "Hand-assembled in small batches",
      ],
    },
  },

  bracelets: {
    "gold-design-bracelet": {
      price: 55,

      stripePriceId: "price_1T8W48QfJ3BDSPk8RipDEUj5",

      squareVariationId: "NDJ4RMTRTVZ3BVM4CC3FICTH",

      status: "sold-out",

      shortDescription:
        "A polished gold-bead bracelet with graduated sizing—bold, minimal, and effortlessly elevated.",

      description:
        "The Gold Design Bracelet is a modern essential with statement presence. Crafted from polished gold-filled beads in a graduated silhouette, it reflects light with a rich, warm glow. Bold yet refined, it balances everyday wearability with elevated design. Whether worn alone for a clean, sculptural look or stacked for added dimension, it brings effortless polish to any outfit.",

      details: [
        "Graduated gold-filled bead design",
        "High-polish reflective finish",
        "Stretch fit for comfortable wear",
        "Bold yet minimal silhouette",
        "Hand-assembled in small batches",
      ],
    },

    "luxe-bracelet": {
      price: 60,

      squareVariationId: "V4BYHOHUOM4MXTNSXSXYCGN3",

      status: "active",

      shortDescription:
        "A bold, high-weight gold-filled bracelet with a sculptural beaded form—substantial, radiant, and unmistakably elevated.",

      description:
        "The Luxe Bracelet is the most substantial piece in the collection—designed with presence, weight, and undeniable impact. Crafted from 18K gold-filled beads, its perfectly rounded silhouette reflects light with a rich, mirror-like glow, creating a striking balance between minimalism and bold luxury. With a heavier feel that sets it apart, the bracelet carries a sense of permanence and intention, sitting confidently on the wrist. Whether worn alone as a statement or layered for added depth, Luxe embodies refined strength and elevated simplicity in its purest form.",

      details: [
        "18K gold-filled beaded bracelet",
        "High-weight design (approximately 1/2 pound)",
        "Polished spherical beads for maximum light reflection",
        "Bold, structured silhouette",
        "Designed for statement wear or layering",
        "Hand-assembled in small batches",
      ],
    },

    "aussie-pearl-bracelet": {
      price: 55,

      squareVariationId: "NMNHS7GZDT7VXLWHMZ7OKQMA",

      status: "sold-out",

      collection: "golden-hour-muse",

      shortDescription:
        "A luminous freshwater pearl bracelet finished with delicate gold beading—soft, coastal, and effortlessly refined.",

      description:
        "The Aussie Pearl Bracelet is a softly radiant piece designed with an easy coastal elegance. A row of organic freshwater pearls brings natural texture and iridescent warmth, while delicate gold-toned beading adds a refined shimmer around the wrist. Each pearl carries its own subtle shape and glow, giving the bracelet a collected, heirloom-inspired feeling. Lightweight and effortless, it is perfect worn alone as a delicate statement or layered into a golden bracelet stack.",

      details: [
        "Organic freshwater pearl accents",
        "Delicate gold-toned beaded bracelet band",
        "Each pearl is naturally unique in shape and luster",
        "Lightweight and comfortable for daily wear",
        "Hand-assembled in small batches",
      ],
    },

    "north-star-bracelet": {
      price: 50,

      squareVariationId: "TKPVNB4LWNWTBVN56ZZA57VY",

      status: "active",

      collection: "southern-solstice",

      shortDescription:
        "Polished golden beads and a delicate medallion charm come together in this timeless bracelet—sunlit, elegant, and effortlessly refined.",

      description:
        "The North Star Bracelet is a radiant everyday piece inspired by the warmth of golden sunlight. A strand of polished, spherical gold beads creates a luminous finish, while a delicate circular star medallion charm adds a touch of intricate detail and timeless elegance. Its classic silhouette feels both understated and distinctive, making it effortless to wear alone or layer into a golden bracelet stack. Refined yet versatile, Solara brings a little golden glow to every moment, from slow coastal mornings to evenings worth remembering.",

      details: [
        "Polished spherical gold beads",
        "Delicate circular star medallion charm with textured detailing",
        "Luminous gold-tone finish",
        "Timeless design for everyday wear",
        "Beautiful worn alone or layered with other bracelets",
        "Effortlessly transitions from casual styling to special occasions",
      ],
    },

    "golden-spur-bracelet": {
      price: 50,

      squareVariationId: "U4R6U57XBEZBYFSA6LD3MXZV",

      status: "active",

      collection: "southern-solstice",

      shortDescription:
        "A bold gold beaded bracelet accented with ribbed statement beads—warm, textured, and rooted in Southern charm.",

      description:
        "The Golden Spur Bracelet brings a bold, sun-warmed edge to the Southern Solstice collection. Designed with polished gold-filled beads and accented by ribbed statement beads, the piece carries a textured richness that feels both elevated and grounded. The alternating bead pattern catches light from every angle, creating a warm golden glow with subtle Western influence. Strong enough to wear alone yet easy to layer into a bracelet stack, Golden Spur is a refined nod to Alyssa’s Texas roots—radiant, feminine, and full of character.",

      details: [
        "Gold-filled beaded bracelet",
        "Ribbed gold accent beads",
        "Polished round bead detailing",
        "Textured Southern-inspired design",
        "Comfortable stretch bracelet silhouette",
        "Hand-assembled in small batches",
      ],
    },

    "the-lucy-bracelet": {
      price: 75,

      squareVariationId: "JYZJCUMYLBLRWQQG7MMPJXYS",

      status: "active",

      shortDescription:
        "A radiant strand of golden beads adorned with intricate sunburst detailing—timeless, refined, and effortlessly luminous.",

      description:
        "The Lucy Bracelet captures the warmth of golden sunlight in a beautifully understated silhouette. Featuring polished, rounded golden beads with sculpted sunburst detailing, each element reflects light with subtle dimension and brilliance. Inspired by sun-drenched coastlines and vintage heirloom jewelry, Lucy brings an elegant sense of texture to your everyday collection. Wear it alone for a refined statement or layer it with your favorite pearls and golden essentials.",

      details: [
        "Polished golden beads",
        "Intricate sunburst detailing",
        "Vintage-inspired silhouette",
        "Luminous, dimensional finish",
        "Designed for effortless everyday layering",
      ],
    },

    "shelly-bracelet": {
      price: 55,

      squareVariationId: "IBSJN3YFY24E4ENCZOLR2ADF",

      status: "active",

      collection: "southern-solstice",

      shortDescription:
        "A delicate gold-filled beaded bracelet featuring polished statement beads and fine detailing for an effortless golden glow.",

      description:
        "The Shelly Bracelet is a refined take on everyday gold. Crafted with gold-filled beads in a delicate alternating pattern, the design pairs polished statement beads with smaller textured detailing for a subtle play of scale and light. Its understated silhouette makes it effortless worn alone, while the dimensional beadwork adds just enough character to complement a layered stack. Warm, feminine, and effortlessly polished, Shelly brings a quiet golden glow to the Southern Solstice collection.",

      details: [
        "Gold-filled beaded bracelet",
        "Polished gold-filled statement beads",
        "Fine gold-filled accent bead detailing",
        "Delicate graduated bead pattern",
        "Minimal everyday silhouette",
        "Hand-assembled in small batches",
      ],
    },

    "sedona-bracelet": {
      price: 50,

      squareVariationId: "3JRESX5772A2SZMEIJJELFMU",

      status: "active",

      collection: "southern-solstice",

      shortDescription:
        "A sun-warmed beaded bracelet pairing luminous turquoise accents with polished gold-filled beads—bold, effortless, and inspired by the Southwest.",

      description:
        "The Sedona Bracelet captures the sunlit beauty and earthy character of the Southwest. Vibrant turquoise-toned beads are paired with polished gold accents in a balanced pattern that feels both bold and effortlessly wearable. The contrast between the cool turquoise and warm golden tones creates a striking desert-inspired palette, while the textured beadwork adds depth and movement to the design. Easy to wear on its own or layered into a stack, Sedona brings a radiant Southwestern spirit to everyday styling.",

      details: [
        "Turquoise-toned beaded design",
        "Polished gold filled beads",
        "Textured ribbed turquoise beads",
        "Warm Southwestern-inspired color palette",
        "Comfortable stretch bracelet silhouette",
        "Hand-assembled in small batches",
      ],
    },

    "betty-bracelet": {
      price: 50,

      squareVariationId: "X3PETJQC625Y4HM5P3TMROEB",

      status: "active",

      collection: "southern-solstice",

      shortDescription:
        "A turquoise and gold-filled beaded bracelet accented with organic stone detailing—sun-warmed, feminine, and effortlessly Southwestern.",

      description:
        "The Betty Bracelet blends the natural beauty of turquoise with the warmth of polished gold-filled beads for a timeless Southwestern-inspired look. Rounded turquoise-toned stones are paired with delicate gold-filled beads and textured accents, creating a balanced design that feels both earthy and refined. Each stone brings its own subtle variation in color and pattern, giving the bracelet an organic, collected character. Easy to wear on its own or layered into a stack, Betty adds a touch of sunlit Western charm to any look.",

      details: [
        "Turquoise-toned natural stone beads",
        "18K Gold-filled accent beads",
        "Textured gold-filled bead detailing",
        "Organic stone variations",
        "Southwestern-inspired design",
        "Comfortable stretch bracelet silhouette",
        "Hand-assembled in small batches",
      ],
    },

    "padme-bracelet": {
      price: 55,

      squareVariationId: "QOWGBGTZYN2U3BNW62JDPEPA",

      status: "active",

      collection: "southern-solstice",

      shortDescription:
        "A delicate gold-filled beaded bracelet featuring a refined mix of polished beads—warm, luminous, and effortlessly elegant.",

      description:
        "The Padme Bracelet is a refined take on the classic beaded bracelet, designed to let the warmth of gold take center stage. A delicate arrangement of polished gold-filled beads creates subtle variation and dimension, catching the light with every movement. Minimal yet distinctive, its understated silhouette makes it effortless to wear alone or layer into a curated bracelet stack. Timeless, feminine, and quietly radiant, Padme brings an elevated golden touch to everyday styling.",

      details: [
        "18K Gold-filled beaded bracelet",
        "Mix of polished and textured beads",
        "Delicate, minimalist silhouette",
        "Warm luminous gold finish",
        "Designed for everyday wear or layering",
        "Comfortable stretch bracelet silhouette",
        "Hand-assembled in small batches",
      ],
    },

    "queen-of-hearts-bracelet": {
      price: 30,

      squareVariationId: "CSSVFELJBB3KFIGNRUTBQQPS",

      status: "sold-out",

      collection: "southern-solstice",

      shortDescription:
        "A gold beaded bracelet finished with a vivid red heart charm—playful, romantic, and full of Southern charm.",

      description:
        "The Queen Of Hearts Bracelet brings a bold romantic accent to the Southern Solstice collection. Designed with polished gold-filled beads, textured ribbed accents, and a vivid red heart charm, the piece feels playful while still carrying a refined golden warmth. The heart detail adds a sweet, expressive focal point, while the mixed bead texture gives the bracelet depth, shine, and personality. Feminine, spirited, and easy to layer, Queen Of Hearts is a sun-warmed statement made for everyday charm and a little extra confidence.",

      details: [
        "Gold-filled beaded bracelet",
        "Vivid red heart charm",
        "Textured ribbed gold accent beads",
        "Polished round bead detailing",
        "Comfortable stretch bracelet silhouette",
        "Hand-assembled in small batches",
      ],
    },

    "initial-and-birth-stone-bracelet": {
      price: 100,

      stripePriceId: "price_1T8W76QfJ3BDSPk8WFr1B9Dd",

      squareVariationId: "5URIATNLTNOGFZ2HD7MIKCB2",

      status: "active",

      shortDescription:
        "A polished gold-bead bracelet personalized with a gold initial charm and a delicate birthstone accent—meaningful, modern, and uniquely yours.",

      description:
        "The Initial & Birthstone Bracelet is a refined expression of personal style. Crafted from luminous gold-filled beads and finished with a bold initial charm and a subtle birthstone accent, it blends sentiment with modern polish. Designed to feel both meaningful and elevated, it’s perfect worn alone as a signature piece or layered into your everyday stack. Personal, timeless, and effortlessly radiant—this is jewelry that tells your story.",

      details: [
        "Gold-filled bead stretch bracelet",
        "Personalized initial charm",
        "Delicate birthstone accent",
        "Comfortable stretch fit",
        "Hand-assembled in small batches",
      ],
    },

    "lucky-star-bracelet": {
      price: 55,

      stripePriceId: "price_1T8W8BQfJ3BDSPk8h7wCh5Tz",

      squareVariationId: "YXT2BH7CLTR2HPV6ZHGHHI6V",

      status: "sold-out",

      shortDescription:
        "A polished gold-bead bracelet finished with a luminous mother-of-pearl star—coastal, celestial, and effortlessly refined.",

      description:
        "The Lucky Star Bracelet blends bold polish with soft celestial detail. Crafted from radiant gold-filled beads and finished with a luminous mother-of-pearl star centerpiece, it captures light with every movement. Designed to feel elevated yet wearable, it’s perfect styled alone for a clean statement or layered into your everyday stack. Feminine, coastal, and quietly radiant, it brings a subtle glow to any look.",

      details: [
        "Gold-filled bead stretch bracelet",
        "Mother-of-pearl star centerpiece",
        "Comfortable stretch fit",
        "Bold yet feminine silhouette",
        "Hand-assembled in small batches",
      ],
    },

    "new-beginning-bracelet": {
      price: 65,

      stripePriceId: "price_1T8W95QfJ3BDSPk8RL5ngYdf",

      squareVariationId: "6Y3CZN7PIRAURUWVIKSH7FMR",

      status: "active",

      shortDescription:
        "A polished gold-bead bracelet centered with a sculptural floral charm—symbolic, refined, and effortlessly radiant.",

      description:
        "The New Beginning Bracelet is designed to symbolize renewal, growth, and fresh starts. Crafted from luminous gold-filled beads and centered with a softly sculpted floral charm, it balances bold shine with meaningful detail. The polished finish reflects light beautifully, while the organic shape of the charm adds softness and dimension. Worn alone or layered into your stack, it’s a radiant reminder of new chapters and quiet strength.",

      details: [
        "Gold-filled bead stretch bracelet",
        "Sculptural floral centerpiece charm",
        "Comfortable stretch fit",
        "Symbolic renewal-inspired design",
        "Hand-assembled in small batches",
      ],
    },

    "new-hope-bracelet": {
      price: 55,

      stripePriceId: "price_1T8WA1QfJ3BDSPk8DPTMiBGv",

      squareVariationId: "OTUGCX2U6AEFPQHETEWCLCIO",

      status: "sold-out",

      shortDescription:
        "Organic freshwater pearls centered with a polished gold floral charm—soft, luminous, and quietly symbolic.",

      description:
        "The New Hope Bracelet blends softness with strength. A strand of organically shaped freshwater pearls wraps the wrist with natural luster and gentle texture, centered by a polished gold floral charm that symbolizes renewal and light. The contrast of luminous pearl and radiant gold creates a piece that feels both heirloom-inspired and modern. Feminine, meaningful, and effortlessly elevated, it layers beautifully or stands alone as a refined statement.",

      details: [
        "Freshwater pearl stretch bracelet",
        "Polished gold floral centerpiece charm",
        "Each pearl is organically shaped and unique",
        "Comfortable stretch fit",
        "Hand-assembled in small batches",
      ],
    },

    "poppy-bracelet": {
      price: 55,

      stripePriceId: "price_1T8WAkQfJ3BDSPk86JzmanM7",

      squareVariationId: "7IM3AYXBL6AJJGSIJJCOD4VU",

      status: "active",

      shortDescription:
        "A dimensional gold-bead bracelet with spaced polished accents—minimal, luminous, and effortlessly stackable.",

      description:
        "The Poppy Bracelet is a refined take on everyday gold. Crafted with delicate gold-filled beads and accented by evenly spaced polished spheres, it creates soft dimension and movement around the wrist. The alternating bead scale adds subtle structure while maintaining a lightweight, elegant feel. Designed to layer beautifully or wear alone as a minimal statement, Poppy is an effortless essential in any coastal-luxury stack.",

      details: [
        "Gold-filled bead stretch bracelet",
        "Spaced polished accent beads",
        "Lightweight and ideal for stacking",
        "Comfortable stretch fit",
        "Hand-assembled in small batches",
      ],
    },

    "initial-x-charm-bracelet": {
      price: 35,

      squareVariationId: "WQYFKVMHAWZ7VLLYRPWHZG2M",

      status: "sold-out",

      collection: "southern-solstice",

      shortDescription:
        "A personalized gold charm bracelet finished with your chosen initial and a butterfly or heart charm—playful, sunlit, and uniquely yours.",

      description:
        "The Initial X Charm Bracelet is made to feel personal, golden, and effortlessly coastal. A delicate gold chain wraps softly around the wrist, finished with your selected initial and your choice of a butterfly or heart charm. The mix of personalized detail and playful charm styling gives the bracelet a sweet, meaningful feel while still keeping it light, feminine, and easy to wear.\n\nPerfect on its own or layered with your everyday favorites, this piece brings a customized touch to any jewelry stack. Whether you choose a letter for yourself, someone you love, or something symbolic, the Initial X Charm Bracelet is designed to carry a little meaning with every wear.",

      details: [
        "Delicate gold bracelet chain",
        "Custom initial charm selection",
        "Choice of butterfly or heart charm",
        "Lightweight and comfortable for everyday wear",
        "Perfect for stacking or wearing alone",
        "Hand-assembled in small batches",
      ],
    },

    "heart-of-gold-bracelet": {
      price: 55,

      stripePriceId: "price_1T8W5GQfJ3BDSPk8A78pTHLM",

      squareVariationId: "EZJXQD5VYW43JUDFCDJ6LUEL",

      status: "active",

      shortDescription:
        "A polished gold-bead bracelet finished with a delicate heart charm—romantic, refined, and effortlessly wearable.",

      description:
        "The Heart of Gold Bracelet is a modern romantic essential. Crafted from luminous gold-filled beads and finished with a softly polished heart charm, it reflects light with a warm, radiant glow. Bold in shine yet delicate in sentiment, it’s designed to be worn daily—stacked with your favorite pieces or styled alone as a subtle statement. Feminine, timeless, and quietly meaningful, it brings warmth to every look.",

      details: [
        "Gold-filled bead stretch bracelet",
        "Polished heart charm detail",
        "Comfortable stretch fit",
        "Bold yet feminine silhouette",
        "Hand-assembled in small batches",
      ],
    },
  },

  earrings: {
    "ophelia-earrings": {
      price: 55,

      stripePriceId: "price_1T8WCgQfJ3BDSPk8YcyO1FjV",

      squareVariationId: "ZPCQOWPGUQNYNGW4JAUGZHFY",

      status: "active",

      shortDescription:
        "Delicate freshwater pearl coin earrings suspended from polished 14k gold-filled hoops—luminous, feminine, and effortlessly refined.",

      description:
        "Delicate, luminous, and effortlessly feminine—the Ophelia Earrings are a quiet statement in natural beauty. Each freshwater pearl coin carries its own organic shape, softly reflecting light with a subtle iridescence that feels both timeless and modern. Suspended from polished 14k gold-filled hoops, they move gently with you—catching warmth, glow, and attention without ever asking for it. Designed for days in the sun and evenings that linger, Ophelia is the piece you reach for when you want to feel softly elevated. Wear them alone for a refined, minimal look, or layer them into your everyday gold for an effortless coastal elegance.",

      details: [
        "Freshwater pearl coin drops",
        "Each pearl is organically shaped and unique",
        "14k gold-filled hoops",
        "Lightweight and comfortable for all-day wear",
        "Hand-assembled in small batches",
      ],
    },

    "saltwater-star-earrings": {
      price: 60,

      squareVariationId: "HX7PE4YOOECG6M6BADDURLVM",

      status: "sold-out",

      collection: "golden-hour-muse",

      shortDescription:
        "Luminous freshwater pearl stars suspended from delicate gold pavé hoops—celestial, radiant, and effortlessly feminine.",

      description:
        "The Saltwater Star Earrings are designed to capture light with a soft, celestial glow. Each organically shaped pearl star brings natural iridescence and subtle texture, suspended from delicate gold pavé hoops that add just the right amount of brilliance. Feminine yet refined, they strike a balance between playful charm and elevated elegance. Inspired by sunlit water and golden hour shimmer, this pair feels dreamy, polished, and endlessly wearable—made to stand out softly from day to night.",

      details: [
        "Freshwater pearl star charms",
        "Gold pavé drop hoops",
        "Soft natural iridescence",
        "Lightweight statement silhouette",
        "Hand-assembled in small batches",
      ],
    },

    "the-harlowe-earrings": {
      price: 80,

      squareVariationId: "YYRLGI4QQHR5VYYER2YF46PH",

      status: "active",

      shortDescription:
        "Golden drop earrings featuring vibrant turquoise-blue beads and intricately sculpted accents—a refined expression of Southwestern romance.",

      description:
        "The Harlowe Earrings capture the spirit of sun-drenched landscapes through a beautiful interplay of golden textures and vibrant turquoise hues. Suspended from delicately textured golden hoops, each elongated drop features a rounded turquoise-blue centerpiece framed by sculpted sunburst beads, ribbed detailing, and polished golden accents. Inspired by vintage Southwestern jewelry and contemporary coastal luxury, Harlowe introduces graceful movement and understated dimension to any look. Wear them as a statement on their own or pair them with The Harlowe Necklace for an effortlessly coordinated ensemble.",

      details: [
        "Textured golden hoop design",
        "Turquoise-blue beads with organic veining",
        "Intricately sculpted sunburst detailing",
        "Ribbed and polished golden accents",
        "Elongated drop silhouette",
        "Vintage Southwestern-inspired design",
        "Pairs beautifully with The Harlowe Necklace",
      ],
    },

    "the-foxy-earrings": {
      price: 80,

      squareVariationId: "CTK52NP4OLK6ZDM5VS5QOPQW",

      status: "active",

      shortDescription:
        "Luminous smoky-grey pearls suspended from polished golden hoops, finished with a delicate sparkling accent—bold, feminine, and effortlessly sophisticated.",

      description:
        "The Foxy Earrings embody understated glamour with a hint of mystery. Suspended from polished golden huggie hoops, each smoky-grey pearl reveals beautiful iridescent undertones, complemented by a delicate sparkling gemstone accent. The contrast between warm gold and cool, moody pearl tones creates an effortlessly refined silhouette inspired by vintage European elegance. Equally captivating with everyday essentials or an evening ensemble, Foxy brings a sophisticated edge to timeless pearl jewelry.",

      details: [
        "Polished golden huggie hoops",
        "Luminous smoky-grey pearl drops",
        "Delicate sparkling gemstone accents",
        "Elegant oval connecting links",
        "Vintage European-inspired silhouette",
        "Designed for everyday and evening styling",
      ],
    },

    "cleo-earrings": {
      price: 50,

      stripePriceId: "price_1T9cJLQfJ3BDSPk8vqj38Vur",

      squareVariationId: "E3R425X2BMCIBB2VECXUF3RH",

      status: "sold-out",

      collection: "golden-hour-muse",

      shortDescription:
        "Luminous freshwater pearl drops suspended from delicate pavé-set studs—timeless, radiant, and quietly elegant.",

      description:
        "Graceful and effortlessly refined, the Cleo Earrings capture the soft glow of coastal light. Each luminous freshwater pearl is suspended from a delicate pavé-set stud, allowing the pearl to move gently and reflect light with subtle iridescence. The balance of sparkling detail and organic pearl form creates a design that feels both classic and modern. Lightweight yet striking, they bring a quiet elegance to everyday wear while remaining timeless enough for special occasions.",

      details: [
        "Round freshwater pearl drop",
        "Pavé-set crystal stud",
        "14k gold-filled setting",
        "Elegant lightweight drop design",
        "Hand-assembled in small batches",
      ],
    },

    "cross-earrings": {
      price: 35,

      squareVariationId: "S3PH5GPELT4BKUAQGUQR2OPG",

      status: "active",

      collection: "southern-solstice",

      shortDescription:
        "Delicate gold huggie hoops finished with sparkling cross charms—simple, meaningful, and perfect for everyday shine.",

      description:
        "The Cross Earrings are a delicate everyday pair with a meaningful touch. Polished gold huggie hoops hold dainty sparkling cross charms that catch the light with soft movement and subtle shine. Lightweight, feminine, and easy to style, they’re perfect worn alone for a simple statement or stacked with your favorite studs for a golden layered look.",

      details: [
        "Gold huggie hoop earrings",
        "Sparkling cross charms",
        "Lightweight everyday wear",
        "Dainty faith-inspired design",
        "Hand-assembled in small batches",
      ],
    },

    "sundial-earrings": {
      price: 45,

      squareVariationId: "IJUQQSO6WVTMWDPJIW3SX7SN",

      status: "sold-out",

      collection: "golden-hour-muse",

      shortDescription:
        "Textured hammered brass spirals that catch the light with every movement—bold, radiant, and artfully organic.",

      description:
        "The Sundial Earrings are a statement in movement and light. Crafted from hammered brass, each spiral form reflects sunlight in shifting patterns, creating a warm, glowing effect with every turn. The organic, hand-textured surface gives each piece a sense of individuality, while the sculptural silhouette adds a bold yet effortless presence. Inspired by the natural rhythm of sun and shadow, these earrings feel both earthy and elevated—designed to stand out while remaining easy to wear. Lightweight and expressive, they bring a golden warmth and artistic edge to any look.",

      details: [
        "Hammered brass spiral design",
        "Textured surface for dynamic light reflection",
        "Lightweight statement drop",
        "Warm golden tone",
        "Hand-assembled in small batches",
      ],
    },

    "wild-child-earrings": {
      price: 65,

      stripePriceId: "price_1T8Ze4QfJ3BDSPk8gJjoWMXP",

      squareVariationId: "ZUK2LP6Q5AZSWI4LP2V5I7S4",

      status: "sold-out",
      collection: "golden-hour-muse",

      shortDescription:
        "Pavé horseshoe charms set with vibrant stones, suspended from polished 14k gold-filled hoops—playful, radiant, and striking.",

      description:
        "The Wild Child Earrings bring vibrant color and sparkle to a sculptural silhouette. Each horseshoe charm is pavé-set with shimmering stones in luminous tones, forming a bold arc of light that catches the sun from every angle. Suspended from polished 14k gold-filled hoops, they feel playful yet refined—designed for statement moments and nights that shimmer a little brighter.",

      details: [
        "Pavé horseshoe charm",
        "Multicolor crystal stones",
        "14k gold-filled hoops",
        "Lightweight drop design",
        "Hand-assembled in small batches",
      ],
    },

    "stella-earrings": {
      price: 35,

      stripePriceId: "price_1T8ZbYQfJ3BDSPk8HC4PP8gS",

      squareVariationId: "3MNZ6DT3LXFWZFFHIOUGKLBH",

      status: "sold-out",
      collection: "golden-hour-muse",

      shortDescription:
        "Textured gold coin charms suspended from polished 14k gold-filled hoops—bold, sunlit, and effortlessly coastal.",

      description:
        "Radiant with movement and texture, the Stella Earrings capture the glow of golden summer light. Each softly hammered coin charm reflects light in organic patterns, creating subtle dimension as they move. Suspended from polished 14k gold-filled hoops, they balance statement and simplicity—perfect for days by the water and evenings that stretch long into warm coastal nights.",

      details: [
        "Textured gold coin charms",
        "14k gold-filled hoops",
        "Lightweight drop design",
        "Organic hammered finish",
        "Hand-assembled in small batches",
      ],
    },

    "paloma-earrings": {
      price: 55,

      stripePriceId: "price_1T8ZfKQfJ3BDSPk89sIfNvIF",

      squareVariationId: "WVHAHVCQN2NJBSRMEP3QLWGD",

      status: "active",
      collection: "golden-hour-muse",

      shortDescription:
        "Luminous freshwater pearl drops suspended from polished 14k gold-filled hoops—classic, feminine, and quietly elegant.",

      description:
        "Graceful and timeless, the Paloma Earrings celebrate the natural beauty of freshwater pearls. Each softly glowing pearl drop reflects light with a gentle warmth, suspended from polished 14k gold-filled hoops for a refined, effortless finish. Elegant enough for evenings yet simple enough for everyday wear, they bring a touch of quiet luxury to any look.",

      details: [
        "Freshwater pearl drops",
        "14k gold-filled hoops",
        "Lightweight drop design",
        "Natural pearl luster",
        "Hand-assembled in small batches",
      ],
    },

    "lucky-star-earrings": {
      price: 55,

      stripePriceId: "price_1T8WBuQfJ3BDSPk80tKTaKUv",

      squareVariationId: "SHNPK6ZJXOYM3Y7EEOYSNUKM",

      status: "sold-out",

      shortDescription:
        "Delicate mother-of-pearl stars suspended from polished 14k gold-filled hoops—soft, luminous, and celestial.",

      description:
        "Light-catching and quietly radiant, the Lucky Star Earrings are designed to bring a subtle celestial glow to your everyday. Each softly sculpted mother-of-pearl star reflects light with a gentle shimmer, suspended from polished 14k gold-filled hoops for a refined, coastal finish. Feminine yet minimal, they move effortlessly with you—perfect for sunlit afternoons and evenings that linger a little longer.",

      details: [
        "Mother-of-pearl star charms",
        "14k gold-filled hoops",
        "Lightweight drop design",
        "Soft natural iridescence",
        "Hand-assembled in small batches",
      ],
    },

    "marina-earrings": {
      price: 35,

      squareVariationId: "2KJQ52EOY7MO37OTSETTW6PV",

      status: "active",

      collection: "southern-solstice",

      shortDescription:
        "Tiny gold fish charms on polished 18k gold-filled hoops—playful, coastal, and made for sunlit everyday wear.",

      description:
        "Inspired by seaside docks, golden afternoons, and the easy charm of coastal living, the Marina Earrings bring a playful ocean detail to a classic everyday hoop. Tiny gold fish charms dangle from polished 18k gold-filled hoops, catching the light with subtle movement and a warm sunlit shine. Lightweight and effortless, they’re perfect for adding a touch of seaside personality to your daily stack while still feeling refined, minimal, and easy to wear.",

      details: [
        "Tiny gold fish charms",
        "14k gold-filled hoops",
        "Lightweight everyday wear",
        "Playful coastal design",
        "Hand-assembled in small batches",
      ],
    },

    "sand-dollar-earrings": {
      price: 40,

      stripePriceId: "price_1T8WE9QfJ3BDSPk8kqaHcmQ2",

      squareVariationId: "IFEGBZVPACINTIN7LYGBIVDL",

      status: "sold-out",

      shortDescription:
        "Tiny gold sand dollar drops on polished 14k gold-filled hoops—sunlit, coastal, and effortlessly wearable.",

      description:
        "Inspired by shoreline mornings and sun-warmed salt air, the Sand Dollar Earrings are a subtle coastal signature. Small round sand dollar charms catch the light with a softly textured finish, suspended from polished 14k gold-filled hoops for an easy, refined glow. Minimal yet distinctive, they’re made for everyday wear—perfect alone for a clean look or layered with your favorite gold for a lived-in coastal elegance.",

      details: [
        "Textured sand dollar coin charms",
        "14k gold-filled hoops",
        "Lightweight everyday wear",
        "Minimal coastal design",
        "Hand-assembled in small batches",
      ],
    },

    "pearl-bead-earrings": {
      price: 40,

      stripePriceId: "price_1T8WDOQfJ3BDSPk89pxVsEea",

      squareVariationId: "H5BBXLT3P3RWGBIF2T3UU2IG",

      status: "active",

      shortDescription:
        "A minimalist pearl drop with a soft, warm glow.",

      description:
        "Delicate pearl drops designed for everyday elegance—simple, luminous, and effortlessly coastal. Lightweight and flattering, they’re made to pair with anything from linen sets to evening looks.",

      details: [
        "Freshwater pearl drop",
        "Gold-filled hardware",
        "Lightweight everyday wear",
        "Hand-assembled in small batches",
      ],
    },
  },

  "belly-chains": {
    "bohemian-belly-chain": {
      price: 60,

      squareVariationId: "EI7ZGQLOPJ4UXVNGXGPZITQT",

      status: "sold-out",

      collection: "golden-hour-muse",

      shortDescription:
        "A delicate gold belly chain adorned with softly hammered disc charms—light-catching, feminine, and effortlessly coastal.",

      description:
        "The Bohemian Belly Chain is designed to move with you—subtle, radiant, and endlessly refined. A fine gold chain drapes gently along the waist, accented with softly hammered disc charms that catch the light with every shift and step. Each charm reflects a warm, sunlit glow, evoking the ease of coastal afternoons and golden hour skin.Lightweight and effortlessly elegant, this piece is made for layering or wearing alone as a quiet statement. Whether styled over swimwear or paired with soft knits, it brings a touch of warmth, femininity, and understated luxury to every look.",

      details: [
        "Delicate gold waist chain",
        "Hammered gold disc charms",
        "Light-catching textured finish",
        "Adjustable fit for natural drape",
        "Lightweight, comfortable wear",
        "Hand-assembled in small batches",
      ],
    },
  },

  "anklets": {
    "sand-dollar-anklet": {
      price: 35,

      squareVariationId: "YQ2JPYBQ574MXCBHWEQ63MRK",

      status: "sold-out",

      collection: "southern-solstice",

      shortDescription:
        "A delicate gold anklet finished with a radiant sand dollar charm—sunlit, coastal, and effortlessly feminine.",

      description:
        "The Sand Dollar Anklet captures the quiet beauty of golden hour by the shore. A delicate gold chain wraps softly around the ankle, finished with a small sand dollar charm that catches the light with subtle warmth and movement. Its coastal-inspired detail brings a soft, beachside elegance while remaining refined enough for everyday wear. Lightweight and easy to style, this anklet is perfect worn alone as a delicate statement or layered with other ankle pieces for a more bohemian look. Whether paired with sandals, swimwear, or summer dresses, it adds a sunlit touch of charm, femininity, and effortless coastal beauty.",

      details: [
        "Delicate gold anklet chain",
        "Sand dollar charm detail",
        "Light-catching polished finish",
        "Adjustable fit for comfortable wear",
        "Lightweight and easy to layer",
        "Hand-assembled in small batches",
      ],
    },
  },

  "high-end-pearls": {
    "strung-aussie-baroque-pearl-necklace": {
      price: 300,

      squareVariationId: "L5W6AMGZOSOS7NF7N47EGW2D",

      status: "active",

      collection: "southern-solstice",

      shortDescription:
        "A hand-strung necklace of luminous Australian baroque pearls—organic, heirloom-inspired, and naturally one of a kind.",

      description:
        "The Strung Aussie Baroque Pearl Necklace celebrates the natural beauty and individuality of Australian pearls. Each luminous baroque pearl is carefully selected and hand-strung, creating an organic silhouette filled with subtle variations in shape, texture, and iridescent glow. The softly irregular pearls give the necklace a relaxed, heirloom-inspired character while still feeling polished and elevated. Timeless yet distinctly coastal, it is a statement piece designed to be treasured for years and worn everywhere from sunlit celebrations to effortless everyday moments.",

      details: [
        "Genuine Australian baroque pearls",
        "Individually hand-strung",
        "Naturally irregular pearl shapes",
        "Luminous iridescent finish",
        "Each necklace is uniquely one of a kind",
        "Handcrafted in small batches",
      ],
    },

    "pearl-bead-necklace": {
      price: 150,

      stripePriceId: "price_1T8WEzQfJ3BDSPk8PLkf76rl",

      squareVariationId: "UTFUZDA572W524XQXBAUTFP4",

      status: "sold-out",

      shortDescription:
        "A refined strand of luminous freshwater pearls accented with gold and subtle blue detailing—elevated, timeless, and quietly statement-making.",

      description:
        "The Pearl Bead Necklace is a refined expression of coastal luxury. A strand of luminous freshwater pearls is delicately accented with fine blue detailing and finished with polished gold elements, creating a piece that feels both heirloom-inspired and modern. Anchored by a centered pearl focal point, it balances softness with structure—designed to elevate linen, silk, or bare skin with effortless grace. This is pearl design at its most intentional: elevated, editorial, and unmistakably refined.",

      details: [
        "Freshwater pearl strand",
        "Gold accent beads",
        "Subtle blue bead detailing",
        "Centered pearl focal design",
        "Hand-assembled in small batches",
      ],
    },
  },

  "diamonds": {
    "diamond-cross-necklace": {
      price: 193,

      squareVariationId: "TR6WTXDPR44ADXYQZR5CLHV3",

      status: "sold-out",

      shortDescription:
        "A delicate 14k gold cross adorned with six brilliant lab-grown diamonds—a timeless symbol of faith and understated elegance.",

      description:
        "The Diamond Cross Necklace is a meaningful expression of faith and timeless beauty. Six brilliant round lab-grown diamonds come together in a delicate cross, each held in a fine prong setting and connected by slender 14k gold bars. Its light, airy silhouette allows the diamonds to catch the light beautifully, creating a subtle yet captivating sparkle. Finished with a smooth gold bail, this versatile pendant can be worn on its own or layered with your favorite necklaces. Understated and deeply personal, it is a piece to treasure every day.",

      details: [
        "14k gold",
        "Six round lab-grown diamonds",
        "0.071ct total diamond weight",
        "Five 1.3mm round diamonds",
        "One 1.8mm round center diamond",
        "SI diamond clarity",
        "GH color grade for center diamond",
        "Fine prong settings",
        "Gold weight: 0.218g",
        "Smooth pendant bail",
        "Pendant only; chain sold separately",
      ],
    },

    "double-diamond-earrings": {
      price: 298,

      squareVariationId: "QHLKXAPO4WTX33Q23FM35BG3",

      status: "active",

      shortDescription:
        "Delicate 14k gold drop earrings featuring brilliant lab-grown diamonds and luminous white pearls suspended from fine gold chains.",

      description:
        "The Double Diamond Earrings bring together the brilliance of lab-grown diamonds and the soft, romantic glow of pearls. Each earring features a sparkling round diamond set in polished 14k gold, with a delicate chain cascading down to a luminous white pearl. The graceful movement of the pearl drops creates an effortlessly elegant silhouette, blending modern brilliance with timeless coastal sophistication. Perfect for special occasions or adding a touch of understated luxury to everyday wear.",

      details: [
        "14k gold",
        "Round lab-grown diamonds",
        "Luminous white pearl drops",
        "Delicate diamond-cut gold chains",
        "Fine prong diamond settings",
        "Gold weight: 0.4336g",
        "Chain length: 9mm per earring",
      ],
    },

    "diamond-and-pearl-necklace": {
      price: 719,

      squareVariationId: "VM377V6AB2V343FVAVSY6CKQ",

      status: "active",

      shortDescription:
        "A delicate 14k gold necklace pairing a brilliant round lab-grown diamond with a luminous white pearl.",

      description:
        "The Diamond and Pearl Necklace is a timeless pairing of brilliance and softness. Featuring a 0.135-carat round lab-grown diamond nestled beside a luminous white pearl, this delicate necklace balances sparkling fire with a soft, romantic glow. Suspended on a fine 14k gold diamond-cut cross chain, the two stones create a minimalist silhouette with effortless coastal elegance. Designed for everyday wear or layering with your favorite gold pieces, this necklace is a modern heirloom that feels equally at home at a sunlit celebration or an intimate evening.",

      details: [
        "14k gold",
        "0.135ct round lab-grown diamond",
        "GH diamond color",
        "SI diamond clarity",
        "3.2mm round diamond",
        "3–3.5mm white pearl",
        "0.25 × 1.0mm diamond-cut cross chain",
        "Gold weight: 1.38g",
        "16-inch chain with 2-inch extender",
        "Three adjustable loops",
      ],
    },

    "diamond-bezel-pendant": {
      price: 505,

      squareVariationId: "2NOJNFEH2ADTQNQH2YEGTCHL",

      status: "active",

      shortDescription:
        "A refined 14k yellow gold pendant featuring a luminous 1ct emerald-cut lab-grown diamond, accented by delicate round diamonds.",

      description:
        "The Diamond Bezel Pendant is a timeless expression of understated luxury. Featuring a striking 1-carat emerald-cut lab-grown diamond, this piece is framed by a sculptural 14k yellow gold setting with delicate round diamond accents. The interplay of polished gold and brilliant diamond details creates an effortlessly elegant silhouette. Designed to complement your favorite gold chain, this pendant brings a touch of refined brilliance to everyday styling and special occasions alike.",

      details: [
        "14k yellow gold",
        "1ct emerald-cut lab-grown center diamond",
        "Round diamond accents totaling 0.035ctw",
        "EFG diamond color",
        "VS+ diamond clarity",
        "Sculptural bezel-style setting",
        "Pendant only; chain not included",
      ],
    },
  }
};

export function getFallbackCopy(category: CategoryKey) {
  const base = {
    shortDescription:
      "Handcrafted coastal-luxury jewelry designed for effortless elegance.",
    description:
      "A refined piece designed for coastal days and elevated nights—made with a focus on clean detail, luminous finishes, and a timeless feminine feel.",
    details: [
      "Handcrafted in small batches",
      "Designed to layer",
      "Coastal-luxury finish",
    ],
  };

  if (category === "high-end-pearls") {
    return {
      ...base,
      shortDescription:
        "Elevated pearl-forward design with an editorial finish.",
      details: [
        "Freshwater pearl focus",
        "Gold-filled detailing",
        "Editorial silhouette",
      ],
    };
  }

  return base;
}