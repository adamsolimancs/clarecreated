/**
 * Everything Clare might want to change (links, handles, deals, copy) lives here.
 * Components only decide how it looks.
 */

/** The www address, because Vercel redirects the bare domain to it. */
export const siteUrl = "https://www.clarecreated.com";
export const siteName = "clarecreated";
export const siteDescription =
  "Delicious recipes, cooking tips, and lifestyle fun from @clarecreated. Follow on Instagram and TikTok for daily food inspo!";
export const contactEmail = "itsclarecreated@gmail.com";
export const youtubeChannelId = "UCrHxkE_OKQgT3_6232vTXkA";

export const navLinks = [
  { label: "recipes", href: "/recipes" },
  { label: "about me", href: "/about" },
  { label: "deals", href: "/#deals" },
  { label: "contact", href: "#contact" },
];

export type SocialPlatform = "instagram" | "tiktok" | "youtube";

export type Social = {
  platform: SocialPlatform;
  name: string;
  handle: string;
  href: string;
  detail: string;
};

export const socials: Social[] = [
  {
    platform: "instagram",
    name: "Instagram",
    handle: "@clarecreated",
    href: "https://www.instagram.com/clarecreated/",
    detail: "100k+ followers",
  },
  {
    platform: "tiktok",
    name: "TikTok",
    handle: "@claredodo",
    href: "https://www.tiktok.com/@claredodo",
    detail: "60k+ followers",
  },
  {
    platform: "youtube",
    name: "YouTube",
    handle: "@clarecreated",
    href: "https://www.youtube.com/@clarecreated",
    detail: "shorts + vlogs",
  },
];

export const kitchenPlaylist = {
  title: "kitchen dance party",
  href: "https://open.spotify.com/playlist/0t1WOwhBf6SQaeguY3VqiR",
};

/** `videoIds` are the covers shown on the home page, in playlist order. */
export const series = [
  {
    title: "overnight oats",
    description: "jars of creamy oats, fresh fruit, and crunchy toppings for effortless mornings.",
    playlistId: "PLcd5X5BBJ-1yDRK9vbBUlbpa1saOFqwH2",
    videoIds: ["5iqJQA_yg7c", "E842fjfzvWA"],
  },
  {
    title: "bagels",
    description: "chewy, golden bagels with playful toppings for your favorite coffee chats.",
    playlistId: "PLcd5X5BBJ-1wHZzdZxdM4NbsLLDHZoUBI",
    videoIds: ["9qiBJXXQWG4", "Q8FQtlLu45Q", "4QUeLIKpuTU", "gaRZA52j8hQ"],
  },
];

/** Fill the home page wall if the YouTube feed is down or short. */
export const favoriteVideos = [
  { id: "tXpueeUKVO4", title: "homemade matcha lemonade" },
  { id: "5iqJQA_yg7c", title: "chocolate & strawberry overnight oats" },
  { id: "9qiBJXXQWG4", title: "pb & j cream cheese bagel" },
  { id: "E842fjfzvWA", title: "apple cinnamon overnight oats" },
];

export const instagramPicks = [
  { title: "2 ingredient watermelon sorbet", href: "https://www.instagram.com/p/DMqJknqMbhZ/" },
  { title: "cucumber spiral salad", href: "https://www.instagram.com/p/DPAJ-WdDn31/" },
];

export type Deal = {
  title: string;
  description: string;
  href: string;
  action: string;
  /** Only for deals where the shopper types a code at checkout. */
  code?: string;
};

export const deals: Deal[] = [
  {
    title: "kitchen & apartment essentials",
    description: "my favorite cooking tools and home staples, with new finds and restocks added weekly.",
    href: "https://www.amazon.com/shop/clarecreated?ref_=cm_sw_r_apin_aipsfshop_aipsfclarecreated_FS00Z55XDWZD69JDJX76&language=en_US",
    action: "Shop my Amazon",
  },
  {
    title: "NuGo protein bars",
    description: "a discount on my favorite protein bars and healthy snacks, like chocolate pretzel and cookie dough.",
    href: "https://nugonutrition.com/Clare",
    action: "Save on NuGo",
  },
  {
    title: "Caraway kitchenware",
    description: "10% off non-toxic ceramic cookware and bakeware, so your stovetop looks as good as it cooks.",
    href: "https://rstr.co/caraway/47874",
    action: "Shop Caraway",
    code: "clare",
  },
];
