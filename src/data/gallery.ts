export interface ClinicGalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  imageSrc: string;
  imageAlt: string;
  spanClass: string;
  aspectClass: string;
}

export const clinicGalleryData: ClinicGalleryItem[] = [
  {
    id: "shirodhara-swedana-suite",
    title: "Shirodhara & Swedana Suite",
    category: "Panchakarma Room",
    caption:
      "Dedicated Panchakarma suite equipped with a traditional wooden droni table, suspended Shirodhara vessel, and herbal steam chamber.",
    imageSrc: "/images/gallery/shirodhara-swedana-suite.webp",
    imageAlt:
      "Amrutwell Ayurved Panchakarma suite with wooden droni, suspended brass Shirodhara pot, and steam chamber",
    spanClass: "md:col-span-7",
    aspectClass: "aspect-[16/9]",
  },
  {
    id: "clinic-therapy-room",
    title: "Ayurvedic Therapy Room",
    category: "Treatment Suite",
    caption:
      "Private, calm therapy room with natural wood finishes, preparation counter, and botanical accents for individual procedures.",
    imageSrc: "/images/gallery/clinic-therapy-room.webp",
    imageAlt:
      "Amrutwell Ayurved private treatment room with cushioned wooden therapy table and herbal preparation bowl",
    spanClass: "md:col-span-5",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "panchakarma-droni-room",
    title: "Wooden Droni Suite",
    category: "Classical Setup",
    caption:
      "Traditional seasoned-wood droni table set in a serene botanical environment for authentic Ayurvedic body procedures.",
    imageSrc: "/images/gallery/panchakarma-droni-room.webp",
    imageAlt:
      "Amrutwell Ayurved traditional wooden droni therapy table in a tranquil green-accented room",
    spanClass: "md:col-span-5",
    aspectClass: "aspect-[16/10]",
  },
  {
    id: "clinic-dhanvantari-emblem",
    title: "Clinic Sanctuary & Dhanvantari",
    category: "Practice Heritage",
    caption:
      "Our clinic sanctuary honouring Lord Dhanvantari alongside the Amrutwell Ayurved emblem and traditional apothecary vessels.",
    imageSrc: "/images/gallery/clinic-dhanvantari-emblem.webp",
    imageAlt:
      "Amrutwell Ayurved clinic shelf with Lord Dhanvantari, blue apothecary bottles, and the Amrutwell emblem",
    spanClass: "md:col-span-7",
    aspectClass: "aspect-[21/9]",
  },
];
