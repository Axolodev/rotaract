import type { CollectionFile } from "@sveltia/cms";

// One-off files editable in the CMS (e.g. homepage, navbar, footer). Each
// definition lives in `src/content/singletons/<name>.ts`, next to its YAML.
const singletons: CollectionFile[] = [];

export default singletons;
