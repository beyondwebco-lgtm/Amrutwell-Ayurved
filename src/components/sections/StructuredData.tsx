import { clinicConfig } from "@/config/clinic";
import { productsCatalog } from "@/data/products";

export function StructuredData({
  includeProducts = false,
}: {
  includeProducts?: boolean;
}) {
  const clinicSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: clinicConfig.brandName,
    description: clinicConfig.primaryTagline,
    url: clinicConfig.siteUrl,
    foundingDate: String(clinicConfig.establishedYear),
    telephone: clinicConfig.contact.phoneDisplay,
    email: clinicConfig.contact.email,
    medicalSpecialty: [
      "Ayurveda",
      "Panchakarma",
      "Ayurvedic Skin Care",
      "Cosmetic Skin Care",
      "Hair and Scalp Care",
    ],
    ...(clinicConfig.contact.isContactVerified
      ? {
          address: {
            "@type": "PostalAddress",
            streetAddress: clinicConfig.contact.addressLines.join(", "),
          },
        }
      : {}),
  };

  const productsSchema = includeProducts
    ? {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Amrutwell Ayurved Personal Care Products",
        itemListElement: productsCatalog.map((product, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Product",
            name: product.name,
            category: product.category,
            description: product.shortDescription,
            image: new URL(product.imageSrc, clinicConfig.siteUrl).toString(),
            brand: {
              "@type": "Brand",
              name: clinicConfig.brandName,
            },
          },
        })),
      }
    : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicSchema) }}
      />
      {productsSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productsSchema) }}
        />
      )}
    </>
  );
}
