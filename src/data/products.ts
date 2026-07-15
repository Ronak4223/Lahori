import B1 from "@/assets/B1.png";
import B2 from "@/assets/B2.png";
import B3 from "@/assets/B3.png";
import B4 from "@/assets/B4.png";

export type Product = {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  themeColor: string;
  backgroundColor: string;
  accentColor: string;
  slug: string;
  available: boolean;
};

export const products: Product[] = [
  {
    id: "zeera",
    name: "ZEERA",
    subtitle: "The Original Punch",
    description: "Classic zeera taste with a desi twist.",
    image: B1,
    themeColor: "#3F7A1E",
    backgroundColor: "#EEF3E4",
    accentColor: "#8FCF21",
    slug: "zeera",
    available: true,
  },
  {
    id: "nimboo",
    name: "NIMBOO",
    subtitle: "Zesty & Refreshing",
    description: "Real lemon flavour for an instant freshness.",
    image: B2,
    themeColor: "#B8A200",
    backgroundColor: "#FBF6DC",
    accentColor: "#E9D64A",
    slug: "nimboo",
    available: true,
  },
  {
    id: "kacha-aam",
    name: "KACHA AAM",
    subtitle: "Raw & Tangy",
    description: "Green mango kick, straight from the orchard.",
    image: B3,
    themeColor: "#4A7A1E",
    backgroundColor: "#EAF3DC",
    accentColor: "#9CCB3A",
    slug: "kacha-aam",
    available: true,
  },
  {
    id: "imli-banta",
    name: "IMLI BANTA",
    subtitle: "Chatpata & Bold",
    description: "Imli ka khatta meetha maza, asli banta style.",
    image: B4,
    themeColor: "#8E2C82",
    backgroundColor: "#F6E7F3",
    accentColor: "#D0489C",
    slug: "imli-banta",
    available: true,
  },
];
