import aftershave from "../assets/products/aftershave.webp";
import beardCare from "../assets/products/beard-care.webp";
import faceCare from "../assets/products/face-care.webp";
import gels from "../assets/products/gels.webp";
import saltSpray from "../assets/products/salt-spray.webp";
import styling from "../assets/products/styling.webp";
import powder from "../assets/products/powder.webp";

export const products = [
  {
    title: "Aftershave Cologne",
    price: 12,
    src: aftershave,
    alt: "Seven L3VEL3 aftershave sprays in different colors.",
    description:
      "Aftershave spray in Frost, Midnight, Rose, Fresh, Aqua, Royale or Vibrant.",
  },
  {
    title: "Beard Care Products",
    price: 12,
    maxPrice: 16,
    src: beardCare,
    alt: "L3VEL3 beard balm tin, conditioning foam pump and beard oil dropper.",
    description:
      "Choose Beard Balm for flyaways or Leave-In Beard Conditioning Foam for softness. Beard Oil ($16) adds shine.",
  },
  {
    title: "Face Masks & Scrubs",
    price: 12,
    src: faceCare,
    alt: "Pink and Black Mask tubes beside Apricot Scrub and Mud Scrub Mask jars.",
    description:
      "Peel-off masks in Peach Rose (Pink Mask) and Charcoal (Black Mask), plus Apricot Scrub and Mud Scrub Mask.",
  },
  {
    title: "Styling Gels",
    price: 12,
    src: gels,
    alt: "Four L3VEL3 gel jars with black, blue, lime and violet lids.",
    description:
      "Hair Gel and Slime Gel give strong hold. Try Cream Gel for a smooth finish or Tinted Gel to blend grays.",
  },
  {
    title: "Texturizing Salt Spray",
    price: 12,
    src: saltSpray,
    alt: "Black L3VEL3 Salt Spray bottle with a trigger nozzle and turquoise lettering.",
    description:
      "A light-hold spray that adds volume and separates strands for a natural, tousled look.",
  },
  {
    title: "Styling Creams, Wax & Pomade",
    price: 12,
    src: styling,
    alt: "Six L3VEL3 styling tins in three stacks, each with a different colored lid.",
    description:
      "Shape with Matte Putty, Forming Cream, Spider Wax or Paste. Add shine with Pomade or Brilliant Cream.",
  },
  {
    title: "Styling Powder",
    price: 12,
    src: powder,
    alt: "Black L3VEL3 Styling Powder box with white lettering.",
    description:
      "Level 3 hold adds lift at the roots and gives hair a fuller, matte finish.",
  },
];

// Square lists broad product choices rather than every item shown above.
export const productBookingOptions = [
  {
    name: "Skin products",
    price: 12,
    bookingUrl:
      "https://book.squareup.com/appointments/419be42d-9db3-4fce-bfd1-a9fa8be9bf1b/location/6C89VANK938CS/services/YZ47J7ILAZ3C56LH3H2A4ZX6",
  },
  {
    name: "Hair products",
    price: 12,
    bookingUrl:
      "https://book.squareup.com/appointments/419be42d-9db3-4fce-bfd1-a9fa8be9bf1b/location/6C89VANK938CS/services/M2XTQRV7G6LKYTGBTTR34I22",
  },
  {
    name: "Beard oil",
    price: 16,
    bookingUrl:
      "https://book.squareup.com/appointments/419be42d-9db3-4fce-bfd1-a9fa8be9bf1b/location/6C89VANK938CS/services/FLZNXNEIZIIDMBEW6BV6MYM7",
  },
];
