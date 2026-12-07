import type { CommunityPostKind } from "@/integrations/supabase/database.types";
import type { CommentWithAuthor, PostWithAuthor } from "@/services/community";
import type { FeedFilters, FeedSort } from "@/services/community";

import reliefImage from "@/assets/demo/community-relief.jpg";
import roadImage from "@/assets/demo/community-road.jpg";
import streetlightImage from "@/assets/demo/community-streetlight.jpg";
import waterloggingImage from "@/assets/demo/community-waterlogging.jpg";

export const DEMO_POST_PREFIX = "demo-";

export const isDemoPost = (id: string) => id.startsWith(DEMO_POST_PREFIX);

const hoursAgo = (h: number) => new Date(Date.now() - h * 3600_000).toISOString();

function author(
  id: string,
  bn: string,
  en: string,
  username: string,
): PostWithAuthor["author"] {
  return { id, full_name: en, full_name_bn: bn, username, avatar_url: null };
}

/**
 * Seeded demo feed with photos. Used when the live feed has nothing to show
 * (fresh Supabase project, filtered-out view, or tables not provisioned yet),
 * so the community experience is always demonstrable.
 */
export const DEMO_POSTS: PostWithAuthor[] = [
  {
    id: `${DEMO_POST_PREFIX}waterlogging`,
    user_id: `${DEMO_POST_PREFIX}user-1`,
    kind: "report" as CommunityPostKind,
    title: "அயனாவரத்தில் தண்ணீர் தேங்கி போக்குவரத்து நிறுத்தம்",
    title_en: "Waterlogging in Ayanavaram; traffic disrupted",
    body:
      "இரவு தொடர் மழையால் அயனாவரம் சாலையில் நீர் தேங்கியுள்ளது. பள்ளி மாணவர்கள் பாதிப்பு அடைந்துள்ளனர். வடிகால் சீரமைக்க மாநகராட்சி தலையீடு தேவை.",
    body_en:
      "Heavy overnight rain has submerged roads in Ayanavaram. School children are affected and the corporation needs to clear the drains urgently.",
    location: "அயனாவரம் · Ayanavaram, சென்னை · Chennai",
    district: "Chennai",
    tags: ["நீர்த்தேக்கம்", "waterlogging", "drainage"],
    image_urls: [waterloggingImage],
    level: "high",
    status: "verified",
    support_count: 342,
    comment_count: 2,
    created_at: hoursAgo(3),
    updated_at: hoursAgo(3),
    author: author(`${DEMO_POST_PREFIX}user-1`, "நஃபீசா ரஹ்மான்", "Nafisa Rahman", "nafisa"),
  },
  {
    id: `${DEMO_POST_PREFIX}road`,
    user_id: `${DEMO_POST_PREFIX}user-2`,
    kind: "report" as CommunityPostKind,
    title: "சேதமடைந்த சாலையில் பெரிய பள்ளம், விபத்து அபாயம்",
    title_en: "Open pit on a broken road is causing accidents",
    body:
      "அக்ராபாத் பகுதியில் சீரமைப்புப் பணிகளை முடிக்காமல் ஒப்பந்ததாரர் சென்றுவிட்டார். இரவில் பள்ளம் தெரியாததால் ஏற்கெனவே இரண்டு மோட்டார் சைக்கிள் விபத்துகள் நடந்துள்ளன. தடுப்புகள் அமைத்து விரைவில் பழுதுபார்க்க வேண்டும்.",
    body_en:
      "The contractor left the repair work unfinished in Agrabad. The pit is invisible at night and two motorcycle accidents have already happened. Barricades and immediate repair are needed.",
    location: "அக்ராபாத் · Agrabad, டபுள் மூரிங் · Double Mooring",
    district: "Chattogram",
    tags: ["சாலை", "road", "safety"],
    image_urls: [roadImage],
    level: "moderate",
    status: "pending",
    support_count: 128,
    comment_count: 1,
    created_at: hoursAgo(9),
    updated_at: hoursAgo(9),
    author: author(`${DEMO_POST_PREFIX}user-2`, "தன்வீர் ஹசன்", "Tanvir Hasan", "tanvir"),
  },
  {
    id: `${DEMO_POST_PREFIX}streetlight`,
    user_id: `${DEMO_POST_PREFIX}user-3`,
    kind: "emergency" as CommunityPostKind,
    title: "இருண்ட சாலையில் வழிப்பறி அதிகரிப்பு",
    title_en: "Muggings rising on an unlit street",
    body:
      "ஷாஜலால் புறநகரின் முக்கிய சாலையிலுள்ள விளக்குகள் இரண்டு வாரங்களாகப் பழுதடைந்துள்ளன. மாலைக்குப் பிறகு தனியாகச் செல்வது ஆபத்தானது; கடந்த வாரம் மூன்று வழிப்பறிகள் நடந்துள்ளன. விளக்குகளைச் சீரமைத்து ரோந்துப் பணியை அதிகரிக்க வேண்டும்.",
    body_en:
      "Street lamps on the main road of Shahjalal Upashahar have been dead for two weeks. Walking alone after dusk is risky and three muggings happened last week. Lamps must be fixed and patrols increased.",
    location: "புறநகர் · Upashahar, சில்ஹெட் சதர் · Sylhet Sadar",
    district: "Sylhet",
    tags: ["பாதுகாப்பு", "safety", "streetlight"],
    image_urls: [streetlightImage],
    level: "critical",
    status: "pending",
    support_count: 517,
    comment_count: 1,
    created_at: hoursAgo(20),
    updated_at: hoursAgo(20),
    author: author(`${DEMO_POST_PREFIX}user-3`, "சாதியா இஸ்லாம்", "Sadia Islam", "sadia"),
  },
  {
    id: `${DEMO_POST_PREFIX}relief`,
    user_id: `${DEMO_POST_PREFIX}user-4`,
    kind: "event" as CommunityPostKind,
    title: "சனிக்கிழமை நிவாரணப் பொருட்களும் சுத்தமான குடிநீரும் வழங்கப்படும்",
    title_en: "Relief and clean water distribution on Saturday",
    body:
      "உள்ளூர் தன்னார்வலர்கள் சனிக்கிழமை காலை 9 மணி முதல் மதியம் 1 மணி வரை நிவாரணப் பொருட்களையும் சுத்தமான குடிநீரையும் வழங்குவார்கள். தன்னார்வலராக இணைய விரும்பினால் கருத்தில் தெரிவிக்கவும்.",
    body_en:
      "Local volunteers will distribute relief kits and clean water on Saturday from 9am to 1pm. Comment below if you want to join as a volunteer.",
    location: "காலிஷ்பூர் · Khalishpur, காலிஷ்பூர் · Khalishpur",
    district: "Khulna",
    tags: ["நிவாரணம்", "relief", "volunteer"],
    image_urls: [reliefImage],
    level: "moderate",
    status: "verified",
    support_count: 89,
    comment_count: 1,
    created_at: hoursAgo(30),
    updated_at: hoursAgo(30),
    author: author(`${DEMO_POST_PREFIX}user-4`, "ரூபெல் அகமது", "Rubel Ahmed", "rubel"),
  },
];

