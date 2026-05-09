export interface Project {
  slug: string;
  title: string;
  year: string;
  location: string;
  category: "residential" | "commercial" | "institutional" | "renovation";
  brief: string;
  description: string;
  image: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: "the-glass-pavilion",
    title: "The Glass Pavilion",
    year: "2024",
    location: "Malibu, CA",
    category: "residential",
    brief:
      "A transparent residence dissolving the boundary between indoor living and the Pacific coastline.",
    description:
      "Perched on a cliffside lot overlooking the Pacific, The Glass Pavilion is a study in transparency and restraint. Floor-to-ceiling low-iron glass panels wrap the living spaces, creating an uninterrupted dialogue between the interior and the ocean horizon. The structural system uses exposed steel moment frames, allowing columns to step back from the glass line and maximizing unobstructed views. Natural ventilation channels through operable clerestory windows, reducing mechanical cooling loads by 40%. The material palette — honed basalt floors, oiled white oak millwork, and board-formed concrete walls — grounds the lightness of the glass in tactile warmth.",
    image: "/images/project-1.png",
    featured: true,
  },
  {
    slug: "meridian-tower",
    title: "Meridian Tower",
    year: "2023",
    location: "Chicago, IL",
    category: "commercial",
    brief:
      "A 22-story mixed-use tower with a parametric facade responding to solar orientation.",
    description:
      "Meridian Tower rises 22 stories above Chicago's West Loop, housing 180,000 sq ft of Class-A office space above a retail podium. The defining feature is its parametric terracotta facade: algorithmically varied fin angles optimize daylight penetration while reducing solar heat gain by 35%. The lobby features a 40-foot atrium with a living green wall and polished aggregate floors. Targeting LEED Platinum, the project incorporates greywater recycling, a 200kW rooftop solar array, and radiant slab conditioning throughout.",
    image: "/images/project-2.png",
  },
  {
    slug: "loft-revival",
    title: "Loft Revival",
    year: "2024",
    location: "Brooklyn, NY",
    category: "renovation",
    brief:
      "Transforming a 1920s warehouse into a contemporary live-work loft while preserving industrial character.",
    description:
      "Loft Revival breathes new life into a century-old Williamsburg warehouse, converting 4,800 sq ft of raw industrial space into a sculptor's live-work studio. Original heavy-timber columns and brick walls were carefully restored, while a new mezzanine level in blackened steel and glass creates a private sleeping loft above the double-height studio. A 16-foot pivoting steel door connects the workspace to a landscaped courtyard. The mechanical strategy threads new radiant heating through the existing slab, preserving the raw ceiling plane.",
    image: "/images/project-4.png",
  },
  {
    slug: "sakura-house",
    title: "Sakura House",
    year: "2023",
    location: "Portland, OR",
    category: "residential",
    brief:
      "A Japanese-inspired residence organized around a central courtyard and mature cherry tree.",
    description:
      "Sakura House draws from the Japanese engawa tradition, organizing daily life around a contemplative courtyard centered on a 60-year-old cherry tree. The U-shaped plan wraps living, dining, and sleeping wings around this outdoor room, with full-height sliding shoji screens blurring the threshold. Shou sugi ban cedar cladding ages gracefully against standing-seam zinc roofing. Inside, tatami-scaled proportions inform room dimensions, while a continuous concrete plinth anchors the timber structure to the sloping site.",
    image: "/images/project-1.png",
  },
  {
    slug: "civic-cultural-center",
    title: "Civic Cultural Center",
    year: "2022",
    location: "Austin, TX",
    category: "institutional",
    brief:
      "A community arts center with a cantilevered reading room hovering above a public plaza.",
    description:
      "The Civic Cultural Center anchors a new arts district in East Austin, combining a 300-seat black-box theatre, a public library branch, and exhibition galleries under one roof. The building's signature move is a 45-foot cantilever that projects the reading room over the entry plaza, creating a sheltered civic gathering space below. Mass-timber construction reduces the building's embodied carbon by 30% compared to conventional steel framing. The interior features rammed-earth partition walls, acoustic timber slat ceilings, and a grand stair that doubles as informal seating for lectures and performances.",
    image: "/images/project-2.png",
  },
  {
    slug: "penthouse-noir",
    title: "Penthouse Noir",
    year: "2024",
    location: "Manhattan, NY",
    category: "residential",
    brief:
      "A moody, material-rich penthouse designed as an intimate urban retreat above the skyline.",
    description:
      "Penthouse Noir occupies the top two floors of a Tribeca tower, offering 360-degree skyline views through floor-to-ceiling glass. The design leans into a dark, cinematic palette: smoked oak floors, blackened-steel built-ins, and Pietra Cardosa stone surfaces create a cocoon-like atmosphere that contrasts with the luminous panorama. A floating staircase in patinated bronze connects the entertaining level to a private roof terrace with a heated infinity pool. Indirect cove lighting throughout shifts from warm amber to cool moonlight via a circadian control system.",
    image: "/images/project-3.png",
  },
];

export const categories = [
  "all",
  "residential",
  "commercial",
  "institutional",
  "renovation",
] as const;

export type Category = (typeof categories)[number];
