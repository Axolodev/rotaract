import type { Collection } from "@sveltia/cms";

// Folder collections editable in the CMS (e.g. projects). Each definition lives
// in `src/content/<name>/definition.ts` and is listed here.
const collections: Collection[] = [];

export default collections;
export const identifiers = collections.map((collection) => collection.name);
