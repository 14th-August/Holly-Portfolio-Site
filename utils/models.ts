/* NEEDS REFACTOR: unchanged in design since the Iris site, where photos were
   grouped by model. Holly's are grouped by type of work, so "model" here now
   means a collection such as "bridal". Rename or replace when the service
   pages are built. Only the photos have been swapped. */

/* labels every ImageItem to have 4 properties, could add more later */
/* basically makes it so if any ImageItem doesnt have all 4 compiler issues */

export interface ImageItem {
  id: string;
  src: string;
  alt: string;
  modelId: string;
}

// This tells TS: "This object has string keys, and the values are arrays of ImageItems"
export type GalleryData = {
  [key: string]: ImageItem[];
};

/* Display names for collections whose ID isn't already one word */
export const modelNames: Record<string, string> = {
  "behind-the-scenes": "Behind the Scenes",
};

/* Photos are numbered from 01 in public/photos/holly/<collection>/ */
function collection(id: string, count: number): ImageItem[] {
  return Array.from({ length: count }, (_, i) => {
    const number = String(i + 1).padStart(2, "0");
    return {
      id: `${id}-${number}`,
      src: `/photos/holly/${id}/${id}-${number}.jpg`,
      alt: `${getModelName(id)} photo ${i + 1}, Holly MUA`,
      modelId: id,
    };
  });
}

/* Each top-level key is a page at /gallery/<key>, and each collection in it
   opens at /collections/<collection>. */
export const galleryData: GalleryData = {
  portfolio: [
    ...collection("bridal", 21),
    ...collection("bridesmaids", 3),
    ...collection("editorial", 7),
    ...collection("portrait", 10),
    ...collection("hair", 3),
  ],
  shows: [
    ...collection("fashion", 9),
    ...collection("behind-the-scenes", 4),
  ],
};

/* Looks up one category (e.g. "portfolio" or "shows") and returns its
   array of images. Lowercases the input so /gallery/Portfolio still
   matches the "portfolio" key. Returns null if the category doesn't exist. */
export function getGalleryByCategory(category: string) {
  const normalizedCategory = category.toLowerCase();
  return galleryData[normalizedCategory] || null;
}

/* Returns every image belonging to a single model, across ALL categories.
   Flattens the whole galleryData into one array, then filters by modelId.
   Used by the collections/[modelId] route. Returns null if none found. */

export function getPhotosByModel(modelId: string) {
  // edge case of no modelI
  if (!modelId) return null;
  // Combine all categories into one massive array of images
  const allImages = Object.values(galleryData).flat();
  // Filter down to only the images that match the requested modelId
  const modelImages = allImages.filter(img => img.modelId === modelId);
  return modelImages.length > 0 ? modelImages : null;
}

/* Builds the category landing page: one cover image per model.
   Walks the category's images in order and keeps the FIRST image of
   each modelId (tracked via a Set), skipping the rest. Returns null
   if the category doesn't exist. */

export function getCoversByCategory(category: string) {
  const images = getGalleryByCategory(category);
  if (!images) return null;

  const seen = new Set<string>();
  const covers: ImageItem[] = [];

  for (const img of images) {
    if (!seen.has(img.modelId)) {
      seen.add(img.modelId);
      covers.push(img); // first image per model becomes the cover
    }
  }
  return covers;
}

/* Used to get the full name of a model by its ID 
?? is equivalent to || or exclusive or but provides a default value */
export function getModelName(modelId: string) {
  return modelNames[modelId] ?? modelId;
}