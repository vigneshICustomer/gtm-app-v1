import { atom } from "recoil";

const selectedRecipeAtom = atom({
  key: "selectedRecipe",
  default: null,
});

export { selectedRecipeAtom };