export const DEMO_COMMENTS: Record<string, CommentWithAuthor[]> = {
  [`${DEMO_POST_PREFIX}waterlogging`]: [
    {
      id: `${DEMO_POST_PREFIX}c1`,
      post_id: `${DEMO_POST_PREFIX}waterlogging`,
      user_id: `${DEMO_POST_PREFIX}user-2`,
      body: "காஜிபாரா பகுதியிலும் இதே நிலை · Same situation in Kazipara.",
      created_at: hoursAgo(2),
      author: author(`${DEMO_POST_PREFIX}user-2`, "தன்வீர் ஹசன்", "Tanvir Hasan", "tanvir"),
    } as CommentWithAuthor,
    {
      id: `${DEMO_POST_PREFIX}c2`,
      post_id: `${DEMO_POST_PREFIX}waterlogging`,
      user_id: `${DEMO_POST_PREFIX}user-3`,
      body: "நகராட்சியில் புகார் அளித்துள்ளேன் · Filed a complaint with the city corporation.",
      created_at: hoursAgo(1),
      author: author(`${DEMO_POST_PREFIX}user-3`, "சாதியா இஸ்லாம்", "Sadia Islam", "sadia"),
    } as CommentWithAuthor,
  ],
  [`${DEMO_POST_PREFIX}road`]: [
    {
      id: `${DEMO_POST_PREFIX}c3`,
      post_id: `${DEMO_POST_PREFIX}road`,
      user_id: `${DEMO_POST_PREFIX}user-4`,
      body: "இரவில் தடுப்புகள் அமைக்க வேண்டும் · Barricades are needed at night.",
      created_at: hoursAgo(6),
      author: author(`${DEMO_POST_PREFIX}user-4`, "ரூபெல் அகமது", "Rubel Ahmed", "rubel"),
    } as CommentWithAuthor,
  ],
  [`${DEMO_POST_PREFIX}streetlight`]: [
    {
      id: `${DEMO_POST_PREFIX}c4`,
      post_id: `${DEMO_POST_PREFIX}streetlight`,
      user_id: `${DEMO_POST_PREFIX}user-1`,
      body: "காவல் நிலையத்தில் பொதுப் பதிவு செய்யப்பட்டுள்ளது · A general diary has been filed.",
      created_at: hoursAgo(12),
      author: author(`${DEMO_POST_PREFIX}user-1`, "நஃபீசா ரஹ்மான்", "Nafisa Rahman", "nafisa"),
    } as CommentWithAuthor,
  ],
  [`${DEMO_POST_PREFIX}relief`]: [
    {
      id: `${DEMO_POST_PREFIX}c5`,
      post_id: `${DEMO_POST_PREFIX}relief`,
      user_id: `${DEMO_POST_PREFIX}user-2`,
      body: "நான் தன்னார்வலராக இருக்க விரும்புகிறேன் · I would like to volunteer.",
      created_at: hoursAgo(20),
      author: author(`${DEMO_POST_PREFIX}user-2`, "தன்வீர் ஹசன்", "Tanvir Hasan", "tanvir"),
    } as CommentWithAuthor,
  ],
};

/** Client-side equivalent of the server feed query, for the demo dataset. */
export function filterDemoPosts(
  posts: PostWithAuthor[],
  filters: FeedFilters = {},
): PostWithAuthor[] {
  let list = [...posts];
  if (filters.mine) return [];
  if (filters.kind && filters.kind !== "all") list = list.filter((p) => p.kind === filters.kind);
  if (filters.district) list = list.filter((p) => p.district === filters.district);

  const term = filters.search?.trim().toLowerCase();
  if (term) {
    list = list.filter((p) =>
      [p.title, p.title_en, p.body, p.body_en, p.location, p.district, ...p.tags]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(term)),
    );
  }

  const sort: FeedSort = filters.sort ?? "recent";
  list.sort((a, b) => {
    if (sort === "top") return b.support_count - a.support_count;
    if (sort === "discussed") return b.comment_count - a.comment_count;
    return b.created_at.localeCompare(a.created_at);
  });
  return list;
}
