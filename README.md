# Amrutwell Ayurved — Website

A production-ready, static Next.js App Router website for **Amrutwell Ayurved** (serving patients since 2010), specialising in authentic Panchakarma guidance, Ayurvedic skin care, cosmetic care, hair & scalp care, and Ayurvedic personal care products.

---

## Technology Stack

- **Framework:** Next.js 16 (App Router, Static Generation / Cache Components)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4
- **Fonts:** `Cormorant Garamond` & `Manrope` via `next/font/google`
- **Animations:** Motion for React (`motion`) & GSAP (`gsap` + `ScrollTrigger`), respecting `prefers-reduced-motion`
- **Icons:** Lucide React (`lucide-react`)
- **Images:** Local WebP assets via `next/image` with AVIF/WebP optimization

---

## Routes Included

- `/` — Homepage (Hero, Trust Highlights, About Split, Our Specialisations, 4-Step Animated Approach Timeline, Products Showcase Carousel, Why Choose Us, Conditional Testimonials, FAQs, Final CTA)
- `/about` — Practice History (Since 2010), Philosophy, Mission & Vision, Configurable Practitioner Profile
- `/panchakarma` — Authentic Panchakarma Overview, 5 Classical Procedures (`Vamana`, `Virechana`, `Basti`, `Nasya`, `Raktamokshana`), Preparation & Aftercare, FAQs
- `/treatments` — Specialisations Hub
- `/treatments/skin-care` — Expandable Accordion Guide (`Eczema`, `Psoriasis`, `Vitiligo`, `Fungal Infections`, `Urticaria`)
- `/treatments/cosmetic-care` — Cosmetic Skin Care (`Acne`, `Acne Scars`, `Hyperpigmentation`, `Melasma`)
- `/treatments/hair-scalp-care` — Cosmetic Hair vs. Clinical Scalp Care (`Hair Thinning`, `Frizzy Hair`, `Dry Scalp`, `Dandruff`, `Scalp Psoriasis`, `Folliculitis`, `Head Lice Concerns`)
- `/products` — Enquiry-Only Product Catalogue with Animated Category Filters & Detail Modal
- `/contact` — Clinic Address, Working Hours, Click-to-Call, Google Maps Integration, WhatsApp Appointment Form
- `/book-consultation` — Dedicated Consultation Enquiry Page
- `/privacy-policy`, `/terms-and-conditions`, `/medical-disclaimer` — Legal Pages (marked for clinic review prior to launch)
- Custom Branded 404 Page (`not-found.tsx`)
- Technical SEO: `sitemap.xml` (`src/app/sitemap.ts`), `robots.txt` (`src/app/robots.ts`), dynamic `opengraph-image.tsx`, and JSON-LD structured data

---

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the development server:
   ```bash
   npm run dev
   ```
3. Run type checking, linting, and production build:
   ```bash
   npx tsc --noEmit
   npm run lint
   npm run build
   ```

---

## Updating Clinic Information & Content

All primary clinic details live in centralized configuration and data files:

1. **Clinic Contact, Address, Map & Practitioner Profile:**
   Edit [`src/config/clinic.ts`](src/config/clinic.ts):
   - Update `contact.phoneDisplay`, `contact.phoneHref`, `contact.whatsappNumber`, `contact.email`, `contact.addressLines`, `contact.workingHours`, `contact.googleMapsEmbedUrl`, and `contact.googleMapsDirectionsUrl`, then set `contact.isContactVerified: true`.
   - Update `practitioner` with the verified physician name, B.A.M.S./postgraduate qualifications, registration number, bio, and portrait path, then set `isPublished: true`.
   - Add genuine, consented testimonials to `testimonials` (the Testimonials section remains hidden while empty).

2. **Products Catalogue:**
   Edit [`src/data/products.ts`](src/data/products.ts):
   - Replace temporary showcase images in `public/images/products/` with actual product photography and set `isTemporaryImage: false`.
   - Populate optional `ingredients`, `directions`, and `price` fields once confirmed by the clinic.

3. **Canonical Site URL:**
   Set `NEXT_PUBLIC_SITE_URL` in your deployment environment (for example `https://amrutwellayurved.com`).

---

## Deployment on Vercel

1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the project in Vercel (framework preset: **Next.js**).
3. Add environment variable `NEXT_PUBLIC_SITE_URL` with your production domain.
4. Deploy. All routes are statically prerendered and compatible with Vercel Image Optimization and custom security headers in `next.config.ts`.

---

Designed & Developed by Beyond Webco.
