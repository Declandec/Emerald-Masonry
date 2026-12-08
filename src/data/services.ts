export type ServiceDiagnostic = {
  title: string;
  description: string;
};

export type ServiceGalleryItem = {
  image: string;
  caption: string;
};

export type ServiceFaq = {
  question: string;
  answer: string;
};

export type ServiceComparison = {
  heading: string;
  body: string;
};

export type Service = {
  slug: string;
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  scope: string[];
  heroImage: string;
  diagnostics: ServiceDiagnostic[];
  gallery: ServiceGalleryItem[];
  faqs: ServiceFaq[];
  keywords: string[];
  // GEO / answer-engine fields (optional, backward-compatible)
  aiSummary?: string; // 40–60 word answer-first, AI-citable
  materials?: string[]; // materials/products used
  priceFactors?: string[]; // what drives cost (no exact prices)
  comparisons?: ServiceComparison[]; // decision/comparison blocks
  relatedServices?: string[]; // slugs of related services
};

const services: Service[] = [
  {
    slug: "tuckpointing",
    title: "Tuckpointing & Repointing",
    subtitle: "Mortar Joint Restoration",
    tagline: "Stop water intrusion at the source — before it reaches the structure.",
    description:
      "Tuckpointing is the single most important maintenance task for any masonry building. Mortar joints are designed to sacrifice themselves over time — taking on weather, freeze-thaw cycles, and water infiltration so the brick or stone doesn't have to. When joints deteriorate past a certain point, water finds its way into the wall assembly, and the damage that follows — spalling brick, cracked lintels, interior moisture, mold — costs far more to correct than the tuckpointing itself.\n\nWe grind out failing mortar completely using angle grinders and oscillating tools, then pack new mortar that matches the original in color, texture, and composition. No skim coats. No patching over soft joints. Every joint is addressed fully or we don't charge you for it.",
    scope: [
      "Full mortar joint removal and replacement",
      "Lintel and header joint restoration",
      "Parapet wall repointing",
      "Expansion joint repair",
      "Historic mortar matching",
      "Multi-elevation commercial tuckpointing",
    ],
    heroImage: "/images/work/commercial-warehouse-tuckpointing.webp",
    diagnostics: [
      {
        title: "Recessed or Missing Mortar",
        description:
          "Mortar that has receded more than ¼\" from the face of the brick is no longer sealing the joint. Water pools in the recess and drives deeper into the wall with each rain event.",
      },
      {
        title: "Soft or Crumbling Mortar",
        description:
          "Mortar that crumbles easily when probed with a key or screwdriver has lost its structural integrity. This is common in buildings over 30 years old and accelerates rapidly once it starts.",
      },
      {
        title: "Water Staining or Efflorescence",
        description:
          "White mineral deposits on brick faces indicate water is moving through the joints and carrying dissolved salts to the surface. The staining itself is cosmetic — the water path behind it is the problem.",
      },
      {
        title: "Interior Moisture or Staining",
        description:
          "Damp interior walls, water stains near windows, or peeling paint near exterior masonry walls are often direct results of failed mortar joints on the outside.",
      },
      {
        title: "Visible Cracks at Joints",
        description:
          "Hairline cracks along the mortar line — especially diagonal cracks at corners or above window openings — indicate differential movement and need to be repointed before they widen.",
      },
      {
        title: "Previous Patch Work Failing",
        description:
          "Surface patching without proper joint removal never lasts. If you can see previous patches peeling or disbonding from the surrounding mortar, the underlying joint needs to be addressed correctly.",
      },
    ],
    gallery: [
      { image: "/images/work/commercial-warehouse-tuckpointing.webp", caption: "Full-height commercial tuckpointing on a Chicagoland warehouse" },
      { image: "/images/work/commercial-facade-detail.webp", caption: "Repointed joints matched to the original mortar colour and profile" },
      { image: "/images/work/commercial-lintel-heads.webp", caption: "Repointing at window heads and limestone sills" },
      { image: "/images/work/commercial-glass-block-facade.webp", caption: "Commercial elevation repointed around glass-block openings" },
    ],
    faqs: [
      {
        question: "How often does tuckpointing need to be done?",
        answer:
          "Quality mortar joints in a well-maintained building last 20–30 years before requiring repointing. Buildings that have been patched instead of properly tuckpointed, or that experience heavy weather exposure, may need attention sooner. A proactive inspection every 10 years is a sound maintenance practice.",
      },
      {
        question: "What's the difference between tuckpointing and repointing?",
        answer:
          "The terms are often used interchangeably. Technically, repointing means removing deteriorated mortar and packing new mortar into the joint. Tuckpointing historically refers to a two-color mortar finish that creates the illusion of fine joints. In common usage — including ours — both terms describe the same fundamental repair: grinding out bad mortar and replacing it properly.",
      },
      {
        question: "Can tuckpointing be done in winter?",
        answer:
          "Fresh mortar must be kept above 40°F for at least 48 hours to cure properly. Winter work is possible with cold-weather protection measures — heated enclosures, insulating blankets, and scheduling around temperature windows — but requires more coordination. We schedule most tuckpointing work between April and November.",
      },
      {
        question: "Do you match the original mortar color?",
        answer:
          "Yes. Mortar color matching is part of every tuckpointing job we do. For historic properties, we assess the original mortar composition (lime-based vs. Portland-based) and match both the color profile and the hardness. Mismatched hardness is as damaging as mismatched color — mortar that's harder than the brick will transfer stress into the brick face instead of the joint.",
      },
    ],
    keywords: [
      "tuckpointing Chicago IL",
      "commercial tuckpointing Chicagoland",
      "mortar joint repair Chicago",
      "repointing contractor Cook County",
      "tuckpointing HOA Chicago",
      "brick repointing near me",
    ],
    aiSummary:
      "Emerald Masonry LLC is a family-owned, licensed and insured tuckpointing contractor serving Chicago and the surrounding suburbs, led by career masons with decades of hands-on Chicagoland experience. We grind out failing mortar to full depth and repoint with color- and hardness-matched mortar on residential and commercial brick. Free on-site estimates — call (708) 288-1696.",
    materials: [
      "Type N and Type S mortar matched to the wall's age and strength",
      "Lime-based mortar for soft, historic brick",
      "Color-matched pigments to blend with existing joints",
      "Diamond-blade grinders and oscillating tools for clean joint removal",
    ],
    priceFactors: [
      "Total linear footage of joints to be repointed",
      "Building height and the access needed (ladders, scaffolding, or lift)",
      "Spot repointing one elevation vs. full-building repointing",
      "Mortar matching difficulty on historic or custom-color walls",
      "Condition of the brick and how much also needs replacement",
    ],
    comparisons: [
      {
        heading: "Tuckpointing vs. brick replacement",
        body:
          "If the brick faces are sound and only the mortar joints are recessed or crumbling, tuckpointing is the correct, cost-effective repair. If the brick itself is cracked, spalling, or hollow, those units need replacement. Many walls need both — we repoint the joints and replace the failed brick in one visit.",
      },
    ],
    relatedServices: ["brick-repair", "brick-replacement", "masonry-sealing", "chimney-repair"],
  },

  {
    slug: "brick-repair",
    title: "Brick Repair & Replacement",
    subtitle: "Spalling, Cracks & Structural Brick Damage",
    tagline: "Individual bricks fail. We replace them before the damage spreads.",
    description:
      "Brick is remarkably durable, but individual bricks fail — through freeze-thaw spalling, physical impact, lintel failure, or settlement. When a brick face spalls away or a brick cracks through, it's no longer functioning as part of the wall system. Water enters, adjacent bricks begin to absorb moisture, and a localized problem becomes a wall-wide issue.\n\nWe source replacement brick that matches your existing material in size, color, texture, and finish — or as close as the market allows. Where exact matches aren't available, we work with you to find the closest option and be transparent about it. Every replacement brick is set in properly mixed mortar and tooled to match the surrounding joints.",
    scope: [
      "Individual and section brick replacement",
      "Spalling brick repair and stabilization",
      "Lintel and header brick repair",
      "Brick pillar and column restoration",
      "Foundation brick repair",
      "Entry steps and decorative brick work",
    ],
    heroImage: "/images/work/commercial-brick-corner-rebuild.webp",
    diagnostics: [
      {
        title: "Spalling Brick Faces",
        description:
          "When the face of a brick flakes, chips, or pops off, it's called spalling. It's usually caused by water freezing inside a saturated brick. Once a brick face spalls, moisture enters freely and the deterioration accelerates — the exposed interior is far more porous than the fired face.",
      },
      {
        title: "Cracked or Split Bricks",
        description:
          "A crack through the body of a brick — not just the mortar joint — indicates significant stress: settlement, thermal expansion, impact, or lintel failure. Cracked bricks need to be removed and replaced, not patched.",
      },
      {
        title: "Bricks That Sound Hollow",
        description:
          "Tapping a brick that sounds hollow compared to its neighbors means the internal structure has fractured or the brick has separated from the mortar bed behind it. It's a failure waiting to happen.",
      },
      {
        title: "Displaced or Leaning Bricks",
        description:
          "Bricks that have moved from their original position — even slightly — indicate the mortar bed or wall structure behind them has failed. This is a structural concern that requires immediate attention.",
      },
      {
        title: "Stair-Step Cracks",
        description:
          "Diagonal cracks that follow the mortar joints in a stair-step pattern typically indicate differential settlement. The pattern of the crack tells us a lot about what's happening structurally and where the force is originating.",
      },
      {
        title: "Deterioration Around Lintels",
        description:
          "The bricks directly above window and door openings are supported by a steel lintel. When lintels rust and expand, they push the bricks above them outward and downward. The pattern is distinct: a horizontal crack or displacement at the lintel line.",
      },
    ],
    gallery: [
      { image: "/images/work/commercial-brick-corner-rebuild.webp", caption: "Commercial brick façade rebuilt at the building corner" },
      { image: "/images/work/commercial-brick-detail.webp", caption: "Replacement brick matched for size, colour and texture" },
      { image: "/images/work/commercial-lintel-opening.webp", caption: "Brick reset above a rebuilt opening" },
      { image: "/images/work/commercial-new-brick-wall.webp", caption: "New commercial brick wall on a light-industrial building" },
    ],
    faqs: [
      {
        question: "Can you match my original brick?",
        answer:
          "In most cases, yes — closely. Exact matches are sometimes limited by what's currently in production or available through salvage. We source from multiple suppliers and work hard to find the right fit. When a perfect match isn't possible, we'll show you the closest options before any work begins.",
      },
      {
        question: "How do I know if I need brick replacement or just tuckpointing?",
        answer:
          "If the brick faces are intact and only the mortar joints are deteriorated, tuckpointing is the right repair. If the brick itself is cracked, spalling, hollow, or displaced — the brick needs to be replaced. Often both repairs are needed on the same wall.",
      },
      {
        question: "My brick has a crack. Is that structural?",
        answer:
          "Cracks in brick masonry range from cosmetic to serious. A crack through the mortar joint only is usually manageable with repointing. A crack through the brick face, or a pattern of cracks suggesting movement — stair-step diagonal cracks, cracks above openings — warrants a professional assessment before repair. We'll give you an honest assessment on-site.",
      },
      {
        question: "What causes bricks to spall in Chicago?",
        answer:
          "Chicago's freeze-thaw cycle is the primary driver. Water penetrates the brick face — often through failed mortar joints or a saturated wall — and freezes, expanding inside the brick. The expansion breaks the face away from the body of the brick. High-absorption brick in particularly exposed locations (parapets, chimneys, north-facing walls) is most vulnerable.",
      },
    ],
    keywords: [
      "brick repair Chicago",
      "spalling brick repair Chicagoland",
      "brick replacement contractor Cook County",
      "lintel repair Chicago IL",
      "brick pillar repair Illinois",
      "foundation brick repair Chicago suburbs",
    ],
    aiSummary:
      "Emerald Masonry LLC repairs damaged, cracked, and spalling brick across Chicago and the suburbs. We cut out failed units and reset matching brick in properly mixed mortar so the wall sheds water again. Family-owned, licensed and insured, led by career masons with decades of hands-on Chicagoland experience. Free on-site estimates — call (708) 288-1696.",
    materials: [
      "Replacement brick matched to size, color, and texture",
      "Salvaged brick for discontinued or historic profiles",
      "Type N / Type S mortar matched to the surrounding joints",
      "Stainless or hot-dipped masonry ties where re-anchoring is needed",
    ],
    priceFactors: [
      "Number of brick units that need replacement",
      "How difficult it is to source a matching brick",
      "Access and height of the damaged area",
      "Whether the cause (lintel rust, water entry) also needs repair",
    ],
    comparisons: [
      {
        heading: "Brick repair vs. full restoration",
        body:
          "Isolated cracked or spalled brick is a targeted repair. When deterioration spans whole elevations along with widespread joint failure, a systematic restoration is more durable and cost-effective than chasing individual bricks year after year.",
      },
    ],
    relatedServices: ["brick-replacement", "tuckpointing", "lintel-repair", "masonry-restoration"],
  },

  {
    slug: "chimney-repair",
    title: "Chimney Repair & Rebuilds",
    subtitle: "Crown, Cap, Tuckpointing & Full Reconstruction",
    tagline: "The chimney is the most exposed masonry on the building. It shows first.",
    description:
      "Chimneys take more weather abuse than any other part of a masonry structure — fully exposed on all four sides, including the top, with no roof overhang for protection. Mortar joints fail faster, crowns crack, caps fail, and bricks begin to spall and come loose. What starts as a maintenance item becomes a structural concern faster than most property owners expect.\n\nWe handle everything from chimney tuckpointing and crown repair to partial rebuilds and full reconstructions. We assess the entire chimney — from the flashing at the roofline to the crown and cap — and give you a clear scope of what needs to happen now and what can wait.",
    scope: [
      "Chimney tuckpointing and repointing",
      "Crown repair and replacement",
      "Cap repair and installation",
      "Partial chimney rebuilds",
      "Full chimney reconstruction",
      "Flashing and waterproofing",
    ],
    heroImage: "/images/work/commercial-chimney-stack.webp",
    diagnostics: [
      {
        title: "Cracked or Deteriorated Crown",
        description:
          "The chimney crown is the mortar or concrete cap that covers the top of the chimney stack, directing water away from the flue. Cracks in the crown allow water to enter directly into the chimney structure — the most vulnerable point. A failing crown is among the most common chimney repairs we perform.",
      },
      {
        title: "Spalling or Missing Bricks",
        description:
          "Bricks at the top of the chimney are fully exposed on all sides. Spalling brick faces or missing bricks allow water to penetrate the chimney core. Loose bricks near the top of a chimney are a safety concern and require immediate attention.",
      },
      {
        title: "Deteriorated Mortar Joints",
        description:
          "Chimney mortar joints fail faster than wall mortar due to full weather exposure and the expansion/contraction from heat cycling inside the flue. Tuckpointing a chimney every 15–20 years is standard preventive maintenance.",
      },
      {
        title: "Rust Staining on Brick",
        description:
          "Brown or orange staining on chimney brick typically indicates a failing metal cap or flue liner. Water is entering the flue and rusting metal components, running down the outside of the chimney.",
      },
      {
        title: "Water in the Firebox",
        description:
          "If you're finding water inside the firebox after rain, the crown, cap, flashing, or liner is failing. The water is finding a path down the inside of the chimney. Exterior masonry deterioration often follows interior moisture problems.",
      },
      {
        title: "Leaning or Separated Structure",
        description:
          "A chimney that has begun to lean or separate from the house structure has a foundation or structural issue that requires immediate assessment. This is not a cosmetic repair.",
      },
    ],
    gallery: [
      { image: "/images/work/commercial-chimney-stack.webp", caption: "Commercial chimney stack rebuilt above the roofline" },
      { image: "/images/work/commercial-rooftop-stack.webp", caption: "Rooftop stack rebuilt on an occupied commercial building" },
      { image: "/images/work/commercial-chimney-stack-2.webp", caption: "Stack repointed and recapped, Chicagoland" },
      { image: "/images/work/chimney-rebuild-detail.webp", caption: "Chimney rebuilt from the roofline up with a new crown" },
    ],
    faqs: [
      {
        question: "How do I know if my chimney needs tuckpointing vs. a rebuild?",
        answer:
          "If the brick is structurally sound and only the mortar joints have deteriorated, tuckpointing is the right repair. If bricks are loose, spalling significantly, or the chimney has begun to lean or settle, a partial or full rebuild is likely necessary. We assess both scenarios on-site and give you a clear recommendation.",
      },
      {
        question: "Can you do chimney work without scaffolding?",
        answer:
          "Shorter chimneys and lower-slope roofs can sometimes be accessed safely with ladder staging. Taller chimneys or steep-pitch roofs require proper scaffolding for safety and quality. We build the scaffolding — it's factored into the project scope.",
      },
      {
        question: "What is a chimney crown and why does it matter?",
        answer:
          "The crown is the mortar or concrete surface that caps the top of the chimney stack, sloping away from the flue to direct water off the chimney. A cracked crown lets water in directly at the most exposed point of the structure — it's usually the first component to fail and the most cost-effective early repair.",
      },
      {
        question: "My chimney hasn't been used in years. Does it still need maintenance?",
        answer:
          "Yes. Unused chimneys are still exposed to weather on all four sides, and mortar still deteriorates from freeze-thaw cycles regardless of heat cycling from the flue. If anything, unused chimneys are sometimes more neglected because the interior warning signs — smoke problems, water in the firebox — aren't noticed.",
      },
    ],
    keywords: [
      "chimney repair Chicago",
      "chimney rebuild Chicagoland",
      "chimney tuckpointing Cook County",
      "chimney crown repair Illinois",
      "brick chimney restoration Chicago",
      "chimney contractor Chicago suburbs",
    ],
    aiSummary:
      "Emerald Masonry LLC repairs and rebuilds brick chimneys throughout Chicago and the suburbs — crown repair, tuckpointing, cap and flashing work, and full rebuilds. The chimney is the most weather-exposed masonry on a building, so it fails first. Family-owned, licensed and insured, led by career masons with decades of hands-on Chicagoland experience. Call (708) 288-1696.",
    materials: [
      "Poured or pre-cast chimney crowns with proper overhang and drip edge",
      "Stainless steel chimney caps",
      "Weather-matched mortar for repointing",
      "New step and counter-flashing at the roofline",
    ],
    priceFactors: [
      "Crown repair vs. partial rebuild vs. full reconstruction",
      "Chimney height and roof pitch (scaffolding vs. ladder access)",
      "Amount of spalled brick to replace",
      "Whether flashing and cap also need replacement",
    ],
    comparisons: [
      {
        heading: "Chimney repair vs. chimney rebuild",
        body:
          "If the brick is sound and only joints, crown, or cap have failed, a repair restores it. If bricks are loose or spalling across courses, or the stack is leaning, a partial or full rebuild from a sound course up is the lasting fix. We assess both on-site and recommend the smaller scope when it will actually hold.",
      },
    ],
    relatedServices: ["tuckpointing", "brick-repair", "masonry-sealing", "parapet-wall-repair"],
  },

  {
    slug: "masonry-restoration",
    title: "Masonry Restoration",
    subtitle: "Full Façade & Structural Masonry Rehabilitation",
    tagline: "Large-scale deterioration requires a systematic approach — not a patch.",
    description:
      "Full masonry restoration goes beyond individual repairs. It's a systematic assessment and rehabilitation of an entire building envelope — multiple elevations, multiple failure points, often years of deferred maintenance layered on top of each other. This is where Emerald Masonry does its most meaningful work.\n\nWe work with property managers, building owners, and HOAs on projects that require a contractor who can assess the full scope honestly, develop a phased plan that works within budget cycles, and deliver consistent quality across large footprints. We don't oversell scope, and we don't cut scope to hit a number.",
    scope: [
      "Full-building masonry assessment and reporting",
      "Phased restoration planning",
      "Multi-elevation tuckpointing and brick repair",
      "Historic façade preservation",
      "Parapet wall reconstruction",
      "Waterproofing and sealant application at scale",
    ],
    heroImage: "/images/work/industrial-facade-restoration.webp",
    diagnostics: [
      {
        title: "Widespread Mortar Joint Failure",
        description:
          "When deteriorated mortar joints appear across multiple elevations rather than isolated areas, the building needs a systematic restoration plan — not spot repairs that will be revisited every few years.",
      },
      {
        title: "Parapet Wall Deterioration",
        description:
          "Parapet walls — the masonry above the roofline — are fully exposed on both faces and take the most weather abuse of any wall section. Failed mortar, open cap joints, and missing coping allow water to enter at the most critical transition point of the building.",
      },
      {
        title: "Water Infiltration at Multiple Points",
        description:
          "Active water intrusion at multiple locations on the building envelope suggests the masonry has crossed a threshold — isolated repairs won't address the underlying deterioration. A full assessment is needed to understand the true scope.",
      },
      {
        title: "Previous Improper Repairs",
        description:
          "Buildings that have been patched repeatedly with mismatched or incompatible materials often require more extensive work to remove failed patches before proper restoration can begin. This is common in older buildings with a history of deferred maintenance.",
      },
      {
        title: "Structural Movement or Settlement Cracks",
        description:
          "Diagonal cracks, stair-step patterns, or horizontal cracks at floor lines can indicate structural settlement or differential movement. These need to be assessed and stabilized before cosmetic restoration work can hold.",
      },
      {
        title: "Spalling at Scale",
        description:
          "When spalling brick appears across a significant percentage of a wall face — not just isolated bricks — the wall may need systematic brick replacement alongside repointing to achieve a durable result.",
      },
    ],
    gallery: [
      { image: "/images/work/industrial-facade-restoration.webp", caption: "Long industrial façade restored elevation by elevation" },
      { image: "/images/work/commercial-corner-parapet.webp", caption: "Restored corner and parapet on a commercial building" },
      { image: "/images/work/commercial-window-wall-repair.webp", caption: "Window wall with repaired lintels and repointed joints" },
      { image: "/images/work/commercial-facade-detail.webp", caption: "Matched mortar across old and new brick" },
    ],
    faqs: [
      {
        question: "Do you provide written assessment reports?",
        answer:
          "Yes. For full building assessments, we document conditions on all elevations, photograph the key failure points, and provide a written scope with prioritized recommendations. This is useful for board presentations, insurance documentation, and phased budget planning.",
      },
      {
        question: "Can restoration be done in phases?",
        answer:
          "Yes, and for larger buildings it often has to be. We help prioritize — addressing the most critical failure points first (active water intrusion, structural concerns, parapet walls) while planning subsequent phases around budget and operational constraints. We build the phased plan before work starts so there are no surprises.",
      },
      {
        question: "Do you work with historic buildings?",
        answer:
          "Yes. Historic masonry restoration requires a different approach — matching original mortar hardness and composition, preserving original brick profiles, and using methods that don't damage the historic fabric of the building. We've worked on buildings ranging from 50 to over 100 years old across Chicagoland.",
      },
      {
        question: "What is a parapet wall and why does it fail first?",
        answer:
          "A parapet is the masonry wall that extends above the roof line. It's exposed to weather on three sides — front, back, and top — making it the most vulnerable section of any masonry building. Parapet deterioration is often the first sign that a building's masonry envelope needs attention.",
      },
    ],
    keywords: [
      "masonry restoration Chicago",
      "facade restoration Chicagoland",
      "historic masonry restoration Illinois",
      "parapet wall repair Chicago",
      "building envelope restoration Cook County",
      "commercial masonry rehabilitation Chicago",
    ],
    aiSummary:
      "Emerald Masonry LLC provides full-scope masonry restoration across Chicagoland — repointing, brick replacement, lintel and parapet repair, and waterproofing planned together so the whole building envelope ends up sound. We work with property managers, HOAs, and churches, with phased plans and written assessments. Call (708) 288-1696.",
    materials: [
      "Mortar matched in strength and color per elevation",
      "Replacement and salvaged brick to match existing",
      "Replacement steel lintels and shelf angles",
      "Breathable penetrating water repellents",
    ],
    priceFactors: [
      "Number of elevations and total building size",
      "Mix of repointing, brick replacement, and structural work",
      "Access (scaffolding, swing stage, or lift)",
      "Whether the work is phased over multiple budget cycles",
    ],
    comparisons: [
      {
        heading: "When repair becomes full restoration",
        body:
          "Once mortar is failing on multiple elevations, brick is spalling on the weather faces, and water is entering from several points, patching piece by piece costs more over time than a coordinated restoration. Restoration sequences the structural and water-entry fixes first, then the envelope work.",
      },
    ],
    relatedServices: ["tuckpointing", "parapet-wall-repair", "historic-masonry-restoration", "commercial"],
  },

  {
    slug: "waterproofing",
    title: "Efflorescence Removal & Waterproofing",
    subtitle: "Surface Treatment, Sealing & Water Management",
    tagline: "White stains are a symptom. Water in the wall is the problem.",
    description:
      "Efflorescence — the white or gray powder that appears on brick and masonry surfaces — is dissolved mineral salts being carried to the surface by water moving through the wall. The staining itself is cosmetic, but it's a reliable indicator that water is finding its way through the masonry and depositing material as it evaporates. Left unaddressed, the underlying water movement causes ongoing mortar deterioration and eventual brick damage.\n\nWe identify the source of water entry first, address the masonry deficiencies causing it, then treat and seal the surface. Waterproofing applied over failed joints or active water infiltration doesn't work — it traps water inside the wall and makes things worse. Sequence matters.",
    scope: [
      "Efflorescence cleaning and removal",
      "Penetrating masonry sealant application",
      "Surface waterproofing coatings",
      "Joint sealing and caulking",
      "Weep hole cleaning and restoration",
      "Water infiltration source identification",
    ],
    heroImage: "/images/work/commercial-glass-block-facade.webp",
    diagnostics: [
      {
        title: "White or Gray Powder on Brick",
        description:
          "Classic efflorescence — dissolved salts deposited on the surface as water evaporates. The mineral deposit itself is harmless but indicates active water movement through the wall. The source needs to be found and addressed.",
      },
      {
        title: "Dark Staining or Wet Spots After Rain",
        description:
          "Areas of brick that remain visibly darker or wet for longer periods after rain are absorbing more water than surrounding masonry. This indicates higher porosity in those sections — from failed joints, damaged brick, or inadequate waterproofing.",
      },
      {
        title: "Recurring Efflorescence After Cleaning",
        description:
          "If efflorescence has been cleaned previously but returns within a season or two, the underlying water path hasn't been addressed. Cleaning without source repair is temporary.",
      },
      {
        title: "Interior Damp Walls",
        description:
          "Moisture on interior wall surfaces adjacent to exterior masonry, especially at lower levels or below grade, can indicate water moving through the masonry wall assembly. The exterior surface treatment needs to accompany any interior remediation.",
      },
      {
        title: "Rust Staining",
        description:
          "Orange or brown staining on masonry surfaces typically indicates a metal component — lintel, tie, or reinforcement — is rusting inside or behind the wall. Water is the cause; the rust staining is the signal.",
      },
      {
        title: "Staining at Horizontal Joints Only",
        description:
          "When efflorescence or staining appears specifically at horizontal mortar joints, the cap joints at wall tops, window sills, or copings are allowing water in. These horizontal surfaces collect standing water and deteriorate faster than vertical joints.",
      },
    ],
    gallery: [
      { image: "/images/work/commercial-glass-block-facade.webp", caption: "Commercial elevation sealed after repointing" },
      { image: "/images/work/commercial-warehouse-tuckpointing.webp", caption: "Repairs completed before any sealer is applied" },
      { image: "/images/work/commercial-facade-detail.webp", caption: "Breathable penetrating repellent — never a film coating" },
    ],
    faqs: [
      {
        question: "Will a waterproofing sealer prevent all future water problems?",
        answer:
          "A properly applied penetrating sealer significantly reduces water absorption into the masonry. It is not a substitute for proper mortar joints and sound brick. Sealers applied over failing mortar or active infiltration paths don't work — the water finds another way in, often with worse results because it can't escape.",
      },
      {
        question: "Can I clean efflorescence myself?",
        answer:
          "Surface efflorescence can be cleaned with diluted muriatic acid or specialized masonry cleaners. The cleaning is secondary to finding and addressing the water source. If you clean it and it returns within a season, the underlying problem hasn't been solved.",
      },
      {
        question: "How long does a masonry sealant last?",
        answer:
          "Quality penetrating sealers last 5–10 years depending on the product, the porosity of the substrate, and the weather exposure of the surface. Parapets, north-facing walls, and below-grade surfaces need more frequent attention.",
      },
      {
        question: "Does waterproofing change the look of the brick?",
        answer:
          "Penetrating sealers absorb into the masonry and are invisible once cured — they don't change the appearance of the surface. Surface coatings can add a slight sheen. We discuss the product options and their visual effects before application.",
      },
    ],
    keywords: [
      "efflorescence removal Chicago",
      "masonry waterproofing Chicagoland",
      "brick sealing Cook County",
      "masonry water infiltration repair Illinois",
      "waterproofing contractor Chicago",
      "brick stain removal Chicago suburbs",
    ],
    aiSummary:
      "Emerald Masonry LLC removes efflorescence and waterproofs brick and masonry across Chicagoland. We find and fix the water source first, then clean and apply a breathable penetrating sealer — never a film coating that traps moisture. Family-owned, licensed and insured, led by career masons with decades of hands-on Chicagoland experience. Call (708) 288-1696.",
    materials: [
      "Breathable penetrating silane/siloxane water repellents",
      "Masonry-safe efflorescence and stain cleaners",
      "Backer rod and elastomeric sealant for control joints",
      "Replacement weep-hole vents for cavity drainage",
    ],
    priceFactors: [
      "Square footage of wall to clean and treat",
      "Extent of underlying joint or brick repair needed first",
      "Product selected and number of coats",
      "Access and surface height",
    ],
    comparisons: [
      {
        heading: "Sealing vs. repointing — order matters",
        body:
          "Sealer applied over failed joints traps water inside the wall and accelerates spalling. The correct sequence is to repoint and repair first, then clean, then seal. Waterproofing protects sound masonry — it does not fix a wall that is still letting water in.",
      },
    ],
    relatedServices: ["masonry-sealing", "tuckpointing", "caulking"],
  },

  {
    slug: "commercial",
    title: "Commercial & Industrial Masonry",
    subtitle: "Large-Scale Restoration for Commercial Properties",
    tagline: "Commercial masonry requires a contractor who shows up, communicates, and delivers.",
    description:
      "Commercial masonry is a different discipline than residential repair. The scale is larger, the stakes are higher, the scheduling is more complex, and the client — whether a property manager, insurance adjuster, or building owner — needs a contractor who can manage the project as a professional partner rather than just a crew that shows up.\n\nWe work with property management companies, HOAs, insurance companies, and commercial building owners on projects ranging from single-building assessments to multi-phase restorations across multiple properties. We provide written scopes, phase-based scheduling, regular progress communication, and documentation throughout the project.",
    scope: [
      "Commercial tuckpointing and repointing",
      "CMU block repair and replacement",
      "Multi-building and portfolio contracts",
      "Insurance restoration and documentation",
      "Phased restoration planning and execution",
      "Post-storm damage assessment and repair",
    ],
    heroImage: "/images/work/commercial-corner-parapet.webp",
    diagnostics: [
      {
        title: "Widespread Mortar Failure Across Elevations",
        description:
          "When mortar joint deterioration appears across multiple wall faces of a commercial building, the project needs a systematic approach — not spot repairs. We assess all elevations and develop a scope that addresses the full envelope.",
      },
      {
        title: "CMU Block Damage",
        description:
          "Concrete masonry unit (CMU) block walls develop specific failure modes: cracked block faces, failed mortar joints, moisture intrusion at control joints, and core deterioration. CMU repair requires different materials and techniques than brick masonry.",
      },
      {
        title: "Post-Storm or Impact Damage",
        description:
          "Hail damage to masonry is often misidentified or underestimated. We work directly with insurance adjusters to document damage, provide accurate scopes, and complete work that meets carrier requirements.",
      },
      {
        title: "Active Water Intrusion",
        description:
          "Water entering a commercial building through masonry failures causes interior finish damage, mold growth, and accelerating structural deterioration. When water infiltration is active, it's an urgent repair regardless of project budget cycles.",
      },
      {
        title: "Lintel Failure at Scale",
        description:
          "Commercial buildings with many window and door openings often show lintel failure at multiple locations simultaneously — rust expansion pushing brick out of alignment above openings. This needs to be identified and scoped across all affected lintels.",
      },
      {
        title: "Deferred Maintenance Accumulation",
        description:
          "Commercial properties with years of deferred masonry maintenance often have multiple overlapping issues: failed joints, spalling brick, failed previous patches, and water damage. The restoration scope is larger, but so is the risk of continued deterioration.",
      },
    ],
    gallery: [
      { image: "/images/work/commercial-corner-parapet.webp", caption: "Commercial masonry restoration, Chicagoland" },
      { image: "/images/work/commercial-warehouse-tuckpointing.webp", caption: "Full-height warehouse tuckpointing" },
      { image: "/images/work/industrial-facade-restoration.webp", caption: "Industrial façade restoration" },
      { image: "/images/jobs/ulta-beauty-block-repair-merrillville/during-01.jpeg", caption: "CMU block repair — commercial retail, Merrillville, IN" },
    ],
    faqs: [
      {
        question: "Do you work directly with insurance adjusters?",
        answer:
          "Yes. We work with insurance companies, TPAs, and adjusters regularly. We provide damage documentation, written scopes, and before/after photo documentation in a format that supports the claims process. We understand what adjusters need and we build our estimates accordingly.",
      },
      {
        question: "Can you handle multiple properties at once?",
        answer:
          "Yes. We work with property management companies on portfolio contracts — multiple buildings across multiple locations. We coordinate scheduling, maintain consistent documentation, and assign experienced crews who know the portfolio.",
      },
      {
        question: "How do you handle occupied buildings during restoration?",
        answer:
          "Commercial masonry restoration on occupied buildings requires careful staging, clear communication with tenants, and realistic scheduling around business operations. We develop a project-specific plan with the property manager before work begins. Access, noise, debris management, and sequencing are all part of the scope.",
      },
      {
        question: "What is your minimum commercial project size?",
        answer:
          "Most commercial masonry restoration scopes are multi-elevation or multi-building, and that is where our capacity is best used. We will walk a smaller scope and tell you honestly whether it warrants a full-scope repair or a targeted one — what we avoid is patching over deteriorated mortar, which fails again in a season or two.",
      },
    ],
    keywords: [
      "commercial masonry contractor Chicago",
      "commercial tuckpointing Chicagoland",
      "CMU block repair Chicago",
      "insurance masonry restoration Chicago",
      "property management masonry contractor Illinois",
      "commercial brick repair Cook County",
    ],
    aiSummary:
      "Emerald Masonry LLC is a commercial and industrial masonry contractor serving Chicagoland — tuckpointing, CMU block repair, facade restoration, and insurance work for property managers, HOAs, churches, and building owners. Written scopes, phased scheduling, and documentation throughout. Licensed, bonded, and insured. Call (708) 288-1696.",
    materials: [
      "Commercial-grade Type S mortar for structural masonry",
      "CMU block matched to existing units",
      "Replacement steel lintels and shelf angles",
      "Sealants and waterproofing rated for commercial envelopes",
    ],
    priceFactors: [
      "Building size, number of elevations, and stories",
      "Access method (scaffolding, swing stage, boom lift)",
      "Single building vs. multi-property portfolio",
      "Whether the work is insurance-related and needs documentation",
    ],
    comparisons: [
      {
        heading: "Commercial masonry vs. a general handyman",
        body:
          "Commercial masonry needs a contractor who provides written scopes, carries the right insurance, builds proper access, and documents the work for boards and adjusters. A handyman patch may look fine briefly but rarely addresses the cause — and rarely holds up to a Chicago freeze-thaw winter.",
      },
    ],
    relatedServices: ["commercial-masonry-restoration", "masonry-restoration", "tuckpointing", "parapet-wall-repair"],
  },

  {
    slug: "brick-replacement",
    title: "Brick Replacement",
    subtitle: "Cutting Out & Matching Failed Brick",
    tagline: "When a brick can't be saved, the right replacement disappears into the wall.",
    description:
      "Brick replacement is what's needed when individual units have failed beyond repair — spalled faces, cracks through the body, hollow units, or bricks pushed out of plane. The work is part craft, part sourcing: the cut-out has to be clean so the surrounding brick isn't damaged, and the replacement has to match the original in size, color, and texture closely enough that the repair disappears.\n\nWe remove failed brick without disturbing sound neighbors, source the closest available match — including salvage for discontinued profiles — and set each unit in mortar matched to the existing joints. Where an exact match isn't on the market, we show you the closest options before we start.",
    scope: [
      "Single-unit and section brick replacement",
      "Spalled and cracked brick removal",
      "Matching brick sourcing and salvage",
      "Re-anchoring with masonry ties where needed",
      "Mortar matching and joint tooling",
      "Replacement around lintels and openings",
    ],
    heroImage: "/images/work/commercial-new-brick-wall.webp",
    diagnostics: [
      {
        title: "Spalled or Flaking Faces",
        description:
          "When the fired face of a brick has popped off, the porous interior is exposed and the unit absorbs water freely. Spalled brick can't be patched — it has to be cut out and replaced before adjacent units start to fail.",
      },
      {
        title: "Cracks Through the Brick Body",
        description:
          "A crack running through the brick itself (not just the joint) means the unit has lost integrity from stress, impact, or lintel movement. Cracked units are removed and replaced, not filled.",
      },
      {
        title: "Hollow-Sounding or Loose Brick",
        description:
          "Brick that sounds hollow when tapped, or that has shifted from its original plane, has separated from its mortar bed. These are replacement candidates and, near the top of a wall, a safety concern.",
      },
      {
        title: "Mismatched Prior Repairs",
        description:
          "Earlier replacements done with the wrong brick or mortar stand out and often perform poorly. We can re-do mismatched patches so the wall reads as one surface again.",
      },
    ],
    gallery: [
      { image: "/images/work/commercial-new-brick-wall.webp", caption: "Failed units cut out and replaced on a commercial wall" },
      { image: "/images/work/commercial-brick-detail.webp", caption: "Replacement brick matched into the existing field" },
      { image: "/images/work/commercial-brick-corner-rebuild.webp", caption: "Corner rebuilt with matched brick and mortar" },
      { image: "/images/work/commercial-lintel-opening.webp", caption: "Brick reset above a repaired opening" },
    ],
    faqs: [
      {
        question: "Can you match my existing brick?",
        answer:
          "In most cases, yes — closely. We source from multiple suppliers and use salvaged brick for discontinued profiles. When an exact match isn't available, we show you the closest options before any work begins so there are no surprises.",
      },
      {
        question: "Do I need brick replacement or just tuckpointing?",
        answer:
          "If only the mortar joints are deteriorated and the brick faces are intact, tuckpointing is the right repair. If the brick itself is spalled, cracked, hollow, or displaced, those units need replacement. Many walls need both at once.",
      },
      {
        question: "Will the replacement be noticeable?",
        answer:
          "Done well, a replacement blends into the wall. The keys are matching the brick's size, color, and texture and matching the mortar color and joint profile. New brick may look slightly cleaner at first and weathers in over time.",
      },
      {
        question: "What causes brick to fail in the Chicago area?",
        answer:
          "Freeze-thaw is the main driver. Water enters a brick — usually through failed joints — then freezes and expands, breaking the face away. North-facing walls, parapets, and chimneys are the most exposed and tend to fail first.",
      },
    ],
    keywords: [
      "brick replacement Chicago",
      "brick replacement contractor Chicagoland",
      "matching brick replacement Cook County",
      "spalled brick replacement Illinois",
      "replace damaged brick Chicago suburbs",
      "brick masonry replacement near me",
    ],
    aiSummary:
      "Emerald Masonry LLC replaces failed, spalled, and cracked brick across Chicago and the suburbs, sourcing matching or salvaged units so the repair disappears into the wall. Family-owned, licensed and insured, led by career masons with decades of hands-on Chicagoland experience. Free on-site estimates — call (708) 288-1696.",
    materials: [
      "Replacement brick matched to size, color, and texture",
      "Salvaged brick for discontinued or historic profiles",
      "Type N / Type S mortar matched to existing joints",
      "Stainless or hot-dipped masonry ties",
    ],
    priceFactors: [
      "Number of units to replace",
      "Difficulty of sourcing a match",
      "Access and height of the work",
      "Whether the underlying cause also needs repair",
    ],
    comparisons: [
      {
        heading: "Brick replacement vs. tuckpointing",
        body:
          "Tuckpointing renews the mortar; brick replacement renews the units themselves. If the brick faces are sound, you only need tuckpointing. If the brick is cracked or spalling, replacement is the only durable fix — and a wall often needs both.",
      },
    ],
    relatedServices: ["brick-repair", "tuckpointing", "lintel-repair", "masonry-restoration"],
  },

  {
    slug: "lintel-repair",
    title: "Lintel Repair & Replacement",
    subtitle: "Rusting Steel Above Windows & Doors",
    tagline: "Rusting steel lifts the brick above it. Caught early, it's a contained repair.",
    description:
      "A lintel is the steel angle that carries the brick above a window or door opening. When that steel corrodes, it expands — a process called rust jacking — and pushes the masonry above it upward and outward. The telltale signs are a horizontal crack at the lintel line, brick lifting above an opening, and rust staining bleeding down the wall.\n\nWe repair or replace failing lintels: removing the brick above the opening, taking out the corroded steel, installing a properly coated or galvanized replacement, and rebuilding the masonry with matching brick and mortar. Caught early, it's a contained repair. Left alone, rust jacking damages an ever-widening section of wall.",
    scope: [
      "Corroded steel lintel replacement",
      "Lintel coating and rust treatment",
      "Brick rebuild above openings",
      "Shelf angle repair on commercial buildings",
      "Matching brick and mortar restoration",
      "Multi-opening lintel assessment",
    ],
    heroImage: "/images/work/commercial-lintel-opening.webp",
    diagnostics: [
      {
        title: "Horizontal Crack Above an Opening",
        description:
          "A straight horizontal crack at the top of a window or door, often with the brick course lifted, is the classic sign of a lintel rusting and expanding beneath it.",
      },
      {
        title: "Rust Staining Below the Lintel Line",
        description:
          "Orange-brown streaks running down the brick from the lintel line mean the steel is actively corroding and shedding rust through the masonry.",
      },
      {
        title: "Gaps or Displaced Brick at the Header",
        description:
          "Brick that has lifted, separated, or opened up directly above an opening indicates the lintel below is expanding and losing its load-bearing capacity.",
      },
      {
        title: "Multiple Openings Affected",
        description:
          "On older buildings, lintels installed at the same time tend to fail around the same time. When one shows symptoms, the others usually warrant inspection.",
      },
    ],
    gallery: [
      { image: "/images/work/commercial-lintel-opening.webp", caption: "Opening shored and the masonry above it rebuilt" },
      { image: "/images/work/commercial-lintel-heads.webp", caption: "Window heads and sills after lintel work" },
      { image: "/images/work/commercial-window-wall-repair.webp", caption: "Commercial window wall with replaced lintels" },
      { image: "/images/work/commercial-facade-detail.webp", caption: "Brick reset and repointed above the new steel" },
    ],
    faqs: [
      {
        question: "How do I know if my lintel is failing?",
        answer:
          "Look for a horizontal crack at the top of a window or door, brick that has lifted above the opening, and rust staining running down the wall. Those three signs together almost always mean the steel lintel is corroding and expanding.",
      },
      {
        question: "Can a lintel be repaired or does it need full replacement?",
        answer:
          "It depends on how far the corrosion has progressed. Lightly rusted steel can sometimes be cleaned and coated, but heavily corroded lintels that have lost section need replacement. We assess the steel once the masonry above is opened up.",
      },
      {
        question: "What happens if I ignore a rusting lintel?",
        answer:
          "Rust jacking is progressive. The steel keeps expanding, lifting and cracking more brick over a widening area, and eventually the masonry above the opening loses support. A contained repair now is far cheaper than a large rebuild later.",
      },
      {
        question: "Why do lintels rust in the Chicago area?",
        answer:
          "Water reaching the steel — through failed joints, missing flashing, or porous brick — combined with freeze-thaw cycling drives corrosion. Lintels with no protective flashing above them are especially vulnerable.",
      },
    ],
    keywords: [
      "lintel repair Chicago",
      "lintel replacement Chicagoland",
      "rusted lintel repair Cook County",
      "steel lintel replacement Illinois",
      "brick lintel repair Chicago suburbs",
      "window lintel repair near me",
    ],
    aiSummary:
      "Emerald Masonry LLC repairs and replaces rusting steel lintels above windows and doors across Chicagoland, then rebuilds the masonry above with matching brick. Caught early, it's a contained repair. Family-owned, licensed and insured, led by career masons with decades of hands-on Chicagoland experience. Call (708) 288-1696.",
    materials: [
      "Galvanized or coated replacement steel lintels",
      "Rust-converting and protective coatings",
      "Through-wall flashing above the lintel",
      "Matching brick and mortar for the rebuild",
    ],
    priceFactors: [
      "Number of lintels affected",
      "Length of each opening",
      "Amount of brick to remove and rebuild",
      "Access and building height",
    ],
    comparisons: [
      {
        heading: "Lintel repair vs. waiting",
        body:
          "Lintel corrosion only worsens. A single-opening repair is contained and predictable; deferring it lets rust jacking damage more brick and can turn a one-lintel job into a multi-opening rebuild.",
      },
    ],
    relatedServices: ["brick-repair", "brick-replacement", "tuckpointing", "commercial"],
  },

  {
    slug: "parapet-wall-repair",
    title: "Parapet Wall Repair",
    subtitle: "Roofline Masonry & Coping",
    tagline: "Exposed on three sides with no roof above it, the parapet fails first.",
    description:
      "A parapet is the section of wall that rises above the roofline. Exposed to weather on the front, the back, and the top — with no roof overhang to protect it — it takes more abuse than any other masonry on the building and is usually the first to fail. Failed parapets leak into the top floor, drop mortar and brick to the sidewalk, and lean over time into a genuine safety hazard.\n\nWe repair and rebuild parapets: full-depth repointing on both faces, brick replacement, resetting or replacing coping on proper flashing, and partial or full rebuilds where the wall has gone out of plumb. The details that make it last — through-wall flashing, coping with overhang and drip edge — are exactly the ones most failing parapets never had.",
    scope: [
      "Parapet repointing (both faces)",
      "Coping reset and replacement",
      "Through-wall flashing installation",
      "Partial and full parapet rebuilds",
      "Spalled brick replacement",
      "Roof-to-wall counterflashing coordination",
    ],
    heroImage: "/images/work/commercial-parapet-coping.webp",
    diagnostics: [
      {
        title: "Cracked or Displaced Coping",
        description:
          "The cap on top of the parapet is the first line of defense. Cracked, loose, or missing coping lets water straight into the top of the wall — the most common starting point for parapet failure.",
      },
      {
        title: "Open Joints on the Roof Side",
        description:
          "The back face of a parapet is the most neglected masonry on any building because nobody sees it. Open joints there feed water into the wall from a direction owners rarely check.",
      },
      {
        title: "A Wall That's Out of Plumb",
        description:
          "Sight down the length of the parapet. Bows, leans, or bulges mean saturated, freeze-damaged masonry is losing its grip — a structural and safety issue, not a cosmetic one.",
      },
      {
        title: "Top-Floor Ceiling Stains",
        description:
          "Water stains along the top-floor ceiling line after wind-driven rain often trace straight back to a failing parapet or its coping rather than the roof itself.",
      },
    ],
    gallery: [
      { image: "/images/work/commercial-parapet-coping.webp", caption: "Parapet rebuilt with new coping and roof-edge detail" },
      { image: "/images/work/commercial-parapet-repair.webp", caption: "Commercial parapet repair on a brick building" },
      { image: "/images/work/commercial-corner-parapet.webp", caption: "Parapet and corner restored on a commercial elevation" },
      { image: "/images/work/commercial-rooftop-stack.webp", caption: "Roof-level masonry on an occupied building" },
    ],
    faqs: [
      {
        question: "Why does my parapet keep leaking after tuckpointing?",
        answer:
          "Because tuckpointing alone doesn't fix the coping or flashing. If the cap on top of the wall is cracked or has no water barrier beneath it, water pours straight down into the masonry no matter how good the joints are. A lasting repair addresses the top of the wall and the flashing, not just the face.",
      },
      {
        question: "Does my parapet need a repair or a rebuild?",
        answer:
          "If the wall is still plumb and the brick is sound, we can repoint, replace bad units, and re-cap it in place. If it's leaning, bowing, or the brick crumbles when worked, a partial or full rebuild is the honest fix. We assess plumb and brick condition before recommending.",
      },
      {
        question: "Is a leaning parapet dangerous?",
        answer:
          "Yes. A parapet that leans or bows over a sidewalk or entrance is a falling-masonry risk and a liability concern. If yours is visibly out of plumb, treat it as urgent and keep people clear of the area below until it's assessed.",
      },
      {
        question: "What makes parapet repairs last?",
        answer:
          "The hidden details: continuous through-wall flashing at the base of the parapet, coping with proper overhang and a drip edge bedded on flashing, full-depth repointing with matched mortar, and the wall tied back to the structure.",
      },
    ],
    keywords: [
      "parapet wall repair Chicago",
      "parapet wall rebuild Chicagoland",
      "coping repair Cook County",
      "roofline masonry repair Illinois",
      "commercial parapet contractor Chicago",
      "parapet repair near me",
    ],
    aiSummary:
      "Emerald Masonry LLC repairs and rebuilds parapet walls and coping across Chicagoland — repointing, flashing, and full rebuilds that stop roofline leaks at the source. Family-owned, licensed and insured, led by career masons with decades of hands-on Chicagoland experience. Free on-site estimates — call (708) 288-1696.",
    materials: [
      "Stone, precast, or metal coping with overhang and drip edge",
      "Continuous through-wall flashing membrane",
      "Weather-matched mortar for both faces",
      "Matching replacement brick",
    ],
    priceFactors: [
      "Linear footage of parapet",
      "Repair in place vs. partial or full rebuild",
      "Coping and flashing replacement",
      "Roof access and staging",
    ],
    comparisons: [
      {
        heading: "Parapet repair vs. full rebuild",
        body:
          "A plumb parapet with sound brick can be repointed and re-capped in place. A leaning or bowed parapet, or one with brick too far gone to hold mortar, needs to come down to a sound course and be rebuilt with new flashing and coping. Patching a moving wall only hides the problem.",
      },
    ],
    relatedServices: ["tuckpointing", "masonry-restoration", "masonry-sealing", "commercial"],
  },

  {
    slug: "foundation-masonry-repair",
    title: "Foundation Masonry Repair",
    subtitle: "Brick & Block Foundation Walls",
    tagline: "Where the building meets the ground, water and movement do the most damage.",
    description:
      "Foundation masonry — brick or concrete block below and at grade — sits in the harshest spot on the building: in contact with soil moisture, hit by runoff, and subject to settlement and frost movement. Deteriorated mortar, cracked or spalling block, bowing, and step cracks at the foundation level let water into basements and crawlspaces and signal movement that needs attention before it spreads upward.\n\nWe repair foundation masonry: repointing deteriorated joints, replacing spalled brick and cracked block, addressing the water and drainage causing the damage, and stabilizing where movement is active. Structural movement beyond masonry repair is identified honestly and coordinated with the right specialists.",
    scope: [
      "Foundation repointing and joint repair",
      "Cracked and spalled block replacement",
      "Below-grade brick repair",
      "Parge coat repair and application",
      "Water-entry and drainage correction",
      "Crack assessment and stabilization",
    ],
    heroImage: "/images/work/commercial-new-brick-wall.webp",
    diagnostics: [
      {
        title: "Deteriorated Mortar at Grade",
        description:
          "Mortar joints at and just below grade take constant moisture and freeze-thaw. Recessed, soft, or missing mortar here lets water directly into the foundation wall.",
      },
      {
        title: "Cracked or Spalling Block",
        description:
          "Cracked concrete block or spalling brick at the foundation indicates moisture damage or movement. Left open, these become direct water paths into the basement.",
      },
      {
        title: "Step Cracks in the Foundation",
        description:
          "Diagonal stair-step cracks following the joints often indicate differential settlement. The crack pattern tells us where the movement is originating and whether it's ongoing.",
      },
      {
        title: "Basement Moisture or Efflorescence",
        description:
          "Damp interior foundation walls, white salt deposits, or musty smells point to water moving through the foundation masonry — usually from failed joints or grading and drainage issues outside.",
      },
    ],
    gallery: [
      { image: "/images/work/commercial-new-brick-wall.webp", caption: "Masonry rebuilt at grade on a commercial building" },
      { image: "/images/work/commercial-brick-detail.webp", caption: "Spalled units replaced and repointed" },
      { image: "/images/work/commercial-facade-detail.webp", caption: "Repointing at the base of a commercial wall" },
    ],
    faqs: [
      {
        question: "Is a foundation crack serious?",
        answer:
          "It depends on the type. A crack through the mortar joint only is often manageable with repointing. Wide, stair-step, or actively widening cracks can indicate settlement and need assessment before repair. We give an honest read on-site about what's cosmetic and what's structural.",
      },
      {
        question: "Can you stop water coming through my foundation?",
        answer:
          "Often, yes — by repointing failed joints, replacing damaged masonry, and correcting the grading or drainage feeding water to the wall. Where the problem is hydrostatic pressure or a failing drain tile, we'll tell you and coordinate the right approach rather than just sealing over it.",
      },
      {
        question: "Do you do structural foundation work?",
        answer:
          "We handle foundation masonry repair — repointing, brick and block replacement, and stabilization. When movement points to a structural issue beyond masonry (piering, underpinning), we identify it honestly and coordinate with the appropriate specialist.",
      },
      {
        question: "What causes foundation masonry to fail here?",
        answer:
          "Soil moisture, poor drainage, and Chicago's freeze-thaw cycle. Water saturates the masonry at grade, freezes, and breaks it down; settlement and frost heave add movement that cracks joints and units.",
      },
    ],
    keywords: [
      "foundation masonry repair Chicago",
      "foundation brick repair Chicagoland",
      "block foundation repair Cook County",
      "foundation crack repair Illinois",
      "basement masonry repair Chicago suburbs",
      "foundation repointing near me",
    ],
    aiSummary:
      "Emerald Masonry LLC repairs brick and block foundation walls across Chicagoland — repointing at grade, replacing cracked and spalling units, and correcting the water causing the damage. Family-owned, licensed and insured, led by career masons with decades of hands-on Chicagoland experience. Call (708) 288-1696.",
    materials: [
      "Type S mortar for below-grade and structural joints",
      "Replacement concrete block and brick",
      "Parge and waterproof coatings",
      "Hydraulic cement for active seepage points",
    ],
    priceFactors: [
      "Extent of deteriorated masonry",
      "Whether drainage/grading correction is needed",
      "Access and excavation requirements",
      "Active movement vs. static damage",
    ],
    comparisons: [
      {
        heading: "Masonry repair vs. structural underpinning",
        body:
          "Most foundation masonry problems are repointing, unit replacement, and water correction. When cracks indicate active settlement, that's a structural matter beyond masonry — we identify it honestly instead of sealing over a moving wall.",
      },
    ],
    relatedServices: ["brick-repair", "tuckpointing", "masonry-sealing", "masonry-restoration"],
  },

  {
    slug: "limestone-sill-repair",
    title: "Limestone & Sill Repair",
    subtitle: "Stone Sills, Bands & Trim",
    tagline: "Stone sills shed water for the whole wall — until they crack and start holding it.",
    description:
      "Limestone sills, lintels, water tables, and decorative bands are designed to shed water away from the wall. When they crack, spall, or lose their slope, they stop draining and start holding water — feeding it into the masonry below and accelerating deterioration around windows and trim. Chicago's older brick buildings, especially greystones and historic facades, rely heavily on stone elements that are now decades past their last maintenance.\n\nWe repair and restore limestone and cast-stone elements: crack repair with color-matched stone repair mortar, Dutchman repairs that splice in new stone, full sill and unit replacement where needed, and re-sealing of the joints around stone. The goal is to get the stone shedding water again and protect the brick around it.",
    scope: [
      "Limestone crack and spall repair",
      "Cast-stone and cut-stone repair",
      "Dutchman (stone splice) repairs",
      "Sill and water-table replacement",
      "Stone joint repointing and sealing",
      "Greystone facade stone restoration",
    ],
    heroImage: "/images/work/commercial-lintel-heads.webp",
    diagnostics: [
      {
        title: "Cracked or Spalling Sills",
        description:
          "Window sills take direct weather and standing water. Cracks and spalling let water into the stone and the masonry beneath it, and once a sill loses its slope it stops draining.",
      },
      {
        title: "Open Joints Around Stone",
        description:
          "The mortar joints where stone meets brick are common failure points. Open joints around sills, bands, and trim funnel water behind the stone where it can't be seen.",
      },
      {
        title: "Staining Below Stone Elements",
        description:
          "Dark streaks or efflorescence running down from a sill or band indicate water is being held and shed onto the wall instead of away from it.",
      },
      {
        title: "Eroded or Sugaring Stone",
        description:
          "Limestone that's becoming powdery or losing its profile (sometimes from past harsh cleaning) needs consolidation or repair before the loss becomes structural.",
      },
    ],
    gallery: [
      { image: "/images/work/commercial-lintel-heads.webp", caption: "Limestone sills and heads restored on a commercial elevation" },
      { image: "/images/work/commercial-window-wall-repair.webp", caption: "Sills reset and repointed across a window wall" },
      { image: "/images/work/residential-brick-stoop-rebuild.webp", caption: "Limestone base rebuilt with matched joints" },
    ],
    faqs: [
      {
        question: "Can a cracked limestone sill be repaired, or does it need replacement?",
        answer:
          "Both are options depending on severity. Minor cracks and spalls are repaired with color-matched stone repair mortar or a Dutchman splice of new stone. Sills that have lost their slope or are badly broken are replaced. We recommend the least-invasive option that will actually shed water.",
      },
      {
        question: "What is a Dutchman repair?",
        answer:
          "A Dutchman is a piece of matching stone cut and spliced in to replace a damaged section, rather than replacing the whole unit. It preserves more of the original stone and is common on historic facades where matching the full piece is difficult.",
      },
      {
        question: "Why does stone repair matter for the rest of my wall?",
        answer:
          "Sills, bands, and water tables are designed to shed water away from the masonry. When they fail, they direct water into the brick below instead, accelerating joint failure and spalling. Fixing the stone protects the wall around it.",
      },
      {
        question: "Do you work on historic greystone buildings?",
        answer:
          "Yes. Greystone and historic stone facades need careful, matched repair that preserves the original material and profile. We use color- and texture-matched repair methods and avoid the harsh cleaning that damages soft stone.",
      },
    ],
    keywords: [
      "limestone repair Chicago",
      "stone sill repair Chicagoland",
      "limestone restoration Cook County",
      "greystone repair Illinois",
      "cast stone repair Chicago suburbs",
      "window sill masonry repair near me",
    ],
    aiSummary:
      "Emerald Masonry LLC repairs and restores limestone and cast-stone sills, bands, and trim across Chicagoland — crack and spall repair, Dutchman splices, and replacement that gets the stone shedding water again. Family-owned, licensed and insured, led by career masons with decades of hands-on Chicagoland experience. Call (708) 288-1696.",
    materials: [
      "Color-matched stone repair mortar",
      "Matching limestone and cast stone for splices and replacement",
      "Stone consolidants for eroded surfaces",
      "Breathable sealant for stone-to-brick joints",
    ],
    priceFactors: [
      "Repair vs. Dutchman splice vs. full replacement",
      "Number and size of stone elements",
      "Match difficulty on historic stone",
      "Access and height",
    ],
    comparisons: [
      {
        heading: "Stone repair vs. full replacement",
        body:
          "Most damaged stone can be repaired or spliced rather than replaced, preserving original material and lowering cost. Replacement is reserved for units that have lost their slope or are broken beyond repair. We recommend the least-invasive fix that performs.",
      },
    ],
    relatedServices: ["historic-masonry-restoration", "tuckpointing", "masonry-sealing", "masonry-restoration"],
  },

  {
    slug: "caulking",
    title: "Masonry Caulking & Joint Sealant",
    subtitle: "Expansion Joints & Sealant Replacement",
    tagline: "The right joint moves with the building. Mortar there just cracks.",
    description:
      "Not every joint in a masonry wall should be filled with mortar. Expansion and control joints, the gaps around windows and doors, and the transitions between dissimilar materials are designed to move — and they need a flexible sealant, not rigid mortar that cracks the first season. Failed, hardened, or missing sealant is a major and often-overlooked water entry point.\n\nWe remove failed sealant, properly prepare and back the joints, and install the correct flexible sealant for each location. Done right, caulking is a precise weatherproofing detail that protects the wall where rigid mortar can't.",
    scope: [
      "Expansion and control joint sealant",
      "Window and door perimeter caulking",
      "Sealant removal and replacement",
      "Dissimilar-material transition joints",
      "Backer rod installation and joint prep",
      "Commercial facade joint sealing",
    ],
    heroImage: "/images/work/commercial-glass-block-facade.webp",
    diagnostics: [
      {
        title: "Cracked or Hardened Sealant",
        description:
          "Old sealant that has hardened, cracked, or pulled away from the joint no longer keeps water out. Sealant has a service life and becomes brittle with UV and age.",
      },
      {
        title: "Mortar in a Moving Joint",
        description:
          "When an expansion or control joint was filled with rigid mortar, it cracks repeatedly because the joint is designed to move. These need to be cut out and sealed with flexible material instead.",
      },
      {
        title: "Gaps Around Windows and Doors",
        description:
          "Open or failed perimeter joints around openings are a direct water path into the wall and the interior. They're among the most common sources of window leaks.",
      },
      {
        title: "Water Entry With Sound Mortar",
        description:
          "When the brick and mortar look fine but water is still getting in, failed sealant at joints and transitions is often the culprit.",
      },
    ],
    gallery: [
      { image: "/images/work/commercial-glass-block-facade.webp", caption: "Perimeter sealant at window and glass-block openings" },
      { image: "/images/work/commercial-lintel-heads.webp", caption: "Window-perimeter joints sealed after masonry repair" },
      { image: "/images/work/commercial-window-wall-repair.webp", caption: "Expansion and control joints on a commercial elevation" },
    ],
    faqs: [
      {
        question: "What's the difference between caulking and tuckpointing?",
        answer:
          "Tuckpointing replaces the rigid mortar in standard brick joints. Caulking installs flexible sealant in joints that are meant to move — expansion and control joints, and the perimeters around windows and doors. Using the wrong one in either place leads to cracking and leaks.",
      },
      {
        question: "How long does masonry sealant last?",
        answer:
          "Quality sealant typically lasts around 10–20 years depending on the product, joint movement, and sun exposure. South- and west-facing joints and high-movement joints wear out sooner and should be checked periodically.",
      },
      {
        question: "Why is my window leaking if the brick looks fine?",
        answer:
          "Failed perimeter sealant around the window is a common cause. The brick and mortar can be sound while the flexible joint that seals the window to the masonry has hardened and cracked, letting water straight in.",
      },
      {
        question: "Can you match the sealant color?",
        answer:
          "Yes. Sealant comes in a wide range of colors and we match it to the masonry or the trim so the joint reads cleanly rather than standing out.",
      },
    ],
    keywords: [
      "masonry caulking Chicago",
      "expansion joint sealant Chicagoland",
      "masonry sealant replacement Cook County",
      "window caulking masonry Illinois",
      "control joint repair Chicago suburbs",
      "commercial caulking contractor near me",
    ],
    aiSummary:
      "Emerald Masonry LLC replaces failed expansion-joint and window-perimeter sealant across Chicagoland, sealing the moving joints where rigid mortar can't go. Family-owned, licensed and insured, led by career masons with decades of hands-on Chicagoland experience. Free on-site estimates — call (708) 288-1696.",
    materials: [
      "Polyurethane and silicone sealants rated for masonry",
      "Closed-cell backer rod for correct joint depth",
      "Color-matched sealant to brick or trim",
      "Primers for reliable adhesion",
    ],
    priceFactors: [
      "Linear footage of joints",
      "Removal of old sealant and joint prep",
      "Joint type and sealant grade",
      "Access and building height",
    ],
    comparisons: [
      {
        heading: "Caulking vs. tuckpointing",
        body:
          "Mortar belongs in standard, static brick joints; flexible sealant belongs in joints designed to move. Caulking a mortar joint or mortaring an expansion joint both fail fast — matching the material to the joint is the whole job.",
      },
    ],
    relatedServices: ["masonry-sealing", "tuckpointing", "waterproofing", "commercial"],
  },

  {
    slug: "masonry-sealing",
    title: "Masonry Sealing & Waterproofing",
    subtitle: "Breathable Penetrating Sealers",
    tagline: "Keep liquid water out while letting the wall breathe — sequence and product matter.",
    description:
      "Masonry sealing protects a sound wall from water absorption — but only when it's done in the right order with the right product. A breathable, penetrating water repellent keeps driving rain out of the brick while still letting water vapor escape. A film-forming coating does the opposite: it traps moisture inside the wall, where it freezes and causes spalling behind a sealed surface.\n\nWe seal masonry the right way: repair and repoint first so there are no open water paths, clean the surface, then apply a breathable penetrating repellent to dry masonry in the right conditions. Sealer is protection for good masonry — not a fix for a wall that's still letting water in.",
    scope: [
      "Breathable penetrating sealer application",
      "Pre-seal masonry repair and repointing",
      "Surface cleaning before sealing",
      "Parapet, sill, and horizontal-surface sealing",
      "Below-grade and at-grade waterproofing",
      "Commercial facade water-repellent application",
    ],
    heroImage: "/images/work/commercial-warehouse-tuckpointing.webp",
    diagnostics: [
      {
        title: "High Water Absorption",
        description:
          "Brick that stays dark and wet long after rain is absorbing more water than it should. A penetrating repellent on sound masonry sharply reduces that absorption.",
      },
      {
        title: "Recurring Efflorescence",
        description:
          "White salt deposits that return after cleaning mean water keeps moving through the wall. Sealing helps only after the entry points are repaired — sequence is everything.",
      },
      {
        title: "Exposed, Weather-Beaten Elevations",
        description:
          "South- and west-facing walls and parapets take the most driving rain and benefit most from a breathable repellent once they're sound.",
      },
      {
        title: "A Previously Coated, Spalling Wall",
        description:
          "Walls sealed with a film-forming coating often spall behind it because trapped moisture can't escape. These need the wrong product addressed, not more of it.",
      },
    ],
    gallery: [
      { image: "/images/work/commercial-warehouse-tuckpointing.webp", caption: "Sealer applied after the wall is repaired, not instead of it" },
      { image: "/images/work/commercial-facade-detail.webp", caption: "Breathable repellent on repointed commercial brick" },
      { image: "/images/work/commercial-corner-parapet.webp", caption: "Full-elevation treatment on a commercial building" },
    ],
    faqs: [
      {
        question: "Will sealing my brick stop all water problems?",
        answer:
          "A breathable penetrating sealer greatly reduces water absorption into sound masonry, but it's not a substitute for proper joints and brick. Sealer applied over failed mortar or active leaks doesn't work — and can make things worse by trapping water. Repair first, then seal.",
      },
      {
        question: "Why not use a waterproof coating that seals the surface?",
        answer:
          "Film-forming coatings trap moisture inside the wall. Water already in the masonry can't escape, freezes, and causes spalling behind the sealed face. Masonry has to breathe, so the correct product is a penetrating, breathable repellent.",
      },
      {
        question: "How long does masonry sealer last?",
        answer:
          "Quality penetrating sealers typically last 5–10 years depending on the product, the porosity of the masonry, and weather exposure. Parapets, horizontal surfaces, and the most exposed walls need reapplication sooner.",
      },
      {
        question: "Does sealer change how the brick looks?",
        answer:
          "Penetrating sealers absorb into the masonry and are invisible once cured — they don't change the appearance. We confirm the product and its finish with you before applying.",
      },
    ],
    keywords: [
      "masonry sealing Chicago",
      "brick waterproofing Chicagoland",
      "masonry water repellent Cook County",
      "breathable brick sealer Illinois",
      "brick sealing contractor Chicago suburbs",
      "masonry waterproofing near me",
    ],
    aiSummary:
      "Emerald Masonry LLC seals and waterproofs masonry across Chicagoland with breathable penetrating repellents — applied after repairs so water stays out while the wall still breathes. Family-owned, licensed and insured, led by career masons with decades of hands-on Chicagoland experience. Call (708) 288-1696.",
    materials: [
      "Silane/siloxane breathable penetrating water repellents",
      "Masonry-safe cleaners for surface prep",
      "Flexible sealant for control joints",
      "Replacement weep vents for cavity drainage",
    ],
    priceFactors: [
      "Square footage and number of coats",
      "Extent of repair needed before sealing",
      "Product grade selected",
      "Access and surface height",
    ],
    comparisons: [
      {
        heading: "Penetrating sealer vs. film coating",
        body:
          "A penetrating repellent keeps liquid water out while letting vapor escape — correct for brick. A film coating traps moisture and causes spalling. The product choice, and sealing only after repairs, determine whether waterproofing helps or harms.",
      },
    ],
    relatedServices: ["waterproofing", "tuckpointing", "caulking"],
  },

  {
    slug: "commercial-masonry-restoration",
    title: "Commercial Masonry Restoration",
    subtitle: "Multi-Elevation Commercial & Institutional Work",
    tagline: "Large footprints, occupied buildings, and boards that need documentation.",
    description:
      "Commercial masonry restoration is a managed project, not just a repair. Property managers, HOAs, churches, and building owners need a contractor who can assess a full building honestly, develop a phased plan that fits budget cycles, coordinate access on an occupied property, and document the work for boards and insurers. That project-management discipline is as important as the masonry itself.\n\nWe restore commercial and institutional masonry across Chicagoland — multi-elevation tuckpointing and brick replacement, parapet and lintel work, CMU repair, and waterproofing — with written scopes, phased scheduling, and before/after documentation throughout. We don't oversell scope, and we don't cut it to hit a number.",
    scope: [
      "Full-building masonry assessment and reporting",
      "Multi-elevation tuckpointing and brick replacement",
      "Parapet and lintel restoration at scale",
      "CMU block repair and replacement",
      "Phased restoration planning",
      "Insurance documentation and scopes",
    ],
    heroImage: "/images/work/commercial-corner-parapet.webp",
    diagnostics: [
      {
        title: "Deterioration Across Multiple Elevations",
        description:
          "When joint failure, spalling, and water entry appear on several faces of a building, spot repairs won't keep up. A systematic, phased restoration is more durable and predictable.",
      },
      {
        title: "Parapet and Lintel Failure at Scale",
        description:
          "Commercial buildings with many openings and long parapets often show the same failures repeated across the structure — these need to be scoped comprehensively, not one at a time.",
      },
      {
        title: "Active Water Intrusion",
        description:
          "Water entering an occupied commercial building damages interior finishes and accelerates structural decay. It's urgent regardless of budget cycles and is prioritized in the phase plan.",
      },
      {
        title: "Years of Deferred Maintenance",
        description:
          "Layered deferred maintenance — failed joints, spalling brick, failed prior patches — calls for a coordinated plan that removes the old failures before rebuilding the envelope.",
      },
    ],
    gallery: [
      { image: "/images/work/commercial-corner-parapet.webp", caption: "Multi-elevation commercial masonry restoration" },
      { image: "/images/work/industrial-facade-restoration.webp", caption: "Industrial façade restored along a service drive" },
      { image: "/images/work/commercial-parapet-coping.webp", caption: "Parapet rebuild with new coping" },
      { image: "/images/jobs/ulta-beauty-block-repair-merrillville/during-01.jpeg", caption: "CMU block repair — commercial retail, Merrillville, IN" },
    ],
    faqs: [
      {
        question: "Can the restoration be phased to fit our budget?",
        answer:
          "Yes — and for larger buildings it usually should be. We prioritize the most critical issues first (active water intrusion, structural concerns, parapets) and plan subsequent phases around budget and operations, with the full phased plan set before work starts.",
      },
      {
        question: "Do you provide written assessments for our board?",
        answer:
          "Yes. We document conditions on all elevations, photograph key failure points, and provide a written scope with prioritized recommendations — useful for board presentations, reserve planning, and insurance documentation.",
      },
      {
        question: "Can you work on an occupied building?",
        answer:
          "Yes. Restoration on occupied commercial properties requires careful staging, tenant communication, and scheduling around operations. We build a project-specific plan with the property manager covering access, noise, debris, and sequencing before work begins.",
      },
      {
        question: "Do you work with insurance on commercial claims?",
        answer:
          "Yes. We provide damage documentation, written scopes, and before/after photos in a format that supports the claims process, and we work directly with adjusters and TPAs.",
      },
    ],
    keywords: [
      "commercial masonry restoration Chicago",
      "commercial tuckpointing Chicagoland",
      "multi-elevation masonry restoration Cook County",
      "institutional masonry contractor Illinois",
      "HOA masonry restoration Chicago suburbs",
      "commercial facade restoration near me",
    ],
    aiSummary:
      "Emerald Masonry LLC restores commercial and institutional masonry across Chicagoland — multi-elevation tuckpointing, brick, parapet, lintel, and CMU work with written scopes, phased plans, and documentation for boards and insurers. Licensed, bonded, and insured; certificates of insurance, W-9 and lien waivers on request. Call (708) 288-1696.",
    materials: [
      "Commercial-grade mortar matched per elevation",
      "Replacement brick and CMU block",
      "Replacement steel lintels and shelf angles",
      "Commercial-rated sealants and water repellents",
    ],
    priceFactors: [
      "Building size, stories, and number of elevations",
      "Access (scaffolding, swing stage, boom lift)",
      "Single building vs. multi-property portfolio",
      "Phasing and documentation requirements",
    ],
    comparisons: [
      {
        heading: "Managed restoration vs. spot repair",
        body:
          "On a large building, repeated spot repairs cost more over time and never get ahead of the deterioration. A managed, phased restoration sequences the work, documents it for stakeholders, and resolves the envelope rather than chasing symptoms.",
      },
    ],
    relatedServices: ["commercial", "masonry-restoration", "parapet-wall-repair", "tuckpointing"],
  },

  {
    slug: "residential-masonry-restoration",
    title: "Residential Masonry Restoration",
    subtitle: "Whole-Home Brick & Stone Rehabilitation",
    tagline: "When a home needs more than one repair, a coordinated plan beats years of patching.",
    description:
      "Residential masonry restoration is for homes that have moved past one-off repairs — where tired mortar, spalling brick, a failing chimney, and water entry have all arrived around the same time. Rather than patching each problem in isolation, restoration assesses the whole house and addresses the brick and stone as one system, in the right order, so the home is sound and weather-tight for the long run.\n\nWe restore brick and stone homes across Chicagoland — repointing, brick replacement, chimney and lintel repair, sill and stone work, and sealing — with an honest scope and clear priorities. We treat your home's masonry the way we'd treat our own: fix the cause, match the materials, and don't oversell the scope.",
    scope: [
      "Whole-home masonry assessment",
      "Repointing and brick replacement",
      "Chimney and lintel repair",
      "Limestone sill and stone repair",
      "Water-entry correction and sealing",
      "Porch, step, and pillar restoration",
    ],
    heroImage: "/images/work/residential-porch-pillars.webp",
    diagnostics: [
      {
        title: "Multiple Problems at Once",
        description:
          "Tired mortar, a few spalled bricks, a chimney that needs work, and a damp wall — when these arrive together, a coordinated plan is more cost-effective than four separate visits.",
      },
      {
        title: "Widespread Joint Deterioration",
        description:
          "When mortar is failing across more than one elevation of the home, systematic repointing protects the brick before it starts to spall.",
      },
      {
        title: "Water Getting Inside",
        description:
          "Damp interior walls, stains near windows, or basement moisture point to masonry letting water in — restoration finds and fixes the entry points, not just the symptoms.",
      },
      {
        title: "Aging Brick or Greystone Home",
        description:
          "Older Chicago-area homes built with soft brick and lime mortar need matched, knowledgeable repair to preserve the masonry rather than damage it.",
      },
    ],
    gallery: [
      { image: "/images/work/residential-porch-pillars.webp", caption: "Brick porch pillars and limestone caps rebuilt" },
      { image: "/images/work/residential-brick-stoop-rebuild.webp", caption: "Entry stoop rebuilt with fresh matched joints" },
      { image: "/images/work/residential-chimney-rebuild.webp", caption: "Residential chimney rebuilt above the roofline" },
      { image: "/images/work/chimney-crown-rebuild.webp", caption: "New chimney crown and flashing" },
    ],
    faqs: [
      {
        question: "How is restoration different from a single repair?",
        answer:
          "A repair fixes one problem; restoration addresses the home's masonry as a system. When several issues have arrived together — joints, brick, chimney, water entry — restoration sequences them in the right order so the fixes hold, rather than patching one thing while the next fails.",
      },
      {
        question: "Do I have to do everything at once?",
        answer:
          "No. We prioritize the most urgent items — active water entry and safety issues first — and can phase the rest. You get a clear scope and priorities so you can decide what to do now and what can wait.",
      },
      {
        question: "Will the repairs match my existing brick and mortar?",
        answer:
          "Yes — matching is central to good restoration. We match brick in size, color, and texture, and mortar in strength and color, so the restored home reads as one surface rather than a set of patches.",
      },
      {
        question: "Do you work on older and historic homes?",
        answer:
          "Yes. Older homes with soft brick and lime mortar need a gentler, matched approach. We use compatible materials and methods that preserve the masonry instead of trapping water or stressing the brick.",
      },
    ],
    keywords: [
      "residential masonry restoration Chicago",
      "home masonry restoration Chicagoland",
      "brick home restoration Cook County",
      "residential tuckpointing Illinois",
      "house masonry repair Chicago suburbs",
      "residential masonry contractor near me",
    ],
    aiSummary:
      "Emerald Masonry LLC restores brick and stone homes across Chicagoland — repointing, brick replacement, chimney, lintel, and stone repair, and sealing — as one coordinated plan with matched materials. Family-owned, licensed and insured, led by career masons with decades of hands-on Chicagoland experience. Free on-site estimates — call (708) 288-1696.",
    materials: [
      "Mortar matched in strength and color to the home",
      "Matching and salvaged replacement brick",
      "Color-matched stone repair for sills and trim",
      "Breathable penetrating sealers",
    ],
    priceFactors: [
      "Number of issues and elevations involved",
      "Mix of repointing, brick, chimney, and stone work",
      "Match difficulty on older homes",
      "Access and height",
    ],
    comparisons: [
      {
        heading: "Restoration vs. patching one thing at a time",
        body:
          "Patching each problem as it appears means repeated mobilizations and a house that never quite gets ahead of its masonry. A coordinated restoration fixes the causes together, matches materials once, and leaves the home weather-tight.",
      },
    ],
    relatedServices: ["tuckpointing", "brick-repair", "chimney-repair", "masonry-restoration"],
  },

  {
    slug: "historic-masonry-restoration",
    title: "Historic Masonry Restoration",
    subtitle: "Lime Mortar & Period-Sensitive Repair",
    tagline: "Old buildings need soft mortar and a light hand — modern materials damage them.",
    description:
      "Historic masonry restoration is a different discipline. Older brick and stone were built with soft, lime-based mortar and are meant to flex and breathe. Repairing them with hard modern Portland mortar or cleaning them with high pressure does real, often irreversible damage — trapping water, transferring stress into the brick, and stripping historic surfaces. Period-sensitive work means matching the original materials and methods.\n\nWe restore historic and landmark-era masonry across Chicagoland — lime mortar repointing matched in composition and color, careful brick and stone repair, Dutchman splices, and gentle cleaning that never sandblasts. The goal is to preserve the building's fabric and character while making it sound and weather-tight.",
    scope: [
      "Lime mortar analysis and matching",
      "Period-sensitive repointing",
      "Historic brick and stone repair",
      "Dutchman stone splices",
      "Gentle, non-abrasive cleaning",
      "Landmark and greystone facade restoration",
    ],
    heroImage: "/images/work/commercial-glass-block-facade.webp",
    diagnostics: [
      {
        title: "Hard Mortar in a Soft Wall",
        description:
          "Earlier repairs done with hard Portland mortar on a soft historic wall transfer stress into the brick and trap water, causing spalling. These need to be removed and repointed with compatible lime mortar.",
      },
      {
        title: "Eroded or Sugaring Stone",
        description:
          "Historic limestone that's becoming powdery or losing its profile — often from past harsh cleaning — needs consolidation or matched repair before the loss becomes structural.",
      },
      {
        title: "Weathered Lime Mortar Joints",
        description:
          "Original lime joints eventually weather out and need repointing with mortar matched in softness and color to keep the wall working as designed.",
      },
      {
        title: "Damage From Prior Sandblasting",
        description:
          "Brick that was sandblasted in the past has lost its protective face and absorbs water rapidly. It needs gentle, protective treatment — never more abrasion.",
      },
    ],
    gallery: [
      { image: "/images/work/commercial-glass-block-facade.webp", caption: "Older commercial brick repointed with matched mortar" },
      { image: "/images/work/commercial-facade-detail.webp", caption: "Soft historic brick repointed — no sandblasting" },
      { image: "/images/work/residential-porch-pillars.webp", caption: "Greystone porch masonry restored" },
      { image: "/images/work/commercial-lintel-heads.webp", caption: "Limestone heads and sills restored" },
    ],
    faqs: [
      {
        question: "Why can't you use regular mortar on an old building?",
        answer:
          "Old brick is soft and was built with soft, lime-based mortar so the joints flex and the wall breathes. Hard modern mortar is stronger than the brick, so it transfers stress into the brick and traps water — causing the brick to crack and spall. Matching the original mortar is essential.",
      },
      {
        question: "How do you match historic mortar?",
        answer:
          "We assess the original mortar's composition (lime vs. Portland), color, and hardness, and mix a compatible replacement that matches both appearance and softness. Matching hardness matters as much as color.",
      },
      {
        question: "Can damaged historic stone be saved?",
        answer:
          "Often, yes. Eroded or cracked stone can frequently be consolidated, repaired with matched material, or spliced with a Dutchman rather than fully replaced — preserving the original fabric of the building.",
      },
      {
        question: "How should historic brick be cleaned?",
        answer:
          "Gently. Historic brick should never be sandblasted or high-pressure washed — both strip the protective face and accelerate decay. We use the lowest effective pressure and masonry-safe cleaners appropriate to the surface.",
      },
    ],
    keywords: [
      "historic masonry restoration Chicago",
      "lime mortar repointing Chicagoland",
      "historic brick restoration Cook County",
      "landmark masonry restoration Illinois",
      "greystone restoration Chicago suburbs",
      "historic tuckpointing near me",
    ],
    aiSummary:
      "Emerald Masonry LLC restores historic and landmark-era masonry across Chicagoland with lime mortar matched in composition and color, careful brick and stone repair, and gentle cleaning — never sandblasting. Family-owned, licensed and insured, led by career masons with decades of hands-on Chicagoland experience. Call (708) 288-1696.",
    materials: [
      "Lime-based mortar matched to the original",
      "Salvaged and matched historic brick",
      "Matched stone for Dutchman splices",
      "Stone consolidants and gentle cleaners",
    ],
    priceFactors: [
      "Mortar analysis and matching",
      "Extent of repointing and stone repair",
      "Match difficulty and material sourcing",
      "Access and the building's sensitivity",
    ],
    comparisons: [
      {
        heading: "Historic restoration vs. standard repair",
        body:
          "Standard repair uses modern materials and methods that damage historic masonry — hard mortar, high-pressure cleaning. Historic restoration matches the original soft mortar and uses gentle techniques, preserving the building's fabric while making it sound.",
      },
    ],
    relatedServices: ["masonry-restoration", "limestone-sill-repair", "tuckpointing"],
  },

  {
    slug: "chimney-crown-repair",
    title: "Chimney Crown Repair & Replacement",
    subtitle: "Crown Sealing, Rebuilds & Cast Crowns",
    tagline: "The crown is the roof of your chimney. When it cracks, water goes straight into the stack.",
    description:
      "The chimney crown is the sloped slab of mortar or concrete that caps the top of the brick stack and surrounds the flue liner. Its only job is to shed water away from the brickwork and off the edge of the chimney. On most Chicagoland homes, from brick bungalows to raised ranches and Georgians, the crown was originally troweled on with ordinary mortar mix, often too thin, with no overhang and no drip edge. After enough freeze-thaw winters it cracks, shrinks away from the flue tile, and starts letting water run directly down into the core of the chimney.\n\nOnce water gets past the crown it saturates the top courses of brick, freezes, and pushes mortar joints and brick faces apart from the inside. That is why a failed crown is so often the first domino in a chimney that later needs tuckpointing, brick replacement, or a partial rebuild. Catching it early is one of the most cost-effective repairs a homeowner can make.\n\nEmerald Masonry LLC repairs and replaces chimney crowns across Chicago and the suburbs. When a crown is structurally sound with only fine surface cracking, we clean it and seal the cracks with a flexible, crown-rated coating. When it is broken, loose, flat, or pulling away from the flue, we remove it down to sound brick and form a new crown with a proper slope, an overhang that throws water clear of the brick face, a drip edge underneath, and a bond break around the flue tile so the liner can expand with heat without cracking the new crown. We also check the top courses of brick and the flue tile while we are up there, because a new crown on loose brick will not last. Residential chimneys are our core work, and we handle commercial stacks and multi-flue chimneys on apartment buildings and two-flats as well.",
    scope: [
      "Crown inspection and moisture assessment",
      "Crack sealing with flexible crown coating",
      "Full crown tear-off and re-forming",
      "Formed crowns with overhang and drip edge",
      "Bond break around flue tiles",
      "Top-course brick reset and repointing",
      "Flue tile extension or replacement at the crown",
      "Multi-flue and commercial stack crowns",
    ],
    heroImage: "/images/after-chimney.jpg",
    diagnostics: [
      {
        title: "Cracks Across the Crown Surface",
        description:
          "Hairline map cracking is early wear and can often be sealed. Cracks that run edge to edge, open up in winter, or have plants or debris growing in them mean water is moving through the crown and into the stack.",
      },
      {
        title: "Crown Separating From the Flue Tile",
        description:
          "A gap between the crown and the clay flue liner is one of the most common leak points we find. It happens when the crown was bonded tight to the flue with no room for thermal movement.",
      },
      {
        title: "Flat Crown With No Overhang",
        description:
          "A crown that sits flush with the brick face lets water sheet straight down the top courses. Those bricks stay wet, and that is where spalling and open joints show up first.",
      },
      {
        title: "Spalled or Loose Top Courses",
        description:
          "Flaking brick faces, eroded joints, or bricks that move by hand directly under the crown are signs that water has already been getting in. The brick needs to be reset before a new crown goes on.",
      },
      {
        title: "Chunks of Crown on the Roof",
        description:
          "Pieces of mortar in the gutter or on the shingles below the chimney usually mean the crown is breaking apart. This is beyond sealing and needs replacement.",
      },
      {
        title: "Water Stains Around the Fireplace or Attic Chase",
        description:
          "Staining on the ceiling near the chimney, damp smells from the fireplace, or rust on the damper can come from the crown, the cap, or the flashing. We check all three so the right one gets fixed.",
      },
    ],
    gallery: [
      { image: "/images/after-chimney.jpg", caption: "Chimney top restored with a sound, water-shedding crown" },
      { image: "/images/after-chimney-2.jpg", caption: "Chimney stack repointed with the crown and top courses addressed together" },
      { image: "/images/after-residential.jpg", caption: "Residential brick home with chimney and masonry in good repair" },
    ],
    faqs: [
      {
        question: "How do I know if my chimney crown needs repair or full replacement?",
        answer:
          "If the crown is still bonded to the brick, has a reasonable slope, and only shows fine surface cracks, sealing it is usually enough. If it is broken into pieces, loose, flat, pulling away from the flue, or sitting on loose brick, it needs to be removed and re-formed. We show you photos from the roof so you can see the condition yourself.",
      },
      {
        question: "Can a cracked chimney crown cause a leak inside the house?",
        answer:
          "Yes. Water that gets through a cracked crown runs down inside the chimney structure and can show up as ceiling stains near the chimney, wet attic framing, damp firebox walls, or rust on the damper. It also saturates the brick from the inside, which leads to spalling and failed mortar over a few winters.",
      },
      {
        question: "What is the difference between a chimney crown and a chimney cap?",
        answer:
          "The crown is the masonry or concrete slab that covers the top of the brick stack around the flue. The cap is the metal cover with a screen that sits over the flue opening itself to keep out rain, animals, and debris. A chimney usually needs both, and they protect different things.",
      },
      {
        question: "How long does a properly built chimney crown last?",
        answer:
          "A crown that is formed with the right thickness, slope, overhang, drip edge, and a bond break at the flue will typically outlast a thin troweled mortar crown by many years. Lifespan depends on exposure, the condition of the brick underneath, and whether it is kept sealed, so we give you an honest expectation for your specific chimney.",
      },
      {
        question: "Is crown sealant a real fix or just a temporary patch?",
        answer:
          "On a sound crown with fine cracks, a quality flexible crown coating is a legitimate repair that keeps water out and slows further cracking. On a crown that is broken, loose, or badly built, coating only delays the inevitable. We will tell you which situation you are in rather than selling a coating that will not hold.",
      },
      {
        question: "Can chimney crown work be done in the winter in Chicago?",
        answer:
          "Crown work needs cement-based material to cure above freezing, so most crowns are scheduled spring through fall. When a crown is actively leaking in winter, we can sometimes install temporary protection and schedule the permanent repair for the first workable weather window.",
      },
      {
        question: "Do you need to rebuild the top of the chimney to replace the crown?",
        answer:
          "Not always. If the top courses of brick are solid, the new crown goes right on them. If those bricks are loose or spalled from years of water, we reset or replace them first, which is sometimes called a partial rebuild. We confirm this during the inspection before quoting.",
      },
    ],
    keywords: [
      "chimney crown repair Chicago",
      "chimney crown replacement Chicagoland",
      "cracked chimney crown repair",
      "chimney crown contractor near me",
      "chimney crown sealing Cook County",
      "chimney crown rebuild Palos Heights",
      "concrete chimney crown southwest suburbs",
      "chimney crown leaking",
      "chimney crown vs chimney cap",
      "chimney crown overhang drip edge",
      "chimney top repair Chicago suburbs",
      "chimney masonry contractor Chicago",
      "bungalow chimney crown repair",
      "chimney crown separating from flue",
      "chimney leak repair Will County",
      "chimney crown coating",
      "chimney repair near me",
      "residential chimney crown Illinois",
    ],
    aiSummary:
      "Emerald Masonry LLC repairs and replaces chimney crowns across Chicagoland, sealing sound crowns and re-forming failed ones with proper slope, overhang, drip edge, and a flue bond break. Licensed, bonded and insured, led by career masons with decades of hands-on Chicagoland experience. Free estimates — call (708) 288-1696.",
    materials: [
      "Crown-rated concrete or high-strength crown mix",
      "Flexible elastomeric crown sealant for sound crowns",
      "Bond-break material around flue tiles",
      "Forming lumber for overhang and drip-edge profile",
      "Matched brick and mortar for top-course resets",
      "Clay flue tile sections when the liner extension is damaged",
    ],
    priceFactors: [
      "Seal-only repair vs. full tear-off and re-forming",
      "Size of the chimney and number of flues",
      "Roof pitch, height, and the access or roof protection needed",
      "Condition of the top courses of brick under the crown",
      "Whether the flue tile extension needs repair",
      "Combining crown work with cap, flashing, or tuckpointing",
    ],
    comparisons: [
      {
        heading: "Sealing a crown vs. replacing it",
        body:
          "Sealing makes sense when the crown is still solid, bonded, and sloped, with only fine cracks. Replacement is the right call when the crown is broken, loose, flat, too thin, or sitting on deteriorated brick. Coating a failed crown wastes the money spent on the coating.",
      },
      {
        heading: "Formed crown vs. troweled mortar crown",
        body:
          "A troweled mortar crown is quick and common but is usually thin, has no overhang, and cracks early. A formed crown is cast thicker with an overhang and drip edge that throws water clear of the brick, plus a bond break at the flue, so it resists cracking and protects the stack below it much better.",
      },
      {
        heading: "Crown repair vs. full chimney repair",
        body:
          "If water damage is limited to the crown, crown work alone solves it. If the stack also has open joints, spalled brick, or failing flashing, it is more economical to handle everything in a single mobilization through our broader chimney repair service.",
      },
    ],
    relatedServices: ["chimney-repair", "chimney-cap-repair", "chimney-flashing-repair", "tuckpointing", "brick-replacement"],
  },

  {
    slug: "chimney-flashing-repair",
    title: "Chimney Flashing Repair",
    subtitle: "Step, Counter & Cricket Flashing at the Roofline",
    tagline: "Most chimney leaks start where brick meets roof. That joint is the flashing.",
    description:
      "Chimney flashing is the metal that seals the joint between the brick chimney and the roof. Because brick and roofing move differently, that seam cannot simply be caulked shut. Proper flashing uses two layers: step flashing woven into the shingles and turned up against the brick, and counter flashing set into a sawn mortar joint and folded down over the step pieces. Water hitting the chimney runs down the brick, over the counter flashing, onto the step flashing, and out onto the shingles. Wide chimneys also need a cricket, a small peaked saddle on the uphill side that splits water around the stack instead of letting it pool against the brick.\n\nOn many Chicagoland homes the flashing was never done this way. We regularly find flashing tucked behind a bead of roofing tar, face-nailed to the brick, or held on with caulk that dried out years ago. Counter flashing that was set into a joint can also work loose when the mortar in that reglet joint fails. The result is water running behind the metal, into the roof deck and attic, and sometimes down the inside of the chimney chase to ceilings and walls near the fireplace.\n\nEmerald Masonry LLC handles the masonry side of chimney flashing: cutting proper reglets into the mortar joints, setting and sealing counter flashing, repointing the joints around it, and coordinating or replacing step flashing and crickets as needed. Because we are masons, we can also repair the loose brick and failed joints that are often the real reason the flashing let go. We work on bungalows, raised ranches, two-flats, Georgians and larger homes across the suburbs, and on commercial roofs where masonry stacks or walls meet a membrane roof.",
    scope: [
      "Leak diagnosis at the chimney-to-roof joint",
      "New counter flashing set into sawn reglets",
      "Step flashing replacement and reintegration",
      "Cricket (saddle) installation on wide chimneys",
      "Repointing of reglet and roofline joints",
      "Removal of tar and caulk patch repairs",
      "Masonry repair at the base of the chimney",
      "Commercial stack and wall flashing at membrane roofs",
    ],
    heroImage: "/images/after-chimney-2.jpg",
    diagnostics: [
      {
        title: "Tar or Caulk Smeared at the Roofline",
        description:
          "Thick black tar or caulk along the base of the chimney usually means someone has been patching a leak rather than fixing the flashing. It traps water, cracks in the sun, and hides the real failure.",
      },
      {
        title: "Counter Flashing Pulling Out of the Brick",
        description:
          "If the top edge of the metal is lifting away from the chimney, the mortar or sealant holding it in the reglet has failed. Water can run straight behind the flashing.",
      },
      {
        title: "Water Stains on the Ceiling Near the Chimney",
        description:
          "A ceiling stain on the side of the room closest to the chimney, especially after wind-driven rain, points to the flashing or the brick just above it.",
      },
      {
        title: "Wet or Rotted Roof Deck in the Attic",
        description:
          "Dark staining, soft sheathing, or wet insulation around the chimney chase in the attic shows water has been entering at the roofline for some time.",
      },
      {
        title: "Debris and Ice Building Up Behind the Chimney",
        description:
          "Leaves, granules, or ice dams collecting on the uphill side of a wide chimney mean there is no cricket to divert water, and that side is taking the worst of it.",
      },
      {
        title: "Open Mortar Joints Above the Flashing",
        description:
          "Even perfect flashing will leak if the brick above it is soaking up water through failed joints. Water travels down inside the brick and exits behind the metal.",
      },
    ],
    gallery: [
      { image: "/images/after-chimney-2.jpg", caption: "Chimney masonry repaired and resealed at the roofline" },
      { image: "/images/after-chimney.jpg", caption: "Restored chimney with sound joints above the flashing line" },
      { image: "/images/after-residential-2.jpg", caption: "Residential brick home with roofline masonry in good repair" },
    ],
    faqs: [
      {
        question: "Why does my chimney leak only when it rains hard or the wind blows?",
        answer:
          "Wind-driven rain pushes water against the chimney and up under any loose edge. That pattern usually points to counter flashing that has pulled away from the brick, missing step flashing, or open mortar joints just above the flashing line. Light rain may run off fine while heavy rain finds the gap.",
      },
      {
        question: "Can chimney flashing just be resealed with caulk?",
        answer:
          "Caulk can buy a short amount of time, but it is not a lasting fix. Sealant along the top of properly set counter flashing is normal; sealant used in place of proper flashing is not. Tar and caulk dry out, crack, and often trap water. The lasting repair is counter flashing set into a reglet cut into the mortar joint.",
      },
      {
        question: "Who should fix chimney flashing, a roofer or a mason?",
        answer:
          "Both trades touch it. Roofers typically handle step flashing woven into the shingles. The counter flashing is set into the brick, and the joints around it are masonry work. Because many flashing leaks are caused by failed brick and mortar, having a mason assess the chimney first avoids replacing metal that was not the actual problem.",
      },
      {
        question: "What is a chimney cricket and do I need one?",
        answer:
          "A cricket is a small peaked saddle built on the uphill side of the chimney so water and snow are split around it instead of piling up against the brick. Wider chimneys benefit most. If your chimney is wide and you see debris or ice collecting behind it, a cricket is worth discussing.",
      },
      {
        question: "Should I replace the flashing when I replace my roof?",
        answer:
          "It is a good time to do it, since the shingles around the chimney are already off. If the counter flashing is in good shape and properly set, it can sometimes stay. If it is face-nailed, caulked on, or the mortar around it is failing, replacing it with the roof avoids tearing into new shingles later.",
      },
      {
        question: "How can I tell whether the leak is the flashing, the crown, or the cap?",
        answer:
          "Location and timing help. Stains near the base of the chimney or on the attic deck suggest flashing. Water in the firebox or on the damper suggests the crown, cap, or liner. Often more than one is failing. We inspect from the roof and the attic so the repair targets the actual source.",
      },
      {
        question: "Do you repair flashing on commercial buildings?",
        answer:
          "Yes. We repair the masonry side of flashing where brick stacks, parapets, and walls meet flat or membrane roofs on commercial and multi-unit buildings, including cutting reglets and setting counter flashing, and we coordinate with the roofing contractor where membrane work is involved.",
      },
    ],
    keywords: [
      "chimney flashing repair Chicago",
      "chimney flashing leak repair Chicagoland",
      "chimney counter flashing replacement",
      "chimney step flashing repair",
      "chimney leaking at roofline",
      "chimney cricket installation Chicago suburbs",
      "chimney flashing contractor near me",
      "reglet counter flashing masonry",
      "chimney leak repair Cook County",
      "chimney flashing Palos Heights",
      "chimney flashing southwest suburbs",
      "roof leak around chimney",
      "chimney flashing vs caulk",
      "chimney masonry repair near me",
      "chimney flashing replacement Will County",
      "commercial roof flashing masonry",
      "ceiling stain near chimney",
    ],
    aiSummary:
      "Emerald Masonry LLC repairs chimney flashing across Chicagoland, cutting reglets, setting new counter flashing, reintegrating step flashing, adding crickets, and repointing the brick that often causes flashing leaks. Licensed, bonded and insured, led by career masons with decades of hands-on Chicagoland experience. Free estimates — call (708) 288-1696.",
    materials: [
      "Aluminum, galvanized, or copper counter flashing",
      "Step flashing sized to the roofing",
      "Masonry-rated sealant for reglet joints",
      "Matched mortar for repointing around the flashing",
      "Sheet metal or framed crickets as needed",
      "Ice and water underlayment at the chimney base",
    ],
    priceFactors: [
      "Counter flashing only vs. full step and counter replacement",
      "Chimney width and whether a cricket is needed",
      "Roof pitch, height, and roof-protection requirements",
      "Flashing metal selected (aluminum, galvanized, copper)",
      "Amount of masonry repair needed above the flashing",
      "Coordination with a roofing replacement in progress",
    ],
    comparisons: [
      {
        heading: "Reglet counter flashing vs. surface-mounted flashing",
        body:
          "Surface-mounted flashing is screwed or nailed to the brick face and depends entirely on caulk along the top edge. Reglet counter flashing is set into a sawn mortar joint, so water running down the brick passes over it. Reglet flashing is the durable choice on masonry.",
      },
      {
        heading: "Flashing repair vs. chimney masonry repair",
        body:
          "If the brick and joints above the roofline are solid, new flashing alone stops the leak. If those joints are open or the brick is spalled, water will keep getting in behind new metal, so the masonry needs to be repaired at the same time.",
      },
      {
        heading: "Tar patch vs. proper flashing",
        body:
          "A tar or caulk patch is fast and cheap but usually lasts a season or two and can hide rot underneath. Proper flashing costs more up front but is built to shed water for the life of the roof.",
      },
    ],
    relatedServices: ["chimney-repair", "chimney-crown-repair", "chimney-cap-repair", "tuckpointing", "parapet-wall-repair", "caulking"],
  },

  {
    slug: "chimney-cap-repair",
    title: "Chimney Cap Installation & Repair",
    subtitle: "Flue Caps, Multi-Flue Covers & Animal Screens",
    tagline: "A small piece of metal that keeps rain, animals, and debris out of your flue.",
    description:
      "A chimney cap is the metal cover that sits over the flue opening at the top of the chimney. It has a solid top that keeps rain and snow from falling straight down the flue, and a mesh screen around the sides that keeps out birds, squirrels, raccoons, leaves, and sparks. Single-flue caps clamp or screw onto the clay flue tile. Multi-flue caps, sometimes called top-mount caps, cover the whole crown and every flue under it.\n\nWithout a cap, every rainstorm sends water straight down the flue. That water rusts dampers and fireplace components, soaks the smoke chamber, wets the inside of the brick, and can stain the exterior with rust or white efflorescence. Open flues are also a common entry point for animals nesting in the chimney, which creates blockages and odors. Caps that are rusted through, bent by wind, missing screens, or sized wrong for the flue cause the same problems.\n\nEmerald Masonry LLC installs and replaces chimney caps on homes across Chicago and the suburbs, from single-flue bungalow chimneys to multi-flue chimneys on two-flats, Georgians and larger homes. We measure each flue, select a cap that fits properly, and secure it so it stays on in high wind. Because a cap rests on the flue tile or crown, we also check those surfaces; a new cap fastened to a cracked crown or loose flue tile will not hold, and we will tell you if the crown needs work first. We do not service gas appliance venting or perform flue liner inspections; we handle the masonry and the cap, and recommend a certified chimney sweep for interior flue evaluation when it is needed.",
    scope: [
      "Single-flue cap installation",
      "Multi-flue top-mount caps",
      "Replacement of rusted or damaged caps",
      "Animal and spark screen replacement",
      "Stainless steel and copper cap options",
      "Flue tile measurement and fit",
      "Crown and flue tile check before installation",
      "Caps on multi-unit and light commercial chimneys",
    ],
    heroImage: "/images/after-chimney.jpg",
    diagnostics: [
      {
        title: "No Cap on the Flue",
        description:
          "An open flue lets rain fall straight into the chimney. If you can see the flue tile from the street with nothing over it, the chimney is taking water every time it rains.",
      },
      {
        title: "Rust Streaks on the Chimney Brick",
        description:
          "Orange or brown streaks running down the brick often come from a rusting galvanized cap or rusting components inside the flue. A stainless or copper cap stops the source.",
      },
      {
        title: "Animals in the Chimney",
        description:
          "Scratching, chirping, or odors from the fireplace mean something has gotten into the flue. A missing or torn screen is the usual entry point.",
      },
      {
        title: "Cap Loose, Tilted, or Blown Off",
        description:
          "Caps fastened to cracked flue tile or with corroded clamps can loosen in wind. A cap lying on the roof or sitting crooked on the flue needs to be reset or replaced.",
      },
      {
        title: "Water or Rust in the Firebox",
        description:
          "Rust on the damper, wet ash, or puddles in the firebox after rain often trace back to a missing or failed cap, though the crown or flashing can also be involved.",
      },
      {
        title: "Clogged or Crushed Screen",
        description:
          "Screens packed with leaves or creosote, or crushed by debris, can restrict airflow. A damaged screen should be replaced rather than left in place.",
      },
      {
        title: "Cracked or Short Flue Tile",
        description:
          "A single-flue cap needs a solid flue tile extension to clamp onto. If the tile is cracked, loose in the crown, or barely sticks up above it, the cap will not stay secure and the tile or mounting method needs to change.",
      },
    ],
    gallery: [
      { image: "/images/after-chimney.jpg", caption: "Chimney top protected and restored" },
      { image: "/images/after-chimney-2.jpg", caption: "Chimney masonry restored with the top of the stack protected from weather" },
      { image: "/images/after-residential-3.jpg", caption: "Residential brick home with chimney in good repair" },
    ],
    faqs: [
      {
        question: "Do I really need a chimney cap?",
        answer:
          "For most masonry chimneys, yes. A cap keeps rain from falling down the flue and keeps animals and debris out. It is one of the least expensive ways to protect the inside of a chimney and the fireplace below it.",
      },
      {
        question: "What kind of chimney cap lasts longest?",
        answer:
          "Stainless steel and copper caps resist rust and generally last far longer than painted or galvanized steel caps, which can rust through and stain the brick. We will recommend the material that makes sense for your chimney and budget.",
      },
      {
        question: "What is the difference between a single-flue cap and a multi-flue cap?",
        answer:
          "A single-flue cap fits over one flue tile. A multi-flue cap is a larger cover that mounts to the crown and protects all the flues at once. Chimneys with two or more flues, or flue tiles too short or damaged to hold a clamp, are often better served by a multi-flue cap.",
      },
      {
        question: "Can a chimney cap stop my chimney from leaking?",
        answer:
          "It stops water entering through the flue opening. It will not stop leaks from a cracked crown, failed flashing, or open mortar joints. If you have a leak, we check all of those so the cap is not the only thing fixed when something else is also failing.",
      },
      {
        question: "How do I keep birds and squirrels out of my chimney?",
        answer:
          "A properly sized cap with an intact mesh screen is the standard solution. If an animal is already inside, have it removed first, then cap the chimney so it cannot return.",
      },
      {
        question: "Does Emerald Masonry clean chimneys or inspect flue liners?",
        answer:
          "No. We handle the masonry and the cap. For flue cleaning, liner inspections, and appliance venting questions, we recommend a certified chimney sweep. If the sweep finds masonry problems, we can take care of those.",
      },
      {
        question: "Will a chimney cap affect how my fireplace drafts?",
        answer:
          "A correctly sized cap with an open screen should not restrict draft in normal use. Problems usually come from caps that are too small for the flue, set too low over the tile, or have screens clogged with debris. We size the cap to the flue and leave proper clearance above the opening.",
      },
      {
        question: "Why did my chimney cap blow off, and can it be reattached?",
        answer:
          "Caps usually come off because the clamps corroded, the screws loosened, or the flue tile they were attached to cracked. If the cap is undamaged and the flue tile is sound, it can sometimes be reset with new stainless fasteners. If the tile is cracked or the cap is rusted, we replace it or switch to a crown-mounted multi-flue cap.",
      },
    ],
    keywords: [
      "chimney cap installation Chicago",
      "chimney cap replacement Chicagoland",
      "chimney cap repair near me",
      "multi-flue chimney cap",
      "stainless steel chimney cap Chicago suburbs",
      "copper chimney cap installation",
      "chimney animal screen",
      "keep animals out of chimney",
      "rain in fireplace fix",
      "chimney cap Cook County",
      "chimney cap Palos Heights",
      "chimney cap southwest suburbs",
      "rust stains on chimney brick",
      "chimney cap vs chimney crown",
      "chimney top repair near me",
      "chimney cap Will County",
    ],
    aiSummary:
      "Emerald Masonry LLC installs and replaces chimney caps across Chicagoland, including single-flue and multi-flue stainless or copper caps with animal screens, and checks the crown and flue tile first so the cap stays secure. Licensed, bonded and insured, led by career masons with decades of experience. Free estimates — call (708) 288-1696.",
    materials: [
      "Stainless steel single-flue caps",
      "Stainless or copper multi-flue top-mount caps",
      "Stainless mesh animal and spark screens",
      "Stainless fasteners and clamps",
      "Masonry anchors for crown-mounted caps",
    ],
    priceFactors: [
      "Single-flue vs. multi-flue cap",
      "Cap material (stainless steel or copper)",
      "Flue size and whether a custom size is needed",
      "Roof pitch, height, and access",
      "Condition of the crown and flue tile the cap mounts to",
      "Combining cap installation with crown or chimney repair",
    ],
    comparisons: [
      {
        heading: "Chimney cap vs. chimney crown",
        body:
          "The cap covers the flue opening and keeps rain and animals out of the flue. The crown is the masonry slab covering the top of the brick around the flue. Both are needed, and a cap cannot make up for a cracked crown.",
      },
      {
        heading: "Single-flue cap vs. multi-flue cap",
        body:
          "Single-flue caps are smaller and fit one flue tile. Multi-flue caps cover the whole top of the chimney, protect every flue at once, and also shield the crown from direct rain. On chimneys with several flues or damaged flue tile extensions, multi-flue caps are often the better choice.",
      },
      {
        heading: "Stainless or copper vs. galvanized",
        body:
          "Galvanized caps cost less but tend to rust and can stain brick. Stainless and copper cost more and last far longer, which usually makes them the better long-term value.",
      },
      {
        heading: "Cap now vs. cap with a crown repair",
        body:
          "If the crown and flue tile are solid, a cap can go on right away. If the crown is cracked or the flue tile is loose, it is better to repair the crown first and install the cap at the same time, so the cap is anchored to sound material and the roof is only accessed once.",
      },
    ],
    relatedServices: ["chimney-repair", "chimney-crown-repair", "chimney-flashing-repair", "masonry-sealing"],
  },

  {
    slug: "loose-brick-repair",
    title: "Loose Brick Repair",
    subtitle: "Resetting Loose, Shifting & Missing Brick",
    tagline: "A brick that moves by hand is a brick that is no longer part of the wall.",
    description:
      "Loose brick is brick that has lost its bond with the mortar around it. You may notice a brick that rocks when pushed, a step that shifts underfoot, a row of brick sliding off the top of a wall, or a gap where a brick has already fallen out. On Chicagoland homes we see it most on chimney tops, porch and stoop steps, brick piers and columns, garden and retaining walls, window sills, and the corners and top courses of exterior walls.\n\nThe cause is almost always water and freeze-thaw. Water gets into failed mortar joints, freezes, expands, and breaks the bond a little more each winter until the brick is held in place only by gravity. Other causes include rusting steel lintels pushing brick out over windows, settlement, tree roots, snow-plow and shovel impacts, and earlier repairs done with a smear of mortar instead of a proper reset. Loose brick on a chimney or on the edge of a step is also a safety issue, because it can fall or give way.\n\nEmerald Masonry LLC removes loose brick carefully, cleans every old mortar bed down to sound material, and resets each brick in fresh, matched mortar so it is fully bonded on all sides. Sound bricks are cleaned and reused so the repair blends in; cracked or spalled ones are replaced with the closest available match. Just as important, we find out why the brick came loose and fix that too, whether it is open joints above, a failed crown or cap, missing flashing, or a rusting lintel. Homeowners with brick bungalows, raised ranches, two-flats and Georgians make up most of this work, and we also reset loose brick on storefronts, multi-unit buildings and other commercial properties.",
    scope: [
      "Removal and reset of loose brick",
      "Chimney top and crown-course brick resets",
      "Porch step, stoop, and landing brick",
      "Brick pier, column, and pillar resets",
      "Garden wall and planter cap brick",
      "Window sill and rowlock brick",
      "Replacement of cracked or spalled units",
      "Correcting the cause: joints, flashing, lintels",
    ],
    heroImage: "/images/after-brick-repair.jpg",
    diagnostics: [
      {
        title: "Brick That Moves When Pushed",
        description:
          "If a brick rocks or shifts by hand, the mortar around it has failed completely. Nearby bricks are usually close behind.",
      },
      {
        title: "Loose Brick at the Top of the Chimney",
        description:
          "The top courses of a chimney take the most water. Loose brick there is a falling hazard and often points to a failed crown or cap.",
      },
      {
        title: "Shifting Steps and Stoops",
        description:
          "Brick treads and risers that rock underfoot or have open gaps are a trip hazard and let water into the step core, which speeds up the damage.",
      },
      {
        title: "Brick Pushed Out Over Windows or Doors",
        description:
          "Brick bulging or loosening directly above an opening often means a rusting steel lintel is expanding and pushing the masonry out. The lintel must be addressed along with the brick.",
      },
      {
        title: "Missing Brick or Gaps in a Wall",
        description:
          "A gap where a brick has already fallen out exposes the wall interior to water and pests. It should be filled with a properly bonded matching brick, not left open.",
      },
      {
        title: "Loose Caps on Walls and Piers",
        description:
          "Cap bricks and coping on garden walls, porch walls, and piers often loosen first because they are exposed on top and on both sides.",
      },
      {
        title: "Bulging or Leaning Sections",
        description:
          "When a group of bricks bulges out or leans rather than one brick rocking, the outer layer may be separating from the wall behind it. That calls for a closer look and often a section rebuild with new ties.",
      },
    ],
    gallery: [
      { image: "/images/after-brick-repair.jpg", caption: "Loose and damaged brick reset in matched mortar" },
      { image: "/images/after-chimney.jpg", caption: "Chimney top brick reset and repointed" },
      { image: "/images/after-residential.jpg", caption: "Residential brick exterior after masonry repair" },
      { image: "/images/after-residential-2.jpg", caption: "Brick home with porch and wall masonry restored" },
    ],
    faqs: [
      {
        question: "Is a loose brick dangerous?",
        answer:
          "It can be. A loose brick at the top of a chimney or on a high wall can fall, and loose brick on steps can shift underfoot. Even where it is not an immediate hazard, a loose brick lets water into the wall and the damage spreads. It is worth having looked at promptly.",
      },
      {
        question: "Can I just glue a loose brick back in place with construction adhesive?",
        answer:
          "We do not recommend it. Adhesive does not seal the joint against water, does not match the wall, and makes a proper repair harder later because it has to be ground off. A loose brick should be removed, the old mortar cleaned out, and the brick reset in fresh matched mortar.",
      },
      {
        question: "Why do bricks keep coming loose in the same spot?",
        answer:
          "Because the cause was never fixed. Repeated loosening usually comes from water entering above that spot, through a failed crown, missing flashing, open joints, or a rusting lintel. Resetting the brick without fixing the water source just restarts the clock.",
      },
      {
        question: "Can you reuse my original bricks so the repair does not show?",
        answer:
          "When the original bricks are sound, yes. We clean and reuse them, which gives the best match. Any brick that is cracked or spalled gets replaced with the closest available match in size, color, and texture.",
      },
      {
        question: "What is the difference between loose brick repair and tuckpointing?",
        answer:
          "Tuckpointing replaces the outer depth of the mortar joints while the bricks stay in place. Loose brick repair takes the brick out entirely and resets it in a full bed of new mortar. Many walls need both, with loose bricks reset and the surrounding joints repointed.",
      },
      {
        question: "How quickly can loose brick on a chimney or step be repaired?",
        answer:
          "Small resets are often quick jobs once scheduled, weather permitting, since mortar needs temperatures above freezing to cure. If there is an immediate safety concern, tell us when you call and we will prioritize it.",
      },
      {
        question: "Do you repair loose brick on commercial buildings?",
        answer:
          "Yes. We reset loose brick on storefronts, apartment buildings, and other commercial properties, including parapets and upper elevations with the appropriate access equipment.",
      },
      {
        question: "Should I remove a loose brick myself before it falls?",
        answer:
          "If a brick is at real risk of falling onto a walkway or driveway, it is reasonable to carefully remove it and keep it, since we can often reuse it. Do not pry at neighboring bricks or work from a roof or ladder you are not comfortable on. Keep the area below a loose chimney clear and call us to have it reset properly.",
      },
    ],
    keywords: [
      "loose brick repair Chicago",
      "loose brick repair near me",
      "reset loose bricks Chicagoland",
      "loose chimney brick repair",
      "loose brick steps repair",
      "brick falling out of wall",
      "loose brick porch repair Chicago suburbs",
      "brick pier repair",
      "loose brick on chimney top",
      "brick mason Palos Heights",
      "loose brick repair Cook County",
      "loose brick southwest suburbs",
      "missing brick replacement",
      "brick wall cap repair",
      "brick stoop repair Chicago",
      "loose brick above window",
      "brick repair contractor Will County",
      "commercial brick repair Chicagoland",
    ],
    aiSummary:
      "Emerald Masonry LLC repairs loose brick across Chicagoland, removing and resetting loose units on chimneys, steps, piers, and walls in fresh matched mortar and fixing the water or lintel problem that loosened them. Licensed, bonded and insured, led by career masons with decades of experience. Free estimates — call (708) 288-1696.",
    materials: [
      "Type N or Type S mortar matched to the existing wall",
      "Lime-based mortar for older, softer brick",
      "Salvaged original brick, cleaned and reused",
      "Closest-match replacement brick for damaged units",
      "Color-matched mortar pigments",
      "Masonry ties where a brick wythe has separated",
    ],
    priceFactors: [
      "Number of loose bricks and how spread out they are",
      "Location (chimney top, steps, wall, pier) and access",
      "Whether original brick can be reused or needs matching",
      "Mortar color and hardness matching",
      "Underlying cause that also needs repair",
      "Combining resets with surrounding tuckpointing",
    ],
    comparisons: [
      {
        heading: "Resetting brick vs. replacing brick",
        body:
          "If the brick itself is intact and only the mortar failed, resetting it reuses the original and blends perfectly. If the brick is cracked, spalled, or crumbling, it needs to be replaced with a matching unit instead of reset.",
      },
      {
        heading: "Loose brick repair vs. a partial rebuild",
        body:
          "A few scattered loose bricks are reset individually. When whole sections are loose, bulging, or leaning, such as the top several courses of a chimney or a failing pier, it is more reliable to take that section down and rebuild it.",
      },
      {
        heading: "Professional reset vs. DIY adhesive",
        body:
          "Adhesive holds a brick in place for a while but does not seal the joint or match the wall, and it complicates a proper repair later. A mortar reset restores the bond and the weather seal.",
      },
      {
        heading: "Fixing the brick vs. fixing the cause",
        body:
          "Resetting loose brick restores the wall, but if water is still entering from a failed crown, open joints above, or a rusting lintel, the same area will loosen again. A lasting repair addresses both the brick and the source of the problem.",
      },
    ],
    relatedServices: ["brick-repair", "brick-replacement", "tuckpointing", "chimney-repair", "lintel-repair"],
  },

  {
    slug: "spot-tuckpointing",
    title: "Spot Tuckpointing",
    subtitle: "Targeted Repointing Where the Wall Needs It",
    tagline: "Not every wall needs a full repoint. Fix the failing areas before they spread.",
    description:
      "Spot tuckpointing means repointing only the areas of a wall where the mortar has failed, instead of the entire building. Mortar rarely wears out evenly. On a typical Chicagoland home the worst joints are where water concentrates: under gutters and downspouts, around window sills and openings, at corners, along the top of foundation walls, on the windward side of the house, and on chimneys. The rest of the wall may still have years of good life left.\n\nDone right, spot tuckpointing lets a homeowner deal with the joints that are actually letting water in now, at a fraction of the scope of a whole-house job, and plan the rest of the masonry over time. Done wrong, it leaves blotchy patches of mismatched mortar or thin skim coats over loose joints that fail within a season or two.\n\nEmerald Masonry LLC approaches spot tuckpointing the same way we approach full repointing. We grind each failing joint out to a sufficient depth for the new mortar to bond properly, clean out the dust, and pack new mortar in layers. We match the existing mortar's color, texture, and hardness as closely as possible and tool the joints to match the existing profile so the repair blends in. We also mark out the repair zones with you beforehand, so you know exactly which areas are included, and we will tell you honestly if the wall is far enough gone that spot work no longer makes sense. Most of this work is on brick bungalows, raised ranches, two-flats and Georgians, and we also handle targeted repointing on commercial and multi-unit elevations.",
    scope: [
      "Assessment and marking of failing joint areas",
      "Repointing under gutters and downspouts",
      "Repointing around windows, doors, and sills",
      "Corner and pier repointing",
      "Chimney spot tuckpointing",
      "Foundation-line and grade-level joints",
      "Mortar color, texture, and profile matching",
      "Targeted repointing on commercial elevations",
    ],
    heroImage: "/images/after-residential.jpg",
    diagnostics: [
      {
        title: "Failing Joints Concentrated in One Area",
        description:
          "When the mortar is recessed or crumbling in a few zones but tight everywhere else, spot tuckpointing is usually the right scope.",
      },
      {
        title: "Erosion Below Gutters and Downspouts",
        description:
          "Overflowing gutters and short downspouts soak the same patch of wall every storm. Those joints often fail years before the rest of the wall.",
      },
      {
        title: "Open Joints Around Windows",
        description:
          "Joints at the corners of window openings and under sills take concentrated runoff and movement. Open joints here often lead to interior leaks around the frame.",
      },
      {
        title: "Weathered Windward Elevation",
        description:
          "One side of the house taking the brunt of wind-driven rain may need repointing while the sheltered sides do not.",
      },
      {
        title: "Mortar Crumbling at Grade",
        description:
          "Joints near the ground take splash-back, snow, and salt. Repointing these before they let water into the foundation wall is a smart, contained repair.",
      },
      {
        title: "Earlier Patches Failing",
        description:
          "Skim-coated or smeared joints from past quick fixes often peel away. Those areas need to be ground out and properly repointed.",
      },
      {
        title: "Joints Failing Above Steel Lintels",
        description:
          "Cracked or open joints right above a window or garage door can be a sign of a rusting lintel. Spot tuckpointing there only holds if the lintel is sound, so we check it before quoting.",
      },
    ],
    gallery: [
      { image: "/images/after-residential.jpg", caption: "Residential brick with failing joints repointed and blended" },
      { image: "/images/after-residential-3.jpg", caption: "Targeted repointing on a residential elevation" },
      { image: "/images/after-chimney-2.jpg", caption: "Chimney joints repointed where weather exposure was worst" },
      { image: "/images/after-commercial.jpg", caption: "Repointed commercial brick elevation" },
    ],
    faqs: [
      {
        question: "Can I just tuckpoint part of my house instead of the whole thing?",
        answer:
          "Often, yes. If the failing mortar is concentrated in a few areas, spot tuckpointing those areas is a legitimate, cost-effective repair. If the mortar is failing across most of the wall, spot work becomes a series of patches and a full repoint is usually the better value.",
      },
      {
        question: "Will spot tuckpointing stand out from the rest of the wall?",
        answer:
          "Some difference is normal at first, since new mortar is cleaner than mortar that has weathered for decades. We match color, sand texture, and joint profile as closely as possible, and the repair typically blends further as it weathers. Careful matching is what separates good spot work from obvious patches.",
      },
      {
        question: "How do you decide which areas need spot tuckpointing?",
        answer:
          "We probe joints, look for recessed, cracked, or crumbling mortar, and check where water concentrates, such as under gutters and around windows. We mark the repair zones and walk them with you so the scope is clear before work starts.",
      },
      {
        question: "Is spot tuckpointing a temporary fix?",
        answer:
          "Not when it is done properly. Joints that are ground out to sound depth and repointed with matched mortar are a permanent repair for those joints. What spot tuckpointing does not do is renew the joints we did not touch, so the rest of the wall will need attention in time.",
      },
      {
        question: "Should I fix my gutters before spot tuckpointing?",
        answer:
          "Yes, if they are overflowing onto the brick. Concentrated runoff is a leading cause of localized mortar failure. Repointing below a gutter that still dumps water on the wall shortens the life of the repair.",
      },
      {
        question: "Can spot tuckpointing be done on a chimney?",
        answer:
          "Yes. Chimneys often have localized joint failure at the top courses and on the weather side. Spot tuckpointing those areas, along with checking the crown and cap, is a common and sensible repair.",
      },
      {
        question: "Does spot tuckpointing make sense on a commercial building?",
        answer:
          "It can, especially for property managers handling one problem elevation, a parapet, or the area around a leaking window ahead of a planned full repoint. We document the repaired zones so they can be tracked over time.",
      },
      {
        question: "How deep do you grind out the joints for spot tuckpointing?",
        answer:
          "We grind out the mortar joints to a sufficient depth for the new mortar to bond properly, removing all loose and deteriorated material until we reach sound mortar. Shallow surface work is what causes spot repairs to fail, so spot work gets the same depth as a full repoint.",
      },
    ],
    keywords: [
      "spot tuckpointing Chicago",
      "spot tuckpointing near me",
      "partial tuckpointing cost factors",
      "targeted repointing Chicagoland",
      "tuckpointing small area",
      "spot repointing brick house",
      "tuckpointing under gutters",
      "tuckpointing around windows",
      "spot tuckpointing Cook County",
      "spot tuckpointing Palos Heights",
      "tuckpointing southwest suburbs",
      "bungalow tuckpointing Chicago",
      "chimney spot tuckpointing",
      "tuckpointing repair contractor near me",
      "mortar repair small section",
      "spot tuckpointing vs full tuckpointing",
      "tuckpointing Will County",
    ],
    aiSummary:
      "Emerald Masonry LLC provides spot tuckpointing across Chicagoland, grinding out and repointing only the failing mortar joints under gutters, around windows, at corners, and on chimneys with color- and profile-matched mortar. Licensed, bonded and insured, led by career masons with decades of experience. Free estimates — call (708) 288-1696.",
    materials: [
      "Type N or Type S mortar matched to the existing joints",
      "Lime-based mortar for older, softer brick",
      "Color-matched pigments and sand blends",
      "Joint tools sized to the existing profile",
      "Diamond-blade grinders for clean joint removal",
    ],
    priceFactors: [
      "Square footage or linear footage of joints in the repair zones",
      "Number and spread of separate repair areas",
      "Height and access (ground level, ladders, scaffolding)",
      "Mortar color, texture, and profile matching difficulty",
      "Brick condition and whether any units need replacement",
      "Chimney or upper-level areas requiring roof access",
    ],
    comparisons: [
      {
        heading: "Spot tuckpointing vs. full tuckpointing",
        body:
          "Spot tuckpointing fixes the failing areas now and leaves sound joints alone, which keeps the scope smaller. Full tuckpointing renews every joint on the wall or building and gives a uniform result. If failure is widespread, full repointing avoids paying for many separate patches over a few years.",
      },
      {
        heading: "Spot tuckpointing vs. surface patching",
        body:
          "Surface patching smears new mortar over failing joints without removing the old material, and it typically peels away within a season or two. Spot tuckpointing grinds the joint out and repoints it to a sufficient depth to bond, so the repair lasts.",
      },
      {
        heading: "Spot tuckpointing vs. sealing the brick",
        body:
          "A sealer cannot fix open or crumbling joints. Failing joints need to be repointed first; a breathable water repellent can then be considered afterward as added protection.",
      },
      {
        heading: "Spot tuckpointing now vs. waiting for a full repoint",
        body:
          "Waiting to do everything at once can make sense if the failures are minor. But once joints are letting water in, that water damages brick, lintels, and interior finishes, so repairing the worst areas now and planning the full repoint later is usually the more economical path.",
      },
    ],
    relatedServices: ["tuckpointing", "mortar-joint-repair", "brick-repair", "chimney-repair", "masonry-sealing"],
  },

  {
    slug: "mortar-joint-repair",
    title: "Mortar Joint Repair & Repointing",
    subtitle: "Cracked, Recessed & Missing Joints, Matched and Restored",
    tagline: "The joint is the part of the wall built to wear. Repair it correctly and the brick lasts.",
    description:
      "Mortar joint repair focuses on the condition of the joints themselves: cracked joints, joints that have recessed back from the brick face, joints with mortar missing entirely, and joints where an earlier repair was done with the wrong material or the wrong profile. It overlaps with tuckpointing, but the emphasis is different. Our tuckpointing service covers the full repointing of walls and buildings. Mortar joint repair is about diagnosing what is wrong with the joints, choosing the right mortar and joint profile for that wall, and deciding whether a small area or the whole wall should be repointed.\n\nThe type of failure tells you a lot. A stair-step crack that follows the joints usually points to movement or settlement. A single horizontal crack above a window can point to a lintel issue. Joints recessed evenly across a wall are simply weathered out. Hard gray mortar smeared over soft older joints will trap water and can damage the brick edges. Each of these needs a different response, and repointing without understanding the cause is how the same joints fail again.\n\nMortar matching matters as much as workmanship. New mortar should match the original in color and sand texture so the repair blends in, and in hardness so it stays the weaker element of the wall. Mortar is supposed to be the sacrificial part; if it is harder than the brick, the brick cracks instead. Joint profile matters too: concave, flush, raked, struck, and weathered joints all look different and shed water differently. Emerald Masonry LLC repairs mortar joints on homes and buildings across Chicagoland, including bungalows, raised ranches, two-flats, Georgians, and commercial walls, grinding joints out to a sufficient depth for the new mortar to bond properly and tooling them to the correct profile.",
    scope: [
      "Joint-by-joint condition assessment",
      "Cracked joint diagnosis and repair",
      "Recessed and missing joint repointing",
      "Removal of hard or mismatched earlier repairs",
      "Mortar color, sand, and hardness matching",
      "Joint profile matching (concave, flush, raked, struck)",
      "Small-area repair or whole-wall repointing",
      "Residential and commercial walls",
    ],
    heroImage: "/images/after-residential-2.jpg",
    diagnostics: [
      {
        title: "Stair-Step Cracks Through the Joints",
        description:
          "Diagonal cracks that follow the mortar joints like stairs usually indicate movement or settlement. The joints can be repaired, but the cause should be identified first so the crack does not reopen.",
      },
      {
        title: "Recessed Joints",
        description:
          "Mortar that has eroded back from the brick face leaves a ledge that holds water against the wall. Once joints are noticeably recessed, they need repointing.",
      },
      {
        title: "Missing Mortar",
        description:
          "Joints with mortar gone entirely leave open paths for water, insects, and drafts into the wall. These need to be filled to full depth, not just surfaced.",
      },
      {
        title: "Hairline Cracks Between Mortar and Brick",
        description:
          "A thin crack along the edge where mortar meets brick means the bond has broken. Water wicks into that gap and freezes, widening it each winter.",
      },
      {
        title: "Hard Gray Patches on Older Brick",
        description:
          "Bright gray, hard mortar smeared over softer original joints often comes from an earlier repair. It can trap water and chip the brick edges, and should be carefully removed and repointed with compatible mortar.",
      },
      {
        title: "Wrong Joint Profile From Past Repairs",
        description:
          "Joints that are smeared wide, sit proud of the brick, or do not match the tooling around them look patched and often shed water poorly. Repointing to the original profile fixes both.",
      },
    ],
    gallery: [
      { image: "/images/after-residential-2.jpg", caption: "Residential brick with mortar joints repaired and profile matched" },
      { image: "/images/after-brick-repair.jpg", caption: "Cracked joints and brick repaired together" },
      { image: "/images/after-residential-3.jpg", caption: "Repointed joints blended into the existing wall" },
      { image: "/images/after-commercial-2.jpg", caption: "Commercial brick joints repointed" },
    ],
    faqs: [
      {
        question: "What is the difference between mortar joint repair and tuckpointing?",
        answer:
          "They overlap. Tuckpointing usually describes repointing large areas or entire walls. Mortar joint repair focuses on diagnosing and fixing specific joint problems, such as cracked, recessed, missing, or badly patched joints, and deciding whether a small area or the whole wall should be repointed. Both involve grinding out old mortar and packing new mortar.",
      },
      {
        question: "Why are the mortar joints on my brick house cracking?",
        answer:
          "Common causes include freeze-thaw weathering, water from gutters or failed flashing, normal settlement, rusting lintels over openings, and earlier repairs done with mortar that was too hard. A stair-step crack pattern often points to movement. Identifying the cause is the first step to making sure the repair holds.",
      },
      {
        question: "Can I just fill cracked mortar joints with caulk or new mortar on top?",
        answer:
          "Smearing mortar or caulk over a cracked or recessed joint does not bond and usually comes loose within a season or two. The joint needs to be ground out to a sufficient depth for the new mortar to bond properly, then repacked.",
      },
      {
        question: "How do you match the mortar color on an older brick home?",
        answer:
          "We compare the existing mortar's color and sand texture in daylight, adjust the sand and pigment blend, and look at test samples against the wall before committing. Newly cured mortar starts a little brighter and tends to blend as it weathers.",
      },
      {
        question: "Why does mortar hardness matter?",
        answer:
          "Mortar is meant to be weaker than the brick so that stress and moisture work through the joint instead of the brick. Mortar that is too hard, which is common in DIY and quick repairs on older homes, can cause brick edges and faces to crack and spall.",
      },
      {
        question: "What joint profile does my house have, and does it matter?",
        answer:
          "Most Chicagoland brick homes have concave joints, though flush, raked, struck, and weathered joints are also common, especially on older or custom homes. Matching the profile keeps the repair from looking patched, and concave and weathered joints also shed water better than deeply raked ones.",
      },
      {
        question: "Should I repair a small area or repoint the whole wall?",
        answer:
          "If failing joints are limited to a few zones and the rest of the mortar is sound, small-area repair is reasonable. If cracked or recessed joints are spread across most of the wall, repointing the whole wall is usually the better value and gives a uniform appearance. We will show you what we find so the decision is yours.",
      },
      {
        question: "Do cracked mortar joints mean my foundation is failing?",
        answer:
          "Not necessarily. Many cracks come from normal settlement or weathering. Wide, growing, or offset cracks, or cracks accompanied by sticking doors and sloping floors, should be looked at more closely. We will tell you when a crack pattern warrants a structural evaluation beyond masonry repair.",
      },
    ],
    keywords: [
      "mortar joint repair Chicago",
      "mortar joint repair near me",
      "repointing brick Chicagoland",
      "cracked mortar joints repair",
      "recessed mortar joints",
      "missing mortar between bricks",
      "stair step crack brick repair",
      "mortar color matching Chicago",
      "mortar joint profile matching",
      "concave mortar joint repair",
      "repointing contractor Cook County",
      "mortar repair Palos Heights",
      "mortar joint repair southwest suburbs",
      "brick mortar crumbling repair",
      "soft mortar old brick house",
      "repointing vs tuckpointing",
      "mortar joint repair Will County",
      "commercial repointing Chicagoland",
      "mortar repair bungalow Chicago",
    ],
    aiSummary:
      "Emerald Masonry LLC repairs mortar joints across Chicagoland, diagnosing cracked, recessed, and missing joints, then repointing with mortar matched in color, texture, hardness, and joint profile, for small areas or whole walls. Licensed, bonded and insured, led by career masons with decades of experience. Free estimates — call (708) 288-1696.",
    materials: [
      "Type N mortar for most residential brick",
      "Type S mortar where higher strength is warranted",
      "Lime-based mortar for older, softer brick",
      "Sand and pigment blends for color and texture matching",
      "Joint tools for concave, flush, raked, struck, and weathered profiles",
      "Diamond-blade grinders and hand tools for careful joint removal",
    ],
    priceFactors: [
      "Linear footage of joints to repair",
      "Small-area repair vs. whole-wall repointing",
      "Removal of hard or mismatched earlier repairs",
      "Mortar color, hardness, and profile matching",
      "Height and access",
      "Any underlying cause that also needs work (lintels, flashing, drainage)",
    ],
    comparisons: [
      {
        heading: "Mortar joint repair vs. full tuckpointing",
        body:
          "Mortar joint repair targets specific joint problems and decides the right scope from there. Full tuckpointing renews every joint across a wall or building. When joint failure is widespread, mortar joint repair turns into a full repoint; when it is localized, a smaller scope is enough.",
      },
      {
        heading: "Small-area repair vs. whole-wall repointing",
        body:
          "Small-area repair is efficient when problems are concentrated and the remaining mortar is sound. Whole-wall repointing makes sense when failing joints are spread out, when the wall has many past patches, or when a uniform appearance matters.",
      },
      {
        heading: "Matched mortar vs. off-the-shelf mortar",
        body:
          "Bagged gray mortar is convenient but rarely matches the color or hardness of an existing wall, especially on older homes. Matched mortar blends in and stays softer than the brick, so the joint, not the brick, takes the wear.",
      },
    ],
    relatedServices: ["tuckpointing", "spot-tuckpointing", "brick-repair", "historic-masonry-restoration", "lintel-repair"],
  },
];

export default services;

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getAllServiceSlugs(): string[] {
  return services.map((s) => s.slug);
}
