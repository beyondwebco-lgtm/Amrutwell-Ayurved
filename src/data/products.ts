export type ProductCategoryName =
  | "Ayurvedic Face Packs"
  | "Hair Wash"
  | "Hair Colour"
  | "Hair Serums"
  | "Facial Kits"
  | "Hair Wax Powder";

export type ProductFilterGroup =
  | "All Products"
  | "Face Care"
  | "Hair Care"
  | "Facial Kits";

export interface ProductItem {
  id: string;
  name: string;
  category: ProductCategoryName;
  filterGroup: Exclude<ProductFilterGroup, "All Products">;
  shortDescription: string;
  imageSrc: string;
  imageAlt: string;
  isTemporaryImage: boolean;
  /**
   * Leave undefined until verified ingredients, directions, and price are
   * supplied by Amrutwell Ayurved. The UI will never invent missing details.
   */
  ingredients?: string[];
  directions?: string;
  price?: string;
  packSize?: string;
}

export const productFilterGroups: ProductFilterGroup[] = [
  "All Products",
  "Face Care",
  "Hair Care",
  "Facial Kits",
];

export interface ProductCategoryShowcase {
  title: ProductCategoryName;
  filterGroup: Exclude<ProductFilterGroup, "All Products">;
  tagline: string;
  imageSrc: string;
  imageAlt: string;
}

export const productCategoriesShowcase: ProductCategoryShowcase[] = [
  {
    title: "Ayurvedic Face Packs",
    filterGroup: "Face Care",
    tagline: "Traditional botanical powders crafted for gentle cleansing and natural skin freshness.",
    imageSrc: "/images/products/face-packs.webp",
    imageAlt: "Temporary showcase photography for Ayurvedic Face Packs",
  },
  {
    title: "Hair Wash",
    filterGroup: "Hair Care",
    tagline: "Mild herbal hair cleansers designed to respect scalp comfort and natural softness.",
    imageSrc: "/images/products/hair-wash.webp",
    imageAlt: "Temporary showcase photography for Ayurvedic Hair Wash",
  },
  {
    title: "Hair Colour",
    filterGroup: "Hair Care",
    tagline: "Botanical hair colouring blends rooted in traditional plant-based preparation.",
    imageSrc: "/images/products/hair-colour.webp",
    imageAlt: "Temporary showcase photography for Ayurvedic Hair Colour",
  },
  {
    title: "Hair Serums",
    filterGroup: "Hair Care",
    tagline: "Lightweight finishing care to help tame frizz and support manageable hair.",
    imageSrc: "/images/products/hair-serum.webp",
    imageAlt: "Temporary showcase photography for Ayurvedic Hair Serums",
  },
  {
    title: "Facial Kits",
    filterGroup: "Facial Kits",
    tagline: "Curated multi-step home facial rituals inspired by Ayurvedic skincare principles.",
    imageSrc: "/images/products/facial-kit.webp",
    imageAlt: "Temporary showcase photography for Ayurvedic Facial Kits",
  },
  {
    title: "Hair Wax Powder",
    filterGroup: "Hair Care",
    tagline: "Matte-finish personal care styling powder offering light texture without heavy residue.",
    imageSrc: "/images/products/hair-wax-powder.webp",
    imageAlt: "Temporary showcase photography for Hair Wax Powder",
  },
];

export const productsCatalog: ProductItem[] = [
  {
    id: "ayurvedic-face-pack",
    name: "Ayurvedic Herbal Face Pack",
    category: "Ayurvedic Face Packs",
    filterGroup: "Face Care",
    shortDescription:
      "A traditional Ayurvedic face pack formulated for gentle routine cleansing and a refreshed skin feel. Contact our clinic for skin-type suitability before use.",
    imageSrc: "/images/products/face-packs.webp",
    imageAlt: "Temporary product showcase image of an Ayurvedic herbal face pack jar with dried petals",
    isTemporaryImage: true,
  },
  {
    id: "ayurvedic-hair-wash",
    name: "Herbal Conditioning Hair Wash",
    category: "Hair Wash",
    filterGroup: "Hair Care",
    shortDescription:
      "A gentle botanical hair wash suited for regular scalp hygiene without overly harsh stripping. Suitable options can be confirmed during your enquiry.",
    imageSrc: "/images/products/hair-wash.webp",
    imageAlt: "Temporary product showcase image of an amber apothecary hair wash bottle",
    isTemporaryImage: true,
  },
  {
    id: "ayurvedic-hair-colour",
    name: "Natural Botanical Hair Colour",
    category: "Hair Colour",
    filterGroup: "Hair Care",
    shortDescription:
      "A plant-inspired hair colouring formulation offered through Amrutwell Ayurved. Always perform a patch test and check shade availability with the clinic.",
    imageSrc: "/images/products/hair-colour.webp",
    imageAlt: "Temporary product showcase image of herbal powder in a natural wooden bowl",
    isTemporaryImage: true,
  },
  {
    id: "ayurvedic-hair-serum",
    name: "Botanical Hair Serum",
    category: "Hair Serums",
    filterGroup: "Hair Care",
    shortDescription:
      "A light finishing hair serum designed to help smooth dry ends and reduce everyday frizz while keeping hair comfortable and non-greasy.",
    imageSrc: "/images/products/hair-serum.webp",
    imageAlt: "Temporary product showcase image of a botanical hair serum dropper bottle",
    isTemporaryImage: true,
  },
  {
    id: "ayurvedic-facial-kit",
    name: "Ayurvedic Facial Care Kit",
    category: "Facial Kits",
    filterGroup: "Facial Kits",
    shortDescription:
      "A coordinated multi-step facial care set curated for calm home skincare rituals. Ask our team which variant suits normal, oily, or sensitive skin.",
    imageSrc: "/images/products/facial-kit.webp",
    imageAlt: "Temporary product showcase image of a curated Ayurvedic facial kit",
    isTemporaryImage: true,
  },
  {
    id: "ayurvedic-hair-wax-powder",
    name: "Herbal Hair Wax Powder",
    category: "Hair Wax Powder",
    filterGroup: "Hair Care",
    shortDescription:
      "A lightweight matte hair styling powder for effortless volume and natural hold without sticky buildup. Reach out for full product details.",
    imageSrc: "/images/products/hair-wax-powder.webp",
    imageAlt: "Temporary product showcase image of a minimalist hair wax powder jar",
    isTemporaryImage: true,
  },
];
