export type Ingredient = {
  id: string;
  name: string;
  description: string;
  // simple SVG path or emoji-free icon key
  icon: "cumin" | "lemon" | "ginger" | "pepper" | "tamarind";
};

export const ingredients: Ingredient[] = [
  { id: "cumin", name: "CUMIN", description: "Earthy roasted zeera at the core.", icon: "cumin" },
  { id: "lemon", name: "LEMON", description: "Fresh citrus zing in every sip.", icon: "lemon" },
  { id: "ginger", name: "GINGER", description: "A warm, spicy kick.", icon: "ginger" },
  { id: "pepper", name: "BLACK PEPPER", description: "Bold, aromatic finish.", icon: "pepper" },
  { id: "tamarind", name: "TAMARIND", description: "Sweet-tangy desi soul.", icon: "tamarind" },
];
