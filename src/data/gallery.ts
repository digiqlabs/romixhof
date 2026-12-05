export const galleryFilters = ["All", "Signature Dishes", "Biryani", "Tandoori", "Desserts", "Interiors", "Celebrations"] as const;

export const galleryItems = [
  { assetId: "chicken-biryani", title: "Zafaran Chicken Biryani", categories: ["Signature Dishes", "Biryani"] },
  { assetId: "boneless-mutton-biryani", title: "Zafaran Boneless Mutton Biryani", categories: ["Signature Dishes", "Biryani"] },
  { assetId: "mutton-marag", title: "Marag with Baby Khamiri Roti", categories: ["Signature Dishes"] },
  { assetId: "apricot-delight", title: "Romix Special Apricot Delight", categories: ["Signature Dishes", "Desserts"] },
  { assetId: "tandoori-platter", title: "Tandoori Specialities", categories: ["Tandoori"] },
  { assetId: "gallery-01", title: "A Romix gallery illustration", categories: ["Biryani"] },
  { assetId: "gallery-02", title: "A Romix gallery illustration", categories: ["Tandoori"] },
  { assetId: "gallery-03", title: "A Romix gallery illustration", categories: ["Desserts"] },
  { assetId: "restaurant-interior-01", title: "Illustrative dining room", categories: ["Interiors"] },
  { assetId: "restaurant-entrance", title: "Illustrative restaurant entrance", categories: ["Interiors"] },
  { assetId: "restaurant-celebrations", title: "Illustrative celebration setting", categories: ["Celebrations"] },
  { assetId: "gallery-04", title: "A Romix gallery illustration", categories: ["Celebrations"] },
] as const;
