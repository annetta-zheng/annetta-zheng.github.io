import { getCollection } from "astro:content";

// Drafts show in `npm run dev` (and in a preview build with PUBLIC_SHOW_DRAFTS=true), never in `npm run build`.
export const showDrafts = import.meta.env.DEV || import.meta.env.PUBLIC_SHOW_DRAFTS === "true";
export const visible = (e: { data: { draft: boolean } }) => showDrafts || !e.data.draft;

export async function blogs() {
  return (await getCollection("blogs", visible)).sort((a, b) => +b.data.date - +a.data.date);
}

export async function fragments() {
  return (await getCollection("fragments", visible)).sort((a, b) => +b.data.sort - +a.data.sort);
}

export const dot = (d: Date) => `${d.getUTCFullYear()}.${String(d.getUTCMonth() + 1).padStart(2, "0")}`;

export const month = (d: Date) =>
  d.toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });

// The fragments page as a Mondrian composition on a 16-column grid of square units, mostly white.
// Each block of the pattern is 12 rows tall and holds 10 fragments; it repeats for more.
// slots: [column, row, size] for fragment squares. fillers: [column, row, width, height, colour].
export const MONDRIAN = {
  cols: 16,
  rows: 12,
  slots: [
    [1, 1, 4], [7, 1, 3], [10, 1, 3],
    [1, 5, 3], [4, 5, 3], [9, 5, 3], [12, 5, 3],
    [3, 9, 3], [6, 9, 3], [13, 9, 3],
  ] as [number, number, number][],
  fillers: [
    [5, 1, 2, 4, "white"], [13, 1, 4, 2, "white"], [13, 3, 2, 2, "white"], [15, 3, 2, 2, "red"],
    [7, 4, 3, 1, "white"], [10, 4, 3, 1, "blue"],
    [1, 8, 3, 1, "white"], [4, 8, 3, 1, "white"], [7, 5, 2, 4, "white"], [9, 8, 3, 1, "white"],
    [12, 8, 3, 1, "white"], [15, 5, 2, 4, "white"],
    [1, 9, 2, 2, "yellow"], [1, 11, 2, 2, "white"], [3, 12, 3, 1, "white"], [6, 12, 3, 1, "white"],
    [9, 9, 4, 4, "white"], [16, 9, 1, 4, "red"], [13, 12, 3, 1, "white"],
  ] as [number, number, number, number, string][],
};

export const EMAIL = "annettazheng2024@gmail.com";
export const SUBSTACK = "https://annettazheng.substack.com";
