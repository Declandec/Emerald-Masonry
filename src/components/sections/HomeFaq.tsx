import Link from "next/link";
import ServiceFaqAccordion from "@/components/sections/ServiceFaqAccordion";
import { faqPageNode, jsonLd } from "@/lib/schema";

// Homepage FAQ — answer-first, self-contained answers that search engines and
// AI assistants can quote. Rendered visibly AND emitted as FAQPage JSON-LD.
const homeFaqs = [
  {
    question: "Who does tuckpointing and masonry repair near me in the Chicago suburbs?",
    answer:
      "Emerald Masonry LLC is a family-owned masonry contractor based in Palos Heights that tuckpoints, repairs brick and rebuilds chimneys for homes and commercial buildings across Chicago and the Cook, DuPage and Will County suburbs. Call (708) 288-1696 for a free on-site assessment.",
  },
  {
    question: "Do I need tuckpointing or brick replacement?",
    answer:
      "If the bricks are sound and only the mortar joints are cracked, recessed or crumbling, you need tuckpointing. If bricks are cracked, flaking (spalling) or loose, those units need repair or replacement, usually with tuckpointing around them. We check both on a free site visit and scope only what is actually failing.",
  },
  {
    question: "What are the signs my chimney needs repair?",
    answer:
      "Crumbling mortar or spalled brick near the top, a cracked crown, a missing or rusted cap, white staining, leaning, or water stains on the ceiling or wall beside the chimney. A cracked crown or failed flashing lets water into the chimney and the house, so those are worth fixing before winter.",
  },
  {
    question: "How much does tuckpointing or masonry repair cost?",
    answer:
      "It depends on the square footage of wall or the number of brick units involved, joint depth and condition, height and access, mortar and brick matching, and whether a lintel, flashing or foundation issue is behind the damage. Emerald Masonry gives a written, itemized estimate after a free on-site look.",
  },
  {
    question: "Do you work on homes as well as commercial buildings?",
    answer:
      "Yes. We repair bungalows, raised ranches, Georgians, two-flats and newer brick-veneer homes, and we also handle commercial, church, school, HOA and condo buildings. Licensed, bonded and insured, with certificates of insurance on request.",
  },
  {
    question: "When is the best time of year for masonry work in Chicagoland?",
    answer:
      "Mortar work is best done when temperatures stay above about 40°F, so spring through late fall is ideal. Urgent repairs — a loose chimney top, falling brick or an active leak — can often be made safe in winter and finished when the weather allows.",
  },
  {
    question: "Is Emerald Masonry licensed and insured?",
    answer:
      "Yes. Emerald Masonry LLC is licensed, bonded and insured. Established in 2024 and led by career masons with decades of hands-on Chicagoland experience, we provide certificates of insurance, W-9s and lien waivers on request.",
  },
];

export default function HomeFaq() {
  return (
    <section id="faq" className="bg-white py-20 px-6 md:px-12 lg:px-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(faqPageNode(homeFaqs)) }}
      />
      <div className="max-w-4xl mx-auto">
        <p className="text-[11px] tracking-[0.4em] uppercase text-[var(--color-emerald)] font-semibold mb-3 text-center">
          Straight Answers
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-charcoal)] mb-4 text-center">
          Masonry Questions We Hear Every Week
        </h2>
        <div className="mt-4 mb-10 mx-auto w-16 h-1 bg-[var(--color-emerald)]" />
        <ServiceFaqAccordion faqs={homeFaqs} />
        <p className="mt-10 text-center text-sm text-gray-600">
          More answers on our <Link href="/faq" className="text-[var(--color-emerald)] font-semibold hover:underline">FAQ page</Link>, or call{" "}
          <a href="tel:7082881696" className="text-[var(--color-emerald)] font-semibold hover:underline">(708) 288-1696</a>.
        </p>
      </div>
    </section>
  );
}
