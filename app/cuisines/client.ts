import axios from "axios";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const CUISINES_API = `${HTTP_SERVER}/api/cuisines`;

export type Cuisine = { name: string; recipeCount: number };

// Every cuisine, A to Z, with how many recipes it has (TheMealDB + Simmer chefs).
export const findCuisines = async () => {
  const response = await axios.get(CUISINES_API);
  return response.data as Cuisine[];
};

// Names that mean the same cuisine but don't look alike. Spelling-alike pairs
// (Italy/Italian, Mexico/Mexican, Japan/Japanese) are caught by `similar` below.
const SAME_CUISINE = [
  ["france", "french"],
  ["spain", "spanish"],
  ["poland", "polish"],
  ["netherlands", "dutch", "holland"],
  ["united states", "american", "america", "usa", "us"],
  ["britain", "british", "uk", "england", "english"],
  ["ireland", "irish"],
  ["scotland", "scottish"],
  ["wales", "welsh"],
  ["switzerland", "swiss"],
  ["denmark", "danish"],
  ["philippines", "filipino"],
];

// "italy" ~ "italian": one starts with the other, or they share most of their beginning.
const similar = (a: string, b: string) => {
  if (a === b) return true;
  if (a.length < 3 || b.length < 3) return false; // "us" only matches exactly
  if (b.split(" ").some((word) => word.startsWith(a)) || a.startsWith(b)) return true;
  let shared = 0;
  while (shared < a.length && a[shared] === b[shared]) shared++;
  return shared >= 4 && shared >= Math.min(a.length, b.length) - 2;
};

// Cuisines with recipes that match what someone searched, e.g. "Italy" -> Italian, "French" -> France.
export const matchCuisines = (cuisines: Cuisine[], criteria: string) => {
  const term = criteria.trim().toLowerCase();
  const terms = SAME_CUISINE.find((group) => group.includes(term)) ?? [term];
  return cuisines.filter(
    (c) => c.recipeCount > 0 && terms.some((t) => similar(t, c.name.toLowerCase()))
  );
};
