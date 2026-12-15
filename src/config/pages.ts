/**
 * Dedicated Service & Local Area Landing Pages for ANL Safety Nets
 * Each entry powers both client-side routing and static pre-rendered HTML files + sitemap.xml.
 */

export interface LandingPageData {
  slug: string;
  pageType: "service" | "location";
  shortLabel: string;
  areaName: string;
  seoTitle: string;
  metaDescription: string;
  keywords: string[];
  h1: string;
  eyebrow: string;
  intro: string;
  sectionHeading: string;
  detailedParagraphs: string[];
  specificationsHeading: string;
  highlights: string[];
  applicationsHeading: string;
  applications: string[];
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  faqs: { q: string; a: string }[];
  relatedSlugs: string[];
  defaultServiceForForm: string;
  defaultLocalityForForm: string;
}

export const LANDING_PAGES: LandingPageData[] = [
  {
    slug: "/safety-nets-in-tambaram",
    pageType: "service",
    shortLabel: "Safety Nets in Tambaram",
    areaName: "Tambaram, Tamil Nadu",
    seoTitle: "Safety Nets in Tambaram, Tamil Nadu | ANL Safety Nets",
    metaDescription:
      "Professional safety net installation in Tambaram, Tamil Nadu. Balcony safety nets, pigeon protection, children's nets & invisible grills. Call 95773 93999.",
    keywords: [
      "Safety Nets in Tambaram",
      "Safety Net Installation in Tambaram",
      "Safety Nets in East Tambaram",
      "Safety Nets in West Tambaram",
      "Safety Nets in Chengalpattu"
    ],
    h1: "Safety Nets in Tambaram, Tamil Nadu – Complete Residential & Commercial Protection",
    eyebrow: "Tambaram Primary Service Hub",
    intro:
      "ANL Safety Nets provides custom safety net installation in Tambaram across East Tambaram, West Tambaram, and surrounding Chengalpattu neighborhoods. Every balcony, window, staircase, and duct shaft is measured on-site for a neat, secure fit.",
    sectionHeading: "Why Tambaram Homes Choose Tailored Safety Netting",
    detailedParagraphs: [
      "Apartments and independent residences across East Tambaram, West Tambaram, Camp Road, and Mudichur face common everyday safety concerns—from open balcony railings for toddlers and pets to pigeons nesting in AC ledges and utility shafts.",
      "Rather than installing generic pre-cut sheets, our installation technicians measure exact spans, ceiling heights, and parapet angles on-site. High-tensile UV-stabilized nylon or HDPE mesh is anchored with rust-resistant stainless steel fasteners and perimeter border ropes so airflow and natural daylight remain unobstructed.",
      "Whether you are looking for balcony safety nets, humane pigeon protection, children's railing nets, invisible grills, or sports practice netting, we deliver clear direct quotations without middleman markups."
    ],
    specificationsHeading: "Installation Standards in Tambaram",
    highlights: [
      "On-site balcony and window measurement across East & West Tambaram",
      "UV-stabilized copolymer and HDPE mesh built for Tamil Nadu sun & monsoon weather",
      "Stainless steel hooks and tensioned border ropes for clean perimeter alignment",
      "Direct phone and WhatsApp quotation support at +91 95773 93999"
    ],
    applicationsHeading: "Solutions Available Across Tambaram",
    applications: [
      "Apartment Balcony Enclosures",
      "Pigeon & AC Duct Netting",
      "Children's Staircase & Railing Nets",
      "Stainless Steel Invisible Grills",
      "Rooftop & Cricket Practice Nets"
    ],
    image: "/images/projects/balcony-safety-net-city-view.jpeg",
    imageAlt: "Balcony safety net installation for residential apartments in Tambaram, Tamil Nadu",
    imageWidth: 1200,
    imageHeight: 772,
    faqs: [
      {
        q: "Which parts of Tambaram do you cover for site measurement?",
        a: "We cover both East Tambaram and West Tambaram, including Selaiyur, Chitlapakkam, Tambaram Sanatorium, Mudichur, Irumbuliyur, and neighboring GST Road residential pockets."
      },
      {
        q: "How long does standard balcony safety net installation take?",
        a: "Most residential apartment balcony installations are measured and completed cleanly within a few hours depending on total square footage and balcony layout."
      }
    ],
    relatedSlugs: [
      "/balcony-safety-nets-in-tambaram",
      "/pigeon-safety-nets-in-tambaram",
      "/invisible-grills-in-tambaram",
      "/children-safety-nets-in-tambaram",
      "/safety-nets-in-selaiyur",
      "/safety-nets-in-chromepet"
    ],
    defaultServiceForForm: "Balcony Safety Nets",
    defaultLocalityForForm: "Tambaram"
  },
  {
    slug: "/balcony-safety-nets-in-tambaram",
    pageType: "service",
    shortLabel: "Balcony Safety Nets",
    areaName: "Tambaram, Tamil Nadu",
    seoTitle: "Balcony Safety Nets in Tambaram | ANL Safety Nets",
    metaDescription:
      "Custom balcony safety nets in Tambaram for apartments and homes. Durable UV-stabilized mesh preserving airflow and views. Call 95773 93999 for a quote.",
    keywords: [
      "Balcony Safety Nets in Tambaram",
      "Balcony Protection Nets in Tambaram",
      "Safety Nets in Tambaram"
    ],
    h1: "Balcony Safety Nets in Tambaram – Secure Fall & Perimeter Protection",
    eyebrow: "Balcony Protection Service",
    intro:
      "Protect open apartment balconies, sit-outs, and terrace parapets with custom-fitted balcony safety nets in Tambaram. Engineered to prevent accidental falls while keeping sea breeze and daylight flowing freely.",
    sectionHeading: "Tailored Balcony Netting for Multi-Story Apartments",
    detailedParagraphs: [
      "Modern apartment balconies in Tambaram and nearby Chengalpattu corridors often feature wide glass-and-metal railings or curved facades that require full-height perimeter security—especially on upper floors.",
      "Our balcony protection nets are woven from high-tensile polyethylene and nylon cordage that resists sagging under heat and coastal humidity. Each installation uses evenly spaced stainless steel anchors along the slab ceiling, side walls, and railing frame for uniform tension.",
      "Because the mesh strands are slim and discreet, your outward view stays open and bright while family members, pets, and household items stay safely inside."
    ],
    specificationsHeading: "Balcony Safety Net Features",
    highlights: [
      "Full floor-to-ceiling or railing-height coverage tailored to curved and corner balconies",
      "High-tensile knotted mesh that preserves ventilation and natural sunlight",
      "Weatherproof construction suited for Tamil Nadu summers and heavy monsoon rain",
      "Neat edge finishing that complements residential apartment elevations"
    ],
    applicationsHeading: "Balcony Configurations We Handle",
    applications: [
      "Straight & L-Shaped Apartment Balconies",
      "Curved Exterior Balconies",
      "Duplex Double-Height Terraces",
      "Utility & Wash Area Balconies",
      "Pet & Potted Plant Protection"
    ],
    image: "/images/projects/highrise-safety-net-protection.jpeg",
    imageAlt: "White balcony safety net installation covering apartment balcony in Tambaram",
    imageWidth: 1200,
    imageHeight: 900,
    faqs: [
      {
        q: "Does a balcony safety net make the balcony feel closed off or dark?",
        a: "No. Thin translucent or white safety mesh blends into the background from a few feet away and allows full airflow and daylight."
      },
      {
        q: "Can curved or corner balconies in Tambaram apartments be covered without gaps?",
        a: "Yes. We measure the exact curve and anchor perimeter ropes tightly along the slab profile so there are no loose openings."
      }
    ],
    relatedSlugs: [
      "/children-safety-nets-in-tambaram",
      "/pigeon-safety-nets-in-tambaram",
      "/invisible-grills-in-tambaram",
      "/safety-nets-in-tambaram"
    ],
    defaultServiceForForm: "Balcony Safety Nets",
    defaultLocalityForForm: "Tambaram"
  },
  {
    slug: "/pigeon-safety-nets-in-tambaram",
    pageType: "service",
    shortLabel: "Pigeon Safety Nets",
    areaName: "Tambaram, Tamil Nadu",
    seoTitle: "Pigeon Safety Nets in Tambaram | ANL Safety Nets",
    metaDescription:
      "Hygienic pigeon safety nets in Tambaram for balconies, AC ducts, and utility shafts. Humane bird deterrence with neat tensioned installation.",
    keywords: [
      "Pigeon Safety Nets in Tambaram",
      "Bird Protection Nets in Tambaram",
      "Anti Pigeon Net Tambaram"
    ],
    h1: "Pigeon Safety Nets in Tambaram – Hygienic & Humane Anti-Bird Netting",
    eyebrow: "Anti-Pigeon & Duct Protection",
    intro:
      "Stop pigeons from nesting on AC outdoor units, utility balconies, and apartment ledges with custom pigeon safety nets in Tambaram. Clean, humane physical exclusion without harming birds.",
    sectionHeading: "Keep Balconies & AC Ledges Free from Pigeon Nesting",
    detailedParagraphs: [
      "Pigeon droppings and nesting debris quickly damage air conditioner outdoor units, stain washed clothes, and create respiratory hygiene concerns in residential flats across Tambaram and surrounding suburbs.",
      "Our anti-pigeon nets seal off the exact entry gaps—whether across open balconies, narrow vertical service ducts, or window projections—using fine high-strength knotted mesh that pigeons cannot peck through or squeeze past.",
      "For homes needing technician access to AC compressors or plumbing lines, we can also design accessible tied sections or neatly tensioned panels."
    ],
    specificationsHeading: "Anti-Pigeon Netting Advantages",
    highlights: [
      "100% humane exclusion barrier—prevents entry without spikes or harm",
      "Small square mesh sized specifically to block pigeons and smaller birds",
      "UV-treated HDPE/nylon strands that resist brittleness under direct sun",
      "Ideal for balconies, AC outdoor cages, exhaust cutouts, and ventilation shafts"
    ],
    applicationsHeading: "Common Pigeon Problem Areas",
    applications: [
      "Apartment Utility & Clothes-Drying Balconies",
      "AC Outdoor Unit Ledges & Shafts",
      "Building Plumbing & Ventilation Ducts",
      "Window Projections & Staircase Landings"
    ],
    image: "/images/projects/balcony-safety-net-city-view.jpeg",
    imageAlt: "Pigeon safety net installed neatly across curved apartment balcony in Tambaram",
    imageWidth: 1200,
    imageHeight: 772,
    faqs: [
      {
        q: "Can AC technicians still service the outdoor unit after pigeon net installation?",
        a: "Yes. We can plan the net anchorage around the service access point or fit removable tie sections so maintenance remains convenient."
      },
      {
        q: "What mesh size is used for pigeon safety nets?",
        a: "We use compact anti-bird mesh designed so neither adult pigeons nor smaller roosting birds can push through."
      }
    ],
    relatedSlugs: [
      "/bird-protection-nets-in-tambaram",
      "/balcony-safety-nets-in-tambaram",
      "/safety-nets-in-chromepet",
      "/safety-nets-in-pallavaram"
    ],
    defaultServiceForForm: "Bird & Pigeon Protection Nets",
    defaultLocalityForForm: "Tambaram"
  },
  {
    slug: "/bird-protection-nets-in-tambaram",
    pageType: "service",
    shortLabel: "Bird Protection Nets",
    areaName: "Tambaram, Tamil Nadu",
    seoTitle: "Bird Protection Nets in Tambaram | ANL Safety Nets",
    metaDescription:
      "Dependable bird protection nets in Tambaram, Tamil Nadu. Keep balconies, ventilators, and commercial elevations clean without harming birds.",
    keywords: [
      "Bird Protection Nets in Tambaram",
      "Pigeon Safety Nets in Tambaram",
      "Safety Nets in Tambaram"
    ],
    h1: "Bird Protection Nets in Tambaram – Residential & Commercial Bird Netting",
    eyebrow: "Humane Bird Exclusion",
    intro:
      "Protect apartment shafts, open corridors, warehouse roofs, and residential windows with durable bird protection nets in Tambaram, Tamil Nadu. Engineered for discreet coverage and clean exteriors.",
    sectionHeading: "Long-Lasting Bird Deterrence Without Visual Clutter",
    detailedParagraphs: [
      "Birds frequently enter open apartment corridors, terrace pergolas, and commercial elevations in search of shelter. Over time, feathers and droppings clog rainwater outlets and soil building facades.",
      "Our bird protection nets provide continuous physical coverage across irregular architectural openings—including deep apartment light-wells, car park vents, and roof canopies—using tensioned steel perimeter cables and weather-resistant mesh.",
      "Every installation is planned to blend cleanly with apartment society rules and exterior paintwork."
    ],
    specificationsHeading: "Bird Protection Net Highlights",
    highlights: [
      "Non-harmful physical bird deterrent suitable for apartments and commercial buildings",
      "Tightly tensioned perimeter wires that prevent sagging over wide duct spans",
      "Resistant to moisture, UV rays, and coastal Chennai suburban humidity",
      "Custom fitted to ventilators, pergolas, courtyards, and elevation recesses"
    ],
    applicationsHeading: "Where Bird Nets Are Installed",
    applications: [
      "Residential Duct & Light-Well Shafts",
      "Open Corridors & Terrace Pergolas",
      "Commercial Shops & Godown Openings",
      "Kitchen Exhaust & Window Ledges"
    ],
    image: "/images/projects/highrise-safety-net-protection.jpeg",
    imageAlt: "Bird protection netting covering multi-story residential balcony elevation in Tambaram",
    imageWidth: 1200,
    imageHeight: 900,
    faqs: [
      {
        q: "Are bird protection nets suitable for entire apartment duct shafts?",
        a: "Yes. We cover top-of-shaft openings and vertical duct recesses to keep birds out of entire multi-floor apartment blocks."
      },
      {
        q: "Do bird nets block rain or wind ventilation?",
        a: "No. Open-weave netting maintains full ventilation through utility ducts and windows."
      }
    ],
    relatedSlugs: [
      "/pigeon-safety-nets-in-tambaram",
      "/balcony-safety-nets-in-tambaram",
      "/safety-nets-in-tambaram",
      "/safety-nets-in-selaiyur"
    ],
    defaultServiceForForm: "Bird & Pigeon Protection Nets",
    defaultLocalityForForm: "Tambaram"
  },
  {
    slug: "/invisible-grills-in-tambaram",
    pageType: "service",
    shortLabel: "Invisible Grills",
    areaName: "Tambaram, Tamil Nadu",
    seoTitle: "Invisible Grills in Tambaram | ANL Safety Nets",
    metaDescription:
      "Install stainless steel invisible safety grills in Tambaram. Enjoy unobstructed balcony views with child-safe high-tensile cables. Request a quote.",
    keywords: [
      "Invisible Grills in Tambaram",
      "Invisible Safety Grills in Tambaram",
      "Balcony Safety Nets in Tambaram"
    ],
    h1: "Invisible Grills in Tambaram – Sleek Stainless Steel Balcony & Window Grills",
    eyebrow: "Modern Architectural Safety",
    intro:
      "Upgrade beyond bulky iron bars with invisible grills in Tambaram, Tamil Nadu. High-tensile stainless steel cables deliver reliable balcony and window fall protection while preserving uninterrupted panoramic views.",
    sectionHeading: "Why Homeowners Choose Invisible Safety Grills",
    detailedParagraphs: [
      "In newer apartments and gated communities across Tambaram, Perungalathur, and GST Road, owners prefer clean modern facades without heavy MS box grills blocking daylight or views.",
      "Invisible grills use slim, high-tensile stainless steel wire cables anchored into structural aluminum tracks at even 2-inch or 3-inch intervals. From inside your living room or across the street, the cables appear nearly invisible.",
      "With protective transparent nylon-coated stainless steel construction, the cables resist rust in humid weather and require zero periodic repainting."
    ],
    specificationsHeading: "Invisible Grill Engineering Specs",
    highlights: [
      "High-tensile stainless steel cables with protective anti-corrosion coating",
      "Rigid anodized wall/ceiling tracks with concealed tension fasteners",
      "2-inch and 3-inch cable spacing options tailored for child and pet safety",
      "Optional horizontal cross-stiffener cables for extra rigidity on tall spans"
    ],
    applicationsHeading: "Ideal Spaces for Invisible Grills",
    applications: [
      "Main Living Room Balconies",
      "French Windows & Sliding Doors",
      "Bedroom Utility Windows",
      "Duplex Staircase & Open Gallery Railings"
    ],
    image: "/images/projects/invisible-grill-balcony-01.jpeg",
    imageAlt: "Stainless steel invisible safety grills installed on apartment balcony in Tambaram",
    imageWidth: 507,
    imageHeight: 1200,
    faqs: [
      {
        q: "Are invisible grills strong enough for children and high-rise balconies?",
        a: "Yes. High-tensile stainless steel cables are tightly tensioned inside rigid metal tracks and cross-braced where needed for dependable fall protection."
      },
      {
        q: "Do apartment associations allow invisible grills in Tambaram?",
        a: "Many apartment associations prefer invisible grills because they keep exterior building elevations uniform and uncluttered."
      }
    ],
    relatedSlugs: [
      "/balcony-safety-nets-in-tambaram",
      "/children-safety-nets-in-tambaram",
      "/safety-nets-in-perungalathur",
      "/safety-nets-in-pallavaram"
    ],
    defaultServiceForForm: "Invisible Grills",
    defaultLocalityForForm: "Tambaram"
  },
  {
    slug: "/children-safety-nets-in-tambaram",
    pageType: "service",
    shortLabel: "Children's Safety Nets",
    areaName: "Tambaram, Tamil Nadu",
    seoTitle: "Children's Safety Nets in Tambaram | ANL Safety Nets",
    metaDescription:
      "Child-safe balcony and staircase safety nets in Tambaram. High-strength dense mesh anchored securely to protect toddlers and young children at home.",
    keywords: [
      "Children's Safety Nets in Tambaram",
      "Balcony Safety Nets in Tambaram",
      "Safety Nets in Tambaram"
    ],
    h1: "Children's Safety Nets in Tambaram – Balcony, Window & Staircase Protection",
    eyebrow: "Family & Toddler Safety",
    intro:
      "Give young families peace of mind with dedicated children's safety nets in Tambaram. Reinforced balcony enclosures and staircase gap nets prevent toddlers from slipping through wide railings or climbing open parapets.",
    sectionHeading: "Child-Focused Anchoring & Smooth Safety Mesh",
    detailedParagraphs: [
      "Standard balcony railings and duplex staircases often have horizontal bars that toddlers can step on, or vertical gaps wide enough for a small child to squeeze through.",
      "Our children's safety nets use dense, high-strength knotted mesh with smooth edges and reinforced fastening along both the bottom deck and upper slab—eliminating slack areas children might pull or climb.",
      "We evaluate every family home in Tambaram, Selaiyur, and Chitlapakkam to secure balconies, open indoor staircases, and low-sill bedroom windows."
    ],
    specificationsHeading: "Child Safety Net Standards",
    highlights: [
      "Dense mesh spacing designed to prevent tiny hands, feet, or heads slipping through",
      "Double-secured perimeter tie ropes anchored firmly into concrete and metal posts",
      "Smooth copolymer finish free of sharp metal edges or rough burrs",
      "Covers balcony railings, full-height openings, staircases, and low windows"
    ],
    applicationsHeading: "Child-Proofing Areas at Home",
    applications: [
      "Upper-Floor Apartment Balconies",
      "Duplex House Staircase Banisters & Voids",
      "Wide Sliding & Casement Windows",
      "Open Terrace Parapet Walls"
    ],
    image: "/images/projects/safety-net-balcony-01.jpeg",
    imageAlt: "Dense square-mesh children's safety net secured along balcony railing in Tambaram",
    imageWidth: 500,
    imageHeight: 667,
    faqs: [
      {
        q: "Can you cover indoor duplex staircase gaps as well as balconies?",
        a: "Yes. We regularly install protective netting along open staircase railings and mezzanine landings to prevent toddler falls."
      },
      {
        q: "Will the net loosen if a child leans or pushes against it?",
        a: "No. Heavy-duty wall anchors and tensioned border ropes keep the net taut across the entire opening."
      }
    ],
    relatedSlugs: [
      "/balcony-safety-nets-in-tambaram",
      "/invisible-grills-in-tambaram",
      "/safety-nets-in-selaiyur",
      "/safety-nets-in-tambaram"
    ],
    defaultServiceForForm: "Children Safety Nets",
    defaultLocalityForForm: "Tambaram"
  },
  {
    slug: "/sports-safety-nets-in-tambaram",
    pageType: "service",
    shortLabel: "Sports Safety Nets",
    areaName: "Tambaram, Tamil Nadu",
    seoTitle: "Sports Safety Nets in Tambaram | ANL Safety Nets",
    metaDescription:
      "Heavy-duty sports safety nets in Tambaram for cricket practice pitches, rooftop turfs, and academies. Custom mesh enclosures built for high impact.",
    keywords: [
      "Sports Safety Nets in Tambaram",
      "Cricket Practice Nets in Tambaram",
      "Safety Net Installation in Tambaram"
    ],
    h1: "Sports Safety Nets in Tambaram – Cricket Practice & Turf Arena Netting",
    eyebrow: "Sports & Practice Enclosures",
    intro:
      "Build safe, high-impact sports practice zones with custom sports safety nets in Tambaram. Heavy-duty braided netting and tensioned support wires for cricket nets, rooftop box-cricket turfs, and school grounds.",
    sectionHeading: "Engineered for High-Velocity Cricket & Multi-Sport Impact",
    detailedParagraphs: [
      "Cricket academies, school playgrounds, and rooftop box-cricket turfs around Tambaram and Chengalpattu require thick, multi-strand netting capable of absorbing hard leather-ball and tennis-ball impacts without tearing.",
      "We supply and rig complete side-wall, divider-lane, and overhead roof nets anchored to steel poles and high-tension guide wires—preventing stray balls from damaging nearby vehicles or neighboring buildings.",
      "Every court or pitch layout is measured individually so divider curtains, entry overlaps, and ceiling clearances match your facility."
    ],
    specificationsHeading: "Sports Netting Specifications",
    highlights: [
      "Heavy-duty multi-strand braided HDPE/nylon netting for high ball impact",
      "Overhead ceiling netting and multi-lane divider curtains for practice academies",
      "Reinforced perimeter ropes and galvanized/stainless steel tension wire rigging",
      "Suitable for indoor halls, rooftop turfs, schools, and community sports courts"
    ],
    applicationsHeading: "Sports Facilities We Equip",
    applications: [
      "Indoor & Outdoor Cricket Practice Lanes",
      "Rooftop Box Cricket & Turf Arenas",
      "Badminton & Football Boundary Nets",
      "School & College Playground Perimeters"
    ],
    image: "/images/projects/sports-net-installation.jpeg",
    imageAlt: "Indoor cricket practice pitch sports safety net enclosure installed with green mesh lanes",
    imageWidth: 1200,
    imageHeight: 900,
    faqs: [
      {
        q: "Can the netting handle fast hard-ball cricket bowling practice?",
        a: "Yes. We recommend thick multi-strand heavy-gauge sports mesh specifically built to absorb repeated high-speed cricket ball impact."
      },
      {
        q: "Do you install rooftop terrace nets for box cricket or home practice?",
        a: "Yes. We rig full side and roof enclosures tailored to apartment terraces, academy grounds, or private practice setups."
      }
    ],
    relatedSlugs: [
      "/safety-nets-in-tambaram",
      "/safety-nets-in-perungalathur",
      "/safety-nets-in-chromepet",
      "/balcony-safety-nets-in-tambaram"
    ],
    defaultServiceForForm: "Sports Nets",
    defaultLocalityForForm: "Tambaram"
  },
  {
    slug: "/safety-nets-in-chromepet",
    pageType: "location",
    shortLabel: "Chromepet",
    areaName: "Chromepet, Chennai",
    seoTitle: "Safety Nets in Chromepet, Chennai | ANL Safety Nets",
    metaDescription:
      "Balcony safety nets, pigeon nets, and invisible grills in Chromepet near Tambaram. Tailored site measurement and clean residential installation.",
    keywords: [
      "Safety Nets in Chromepet",
      "Balcony Safety Nets in Chromepet",
      "Pigeon Safety Nets in Chromepet",
      "Safety Nets in Chennai"
    ],
    h1: "Safety Nets in Chromepet, Chennai – Balcony Nets, Pigeon Nets & Invisible Grills",
    eyebrow: "Chromepet & GST Road Corridor",
    intro:
      "Serving residential apartments, flats, and individual houses across Chromepet—including MIT Road, Radha Nagar, Hasthinapuram, and Nehru Nagar. Fast on-site inspection from nearby Tambaram.",
    sectionHeading: "Practical Safety Net Solutions for Chromepet Residences",
    detailedParagraphs: [
      "Chromepet blends established residential streets around Radha Nagar and Hasthinapuram with modern multi-story apartments along GST Road. Many flats have compact utility balconies and closely spaced ventilation ducts that attract pigeons and create fall risks for children.",
      "ANL Safety Nets conducts direct measurement visits in Chromepet to fit custom balcony safety nets, anti-pigeon duct screens, children's railing nets, and sleek stainless steel invisible grills.",
      "Because our team operates right next door in Tambaram, site visits and installation schedules in Chromepet are prompt and convenient."
    ],
    specificationsHeading: "Why Chromepet Residents Work With Us",
    highlights: [
      "Quick on-site measurements across Radha Nagar, Hasthinapuram, MIT Gate & GST Road",
      "Custom solutions for both older apartment layouts and newly handed-over flats",
      "Clean anti-pigeon duct netting that keeps AC units and wash areas hygienic",
      "Direct pricing consultation with zero middleman fees"
    ],
    applicationsHeading: "Popular Services in Chromepet",
    applications: [
      "Balcony Safety Nets for Multi-Story Flats",
      "Utility Area & AC Ledge Pigeon Netting",
      "Stainless Steel Invisible Grills",
      "Children's Railing & Staircase Safety Nets"
    ],
    image: "/images/projects/invisible-grill-residential-02.jpeg",
    imageAlt: "Residential balcony fitted with vertical invisible grill cables for home safety in Chromepet",
    imageWidth: 1200,
    imageHeight: 617,
    faqs: [
      {
        q: "Do you inspect individual flats and older apartments in Chromepet?",
        a: "Yes. We measure both individual builder floors and multi-story apartment blocks throughout Chromepet, Hasthinapuram, and Radha Nagar."
      },
      {
        q: "How can I book a measurement visit in Chromepet?",
        a: "Call or WhatsApp +91 95773 93999 or submit your locality in the quote form below to schedule a convenient visit."
      }
    ],
    relatedSlugs: [
      "/safety-nets-in-pallavaram",
      "/safety-nets-in-tambaram",
      "/balcony-safety-nets-in-tambaram",
      "/pigeon-safety-nets-in-tambaram"
    ],
    defaultServiceForForm: "Balcony Safety Nets",
    defaultLocalityForForm: "Chromepet"
  },
  {
    slug: "/safety-nets-in-pallavaram",
    pageType: "location",
    shortLabel: "Pallavaram",
    areaName: "Pallavaram, Chennai",
    seoTitle: "Safety Nets in Pallavaram, Chennai | ANL Safety Nets",
    metaDescription:
      "Safety net installation and invisible grills in Pallavaram, Chennai. Protect apartment balconies from falls and pigeons. Book a site assessment.",
    keywords: [
      "Safety Nets in Pallavaram",
      "Invisible Grills in Pallavaram",
      "Safety Nets in Chennai"
    ],
    h1: "Safety Nets in Pallavaram, Chennai – Invisible Grills & Balcony Protection",
    eyebrow: "Pallavaram & Radial Road Service",
    intro:
      "ANL Safety Nets serves apartments and gated communities across Pallavaram, Zamin Pallavaram, Thoraipakkam–Pallavaram Radial Road, and GST Road with custom safety nets and invisible grills.",
    sectionHeading: "High-Wind Balcony & Bird Netting Along Radial Road & Pallavaram",
    detailedParagraphs: [
      "Residential towers along the Pallavaram–Thoraipakkam Radial Road and Zamin Pallavaram experience strong crosswinds and open exposure, making sturdy balcony barriers essential for families and high-floor apartments.",
      "We install heavy-tensioned balcony safety nets and stainless steel invisible grills anchored securely into concrete beams and parapet frames so barriers remain stable without rattling or sagging.",
      "For utility areas and recessed windows facing open marshland or neighborhood buildings, our pigeon and bird protection nets prevent roosting without obstructing breeze."
    ],
    specificationsHeading: "Pallavaram Installation Highlights",
    highlights: [
      "Wind-resistant tensioning for mid-rise and high-rise apartments on Radial Road",
      "Rust-resistant marine-grade stainless steel invisible grill options",
      "Humane pigeon and bird netting for utility ducts and window ledges",
      "Prompt measurement and transparent quotation from our nearby Tambaram team"
    ],
    applicationsHeading: "Residential Coverage in Pallavaram",
    applications: [
      "Radial Road High-Rise Invisible Grills",
      "Zamin Pallavaram Apartment Balcony Nets",
      "AC Ledge & Utility Duct Bird Netting",
      "Child Safety Mesh for Sliding Windows"
    ],
    image: "/images/projects/invisible-grill-sunset-view.jpeg",
    imageAlt: "Invisible grill vertical cables installed on suburban apartment balcony in Pallavaram",
    imageWidth: 1200,
    imageHeight: 538,
    faqs: [
      {
        q: "Do you cover apartments on the Pallavaram–Thoraipakkam Radial Road?",
        a: "Yes. We cover Zamin Pallavaram, Old Pallavaram, GST Road apartments, and residential communities along Radial Road."
      },
      {
        q: "Which is better for high-rise apartments in Pallavaram—safety nets or invisible grills?",
        a: "Invisible grills are ideal if you want unobstructed panoramic views with a sleek steel finish, while HDPE/nylon nets are a flexible, cost-effective choice for utility balconies and full pigeon exclusion."
      }
    ],
    relatedSlugs: [
      "/safety-nets-in-chromepet",
      "/invisible-grills-in-tambaram",
      "/safety-nets-in-tambaram",
      "/bird-protection-nets-in-tambaram"
    ],
    defaultServiceForForm: "Invisible Grills",
    defaultLocalityForForm: "Pallavaram"
  },
  {
    slug: "/safety-nets-in-selaiyur",
    pageType: "location",
    shortLabel: "Selaiyur",
    areaName: "Selaiyur, East Tambaram",
    seoTitle: "Safety Nets in Selaiyur, Tambaram | ANL Safety Nets",
    metaDescription:
      "Trusted balcony safety nets, children's safety nets, and bird netting in Selaiyur and East Tambaram. Contact ANL Safety Nets for a quick estimate.",
    keywords: [
      "Safety Nets in Selaiyur",
      "Safety Nets in East Tambaram",
      "Children's Safety Nets in Tambaram"
    ],
    h1: "Safety Nets in Selaiyur & East Tambaram – Family & Balcony Safety Solutions",
    eyebrow: "Selaiyur & Camp Road Coverage",
    intro:
      "Dedicated local safety net installation for apartments, duplex homes, and residential layouts in Selaiyur, Camp Road, Madambakkam link roads, and East Tambaram.",
    sectionHeading: "Safe Balconies & Staircases for Selaiyur Neighborhoods",
    detailedParagraphs: [
      "Selaiyur and the Camp Road–East Tambaram belt are predominantly family residential neighborhoods filled with independent duplex houses, mid-rise apartment blocks, and quiet gated layouts near educational campuses.",
      "Homes here commonly need a mix of children's staircase and balcony safety nets for active toddlers, as well as pigeon protection nets over semi-open sit-outs and wash areas.",
      "Our local team visits Selaiyur addresses quickly for measurements and helps families choose unobtrusive mesh or invisible grills tailored to each home."
    ],
    specificationsHeading: "Selaiyur Service Highlights",
    highlights: [
      "Fast local site visits across Selaiyur, Camp Road, Bharath Nagar, and East Tambaram",
      "Specialized child-safety netting for duplex staircases and upper balconies",
      "Humane pigeon netting around tree-lined residential blocks",
      "Direct phone and WhatsApp consultation with transparent measurement quotes"
    ],
    applicationsHeading: "Common Installations in Selaiyur",
    applications: [
      "Children's Balcony & Duplex Staircase Nets",
      "Independent Home Terrace Parapet Netting",
      "Apartment Balcony Pigeon Nets",
      "Window & Corridor Invisible Grills"
    ],
    image: "/images/projects/safety-net-balcony-01.jpeg",
    imageAlt: "Balcony safety net installed securely on residential apartment railing in Selaiyur, East Tambaram",
    imageWidth: 500,
    imageHeight: 667,
    faqs: [
      {
        q: "Can you install safety nets on independent duplex houses in Selaiyur?",
        a: "Yes. We customize nets for open terrace railings, interior staircases, and balconies in both independent homes and apartments."
      },
      {
        q: "How soon can an inspection be arranged in Selaiyur?",
        a: "Because Selaiyur borders East Tambaram, measurement visits can usually be scheduled promptly by calling +91 95773 93999."
      }
    ],
    relatedSlugs: [
      "/children-safety-nets-in-tambaram",
      "/safety-nets-in-tambaram",
      "/balcony-safety-nets-in-tambaram",
      "/safety-nets-in-perungalathur"
    ],
    defaultServiceForForm: "Children Safety Nets",
    defaultLocalityForForm: "Selaiyur"
  },
  {
    slug: "/safety-nets-in-perungalathur",
    pageType: "location",
    shortLabel: "Perungalathur",
    areaName: "Perungalathur, Chengalpattu",
    seoTitle: "Safety Nets in Perungalathur | ANL Safety Nets",
    metaDescription:
      "Balcony protection nets, invisible grills, and pigeon netting for apartments in Perungalathur, Chengalpattu. Call 95773 93999 for an inspection.",
    keywords: [
      "Safety Nets in Perungalathur",
      "Safety Nets in Chengalpattu",
      "Safety Nets in West Tambaram"
    ],
    h1: "Safety Nets in Perungalathur – Apartment Balcony Nets & Invisible Grills",
    eyebrow: "Perungalathur & Chengalpattu Corridor",
    intro:
      "Serving new gated apartment communities and residential homes in Perungalathur, Peerkankaranai, Mudichur Road, and the Vandalur–Chengalpattu stretch with balcony safety nets and invisible grills.",
    sectionHeading: "Gated Community Balcony & Bird Netting Near Vandalur & Perungalathur",
    detailedParagraphs: [
      "Perungalathur and adjacent Peerkankaranai have grown rapidly into major residential hubs with large gated communities, multi-wing apartment blocks, and newly occupied flats near the GST Road and Outer Ring Road interchange.",
      "New homeowners frequently request invisible grills for living room balconies alongside durable safety and pigeon nets for service utility areas before moving in with children or pets.",
      "ANL Safety Nets provides complete measurement and clean installation across Perungalathur, Mudichur, and Vandalur within Chengalpattu District."
    ],
    specificationsHeading: "Perungalathur Service Benefits",
    highlights: [
      "Full apartment move-in packages combining invisible grills and utility bird nets",
      "Coverage across Perungalathur, Peerkankaranai, Mudichur, and Vandalur",
      "Society-friendly installation methods with neat vertical cable and mesh tensioning",
      "Free site measurement consultation by phone or WhatsApp"
    ],
    applicationsHeading: "Solutions for Perungalathur Apartments",
    applications: [
      "New Flat Balcony Invisible Grills",
      "Utility Balcony Pigeon Netting",
      "Children's Balcony Railing Safety Nets",
      "Community Terrace Sports Practice Nets"
    ],
    image: "/images/projects/balcony-safety-net-city-view.jpeg",
    imageAlt: "Apartment balcony protected with full-height safety net mesh in Perungalathur, Chengalpattu",
    imageWidth: 1200,
    imageHeight: 772,
    faqs: [
      {
        q: "Do you cover Mudichur, Peerkankaranai, and Vandalur alongside Perungalathur?",
        a: "Yes. Our team covers Perungalathur, Peerkankaranai, Mudichur, Vandalur, and surrounding Chengalpattu suburban areas."
      },
      {
        q: "Can we combine invisible grills on our main balcony and pigeon nets on the utility balcony?",
        a: "Yes. Many apartment owners in Perungalathur choose invisible grills for the main front balcony and anti-pigeon netting for the utility wash area."
      }
    ],
    relatedSlugs: [
      "/invisible-grills-in-tambaram",
      "/safety-nets-in-tambaram",
      "/balcony-safety-nets-in-tambaram",
      "/safety-nets-in-selaiyur"
    ],
    defaultServiceForForm: "Balcony Safety Nets",
    defaultLocalityForForm: "Perungalathur"
  }
];

export function getLandingPageBySlug(pathname: string): LandingPageData | undefined {
  const normalized = pathname === "/" ? "/" : `/${pathname.replace(/^\/+|\/+$/g, "")}`;
  return LANDING_PAGES.find((p) => p.slug === normalized);
}
