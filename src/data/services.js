// Prices in dollars, durations in minutes. Source: Kuttingtrim's Square menu.
export const services = [
  {
    id: "haircuts",
    category: "Haircuts",
    items: [
      {
        id: "signature-cut",
        name: "Signature Cut",
        description: "Taper, buzz cut or fade with an optional trim on top.",
        price: 50,
        duration: 40,
      },
      {
        id: "junior-cut",
        name: "Junior Cut",
        description: "For children ages 15 and under.",
        price: 45,
        duration: 40,
      },
      {
        id: "long-length-cut",
        name: "Long-Length Cut",
        description: "For shoulder-length or longer hair.",
        price: 130,
        duration: 80,
      },
      {
        id: "cut-eyebrows",
        name: "Signature Cut & Eyebrow Cleanup",
        description: "A signature haircut with an eyebrow trim.",
        price: 55,
        duration: 40,
      },
    ],
  },
  {
    id: "beard-shaving",
    category: "Beard & Shaving",
    items: [
      {
        id: "beard-trim",
        name: "Beard Trim",
        description: "A beard trim without a haircut.",
        price: 40,
        duration: 20,
      },
      {
        id: "hot-towel-shave",
        name: "Hot Towel Shave",
        description: "Includes a hot towel, lather and steam.",
        price: 50,
        duration: 35,
      },
      {
        id: "head-beard-shave",
        name: "Head & Beard Hot Towel Shave",
        description: "A hot towel shave for both your head and beard.",
        price: 100,
        duration: 90,
      },
    ],
  },
  {
    id: "combos",
    category: "Signature Combos",
    items: [
      {
        id: "signature-combo",
        name: "Signature Cut Combo",
        description: "Signature fade with a beard trim.",
        price: 60,
        duration: 45,
      },
      {
        id: "combo-eyebrows",
        name: "Signature Combo & Eyebrow Cleanup",
        description: "Haircut, beard trim and eyebrow cleanup.",
        price: 65,
        duration: 45,
      },
      {
        id: "executive-cut",
        name: "Executive Cut",
        description: "Signature cut with a hair wash.",
        price: 70,
        duration: 55,
      },
      {
        id: "executive-combo",
        name: "Executive Cut Combo",
        description: "Signature cut, beard trim and hair wash.",
        price: 80,
        duration: 55,
      },
      {
        id: "cut-shave",
        name: "Signature Cut & Hot Towel Shave",
        description: "A haircut paired with a hot towel shave.",
        price: 90,
        duration: 65,
      },
      {
        id: "cut-exfoliation",
        name: "Signature Cut & Exfoliation",
        description: "A signature haircut with an exfoliating treatment.",
        price: 90,
        duration: 90,
      },
      {
        id: "cut-exfoliation-eyebrows",
        name: "Signature Cut, Exfoliation & Eyebrow Cleanup",
        description: "Haircut, exfoliating face mask and eyebrow trim.",
        price: 95,
        duration: 65,
      },
      {
        id: "combo-exfoliation-wash",
        name: "Signature Combo, Exfoliation & Hair Wash",
        description: "Signature cut, beard trim, exfoliating face mask and hair wash.",
        price: 100,
        duration: 90,
      },
      {
        id: "presidential-combo",
        name: "Presidential Combo",
        description:
          "Haircut and wash, beard and brow trims, hot towel shave, exfoliation and mask.",
        price: 160,
        duration: 90,
      },
    ],
  },
  {
    id: "additional",
    category: "Additional Services",
    items: [
      {
        id: "hair-wash",
        name: "Hair Wash",
        description: "Shampoo and conditioner.",
        price: 20,
        duration: 10,
      },
      {
        id: "facial",
        name: "Exfoliating Facial Treatment",
        description: "Facial exfoliation to help clear clogged pores.",
        price: 40,
        duration: 20,
      },
    ],
  },
];
