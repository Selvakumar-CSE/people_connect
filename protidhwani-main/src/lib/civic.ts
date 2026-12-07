export type PostKind =
  | "report"
  | "emergency"
  | "verified"
  | "discussion"
  | "rights"
  | "missing"
  | "poll"
  | "event";

export type Post = {
  id: string;
  kind: PostKind;
  author: { id?: string; bn: string; en: string; initials: string; verified: boolean };
  location: { bn: string; en: string };
  time: { bn: string; en: string };
  title: { bn: string; en: string };
  body: { bn: string; en: string };
  tags: { bn: string; en: string }[];
  support: number;
  comments: number;
  status: "verified" | "pending" | "disputed";
  level?: "critical" | "high" | "moderate";
  evidence?: number;
  /** 1:1 demo media rendered in the feed card. */
  images?: string[];
};

import gasLeakImage from "@/assets/demo/explore-gasleak.jpg";
import trafficImage from "@/assets/demo/explore-traffic.jpg";
import missingImage from "@/assets/demo/explore-missing.jpg";
import legalImage from "@/assets/demo/explore-legal.jpg";
import pollImage from "@/assets/demo/explore-poll.jpg";
import reliefImage from "@/assets/demo/community-relief.jpg";
import roadImage from "@/assets/demo/community-road.jpg";
import streetlightImage from "@/assets/demo/community-streetlight.jpg";
import waterloggingImage from "@/assets/demo/community-waterlogging.jpg";

export const kindMeta: Record<
  PostKind,
  { bn: string; en: string; tone: "brand" | "emergency" | "verified" | "warning" }
> = {
  report: { bn: "புகார்", en: "Report", tone: "brand" },
  emergency: { bn: "அவசரம்", en: "Emergency", tone: "emergency" },
  verified: { bn: "சரிபார்க்கப்பட்ட தகவல்", en: "Verified Info", tone: "verified" },
  discussion: { bn: "கலந்துரையாடல்", en: "Discussion", tone: "brand" },
  rights: { bn: "உரிமைகள்", en: "Rights", tone: "verified" },
  missing: { bn: "காணாமல் போனவர்", en: "Missing Person", tone: "warning" },
  poll: { bn: "கருத்துக்கணிப்பு", en: "Poll", tone: "brand" },
  event: { bn: "நிகழ்வு", en: "Event", tone: "warning" },
};

export const posts: Post[] = [
  {
    id: "1",
    images: [gasLeakImage, roadImage, streetlightImage],
    kind: "emergency",
    author: { id: "demo-rumana", bn: "ருமானா ஹக்", en: "Rumana Haque", initials: "ரு", verified: true },
    location: { bn: "அயனாவரம், சென்னை", en: "Ayanavaram, Chennai" },
    time: { bn: "4 நிமிடங்களுக்கு முன்பு", en: "4 minutes ago" },
    title: {
      bn: "எரிவாயு கசிவால் தீ விபத்து அபாயம்",
      en: "Fire risk from gas leak on main road",
    },
    body: {
      bn: "முக்கிய சாலையோர எரிவாயுக் குழாயில் கசிவு கண்டறியப்பட்டுள்ளது. தீயணைப்புத் துறைக்குத் தெரிவிக்கப்பட்டுள்ளது; அந்தப் பகுதியைத் தவிர்க்கவும்.",
      en: "A gas line leak has been detected beside the main road. Fire service notified — please avoid the area.",
    },
    tags: [
      { bn: "தீ அபாயம்", en: "Fire risk" },
      { bn: "அயனாவரம்", en: "Ayanavaram" },
    ],
    support: 412,
    comments: 63,
    status: "verified",
    level: "critical",
    evidence: 3,
  },
  {
    id: "2",
    images: [trafficImage],
    kind: "verified",
    author: { id: "demo-traffic-unit", bn: "நகரப் போக்குவரத்துப் பிரிவு", en: "City Traffic Unit", initials: "ந", verified: true },
    location: { bn: "காந்திபுரம், கோயம்புத்தூர்", en: "Gandhipuram, Coimbatore" },
    time: { bn: "25 நிமிடங்களுக்கு முன்பு", en: "25 minutes ago" },
    title: {
      bn: "மாற்றுப் பாதை திறக்கப்பட்டுள்ளது",
      en: "Alternate route opened for evening commute",
    },
    body: {
      bn: "பழுதுபார்க்கும் பணிகளால் இன்று இரவு 10 மணி வரை இரண்டு வழித்தடங்கள் மூடப்பட்டிருக்கும். மாற்றுப் பாதை வரைபடத்தில் சேர்க்கப்பட்டுள்ளது.",
      en: "Two lanes stay closed until 10 PM for repairs. The alternate route is now marked on the safety map.",
    },
    tags: [
      { bn: "போக்குவரத்து", en: "Traffic" },
      { bn: "சரிபார்க்கப்பட்டது", en: "Verified" },
    ],
    support: 1284,
    comments: 96,
    status: "verified",
    evidence: 1,
  },
  {
    id: "3",
    images: [missingImage, waterloggingImage],
    kind: "missing",
    author: { id: "demo-afsana", bn: "அஃப்சானா மீம்", en: "Afsana Mim", initials: "அ", verified: false },
    location: { bn: "மதுரை", en: "Madurai" },
    time: { bn: "1 மணி நேரத்திற்கு முன்பு", en: "1 hour ago" },
    title: { bn: "காணவில்லை: தன்வீர், வயது 12", en: "Missing: Tanvir, age 12" },
    body: {
      bn: "நேற்று மாலை முதல் காணவில்லை. நீல நிறப் பள்ளிச் சீருடை அணிந்திருந்தார். தகவல் தெரிந்தால் தெரிவிக்கவும்.",
      en: "Missing since yesterday afternoon, wearing a blue school uniform. Please share any information.",
    },
    tags: [
      { bn: "காணவில்லை", en: "Missing" },
      { bn: "குழந்தை", en: "Child" },
    ],
    support: 3120,
    comments: 214,
    status: "pending",
    level: "high",
    evidence: 2,
  },
  {
    id: "4",
    images: [legalImage],
    kind: "rights",
    author: { id: "demo-legal-aid", bn: "குடிமக்கள் சட்ட உதவி", en: "Citizen Legal Aid", initials: "கு", verified: true },
    location: { bn: "திருச்சிராப்பள்ளி", en: "Tiruchirappalli" },
    time: { bn: "3 மணி நேரத்திற்கு முன்பு", en: "3 hours ago" },
    title: {
      bn: "தொழிலாளர்களுக்கான நிலுவை ஊதியத்தைப் பெறும் வழிகள்",
      en: "How to recover unpaid wages legally",
    },
    body: {
      bn: "தொழிலாளர் நீதிமன்றத்தில் புகார் அளிப்பதற்கான படிகளும் தேவையான ஆவணங்களின் சரிபார்க்கப்பட்ட பட்டியலும்.",
      en: "Verified checklist of documents and the step-by-step process for filing at the labour court.",
    },
    tags: [
      { bn: "தொழிலாளர் உரிமைகள்", en: "Labour rights" },
      { bn: "சட்டம்", en: "Legal" },
    ],
    support: 878,
    comments: 41,
    status: "verified",
  },
  {
    id: "5",
    images: [pollImage, reliefImage, waterloggingImage, roadImage, streetlightImage],
    kind: "poll",
    author: { id: "demo-ward19", bn: "வார்டு 19 சமூகம்", en: "Ward 19 Community", initials: "வா", verified: false },
    location: { bn: "சேலம்", en: "Salem" },
    time: { bn: "5 மணி நேரத்திற்கு முன்பு", en: "5 hours ago" },
    title: {
      bn: "உங்கள் பகுதியில் உள்ள மிகப்பெரிய பிரச்சினை எது?",
      en: "What is the biggest problem in your area?",
    },
    body: {
      bn: "நீர்த்தேக்கம் · தெருவிளக்குகள் · கழிவு மேலாண்மை · பாதுகாப்பு — உங்கள் கருத்தைப் பகிருங்கள்; முடிவுகள் நகராட்சிக்கு அனுப்பப்படும்.",
      en: "Waterlogging · Street lights · Waste · Safety — results will be forwarded to the city corporation.",
    },
    tags: [
      { bn: "கருத்துக்கணிப்பு", en: "Poll" },
      { bn: "வார்டு 19", en: "Ward 19" },
    ],
    support: 642,
    comments: 130,
    status: "pending",
  },
];

export const quickActions = [
  { icon: "🚨", bn: "அவசர உதவி", en: "SOS", to: "/emergency", tone: "emergency" },
  { icon: "📢", bn: "சம்பவத்தைப் புகாரளி", en: "Report Incident", to: "/community", tone: "brand" },
  { icon: "⚠️", bn: "தவறான தகவல்", en: "Report Misinformation", to: "/explore", tone: "warning" },
  { icon: "👤", bn: "காணாமல் போனவர்", en: "Missing Person", to: "/community", tone: "warning" },
  { icon: "🚓", bn: "வாகனத்தைச் சரிபார்", en: "Verify Vehicle", to: "/vehicle", tone: "verified" },
  { icon: "🛡️", bn: "உரிமைகளும் சட்ட உதவியும்", en: "Rights & Legal Help", to: "/rights", tone: "verified" },
  { icon: "📍", bn: "அருகிலுள்ள எச்சரிக்கைகள்", en: "Nearby Alerts", to: "/explore", tone: "brand" },
  { icon: "🗺️", bn: "பாதுகாப்பு வரைபடம்", en: "Safety Map", to: "/map", tone: "brand" },
] as const;

export const composerOptions = [
  { icon: "📢", bn: "புகார்", en: "Report" },
  { icon: "❓", bn: "கேள்வி", en: "Ask" },
  { icon: "💬", bn: "கலந்துரையாடு", en: "Discuss" },
  { icon: "🚨", bn: "அவசரம்", en: "Emergency" },
  { icon: "🛡️", bn: "உரிமைகள்", en: "Rights" },
  { icon: "👤", bn: "காணவில்லை", en: "Missing" },
  { icon: "🚦", bn: "போக்குவரத்து", en: "Traffic" },
  { icon: "✊", bn: "போராட்டம்", en: "Protest" },
  { icon: "🖼️", bn: "ஊடகம்", en: "Media" },
] as const;

export type PostComment = {
  id: string;
  author: { id?: string; bn: string; en: string; initials: string };
  time: { bn: string; en: string };
  body: { bn: string; en: string };
};

/** Demo discussion threads for the Explore post detail pages. */
export const postComments: Record<string, PostComment[]> = {
  "1": [
    {
      id: "1-c1",
      author: { bn: "தீயணைப்புப் பிரிவு", en: "Fire Service Unit", initials: "தீ" },
      time: { bn: "2 நிமிடங்களுக்கு முன்பு", en: "2 minutes ago" },
      body: {
        bn: "இரண்டு குழுக்கள் சம்பவ இடத்தை அடைந்துள்ளன; எரிவாயு விநியோகம் நிறுத்தப்பட்டுள்ளது.",
        en: "Two units have reached the site and the gas supply has been shut off.",
      },
    },
    {
      id: "1-c2",
      author: { bn: "சப்பீர் அகமது", en: "Sabbir Ahmed", initials: "ச" },
      time: { bn: "5 நிமிடங்களுக்கு முன்பு", en: "5 minutes ago" },
      body: {
        bn: "மிர்பூர் 10 வட்டச் சந்திப்பைத் தவிர்த்து காஜிபாரா வழியாகச் செல்லுங்கள்.",
        en: "Avoid the Mirpur 10 roundabout and take the Kazipara route instead.",
      },
    },
  ],
  "2": [
    {
      id: "2-c1",
      author: { bn: "நுஸ்ரத் ஜஹான்", en: "Nusrat Jahan", initials: "நு" },
      time: { bn: "10 நிமிடங்களுக்கு முன்பு", en: "10 minutes ago" },
      body: {
        bn: "மாற்றுப் பாதையில் போக்குவரத்து நெரிசல் குறைவாக உள்ளது; தகவலுக்கு நன்றி.",
        en: "The alternate route is much clearer, thanks for the update.",
      },
    },
  ],
  "3": [
    {
      id: "3-c1",
      author: { bn: "ரூபெல் ஹொசைன்", en: "Rubel Hossain", initials: "ரு" },
      time: { bn: "40 நிமிடங்களுக்கு முன்பு", en: "40 minutes ago" },
      body: {
        bn: "காவல் நிலையத்தில் பொதுப் பதிவு செய்துவிட்டீர்களா? தேவைப்பட்டால் உதவுகிறேன்.",
        en: "Has a general diary been filed? I can help if needed.",
      },
    },
    {
      id: "3-c2",
      author: { id: "demo-afsana", bn: "அஃப்சானா மீம்", en: "Afsana Mim", initials: "அ" },
      time: { bn: "20 நிமிடங்களுக்கு முன்பு", en: "20 minutes ago" },
      body: {
        bn: "ஆம், கோத்வாலி காவல் நிலையத்தில் பொதுப் பதிவு செய்யப்பட்டுள்ளது. படத்தை அனைவருடனும் பகிருங்கள்.",
        en: "Yes, a diary is filed at Kotwali. Please share the photo widely.",
      },
    },
  ],
  "4": [
    {
      id: "4-c1",
      author: { bn: "தொழிலாளர் ஒற்றுமை", en: "Sromik Oikko", initials: "தொ" },
      time: { bn: "1 மணி நேரத்திற்கு முன்பு", en: "1 hour ago" },
      body: {
        bn: "பணி நியமனக் கடிதம் மற்றும் வருகைப் பதிவேட்டின் நகல்களைப் பாதுகாப்பது அவசியம்.",
        en: "Keeping a copy of the appointment letter and attendance register is essential.",
      },
    },
  ],
  "5": [
    {
      id: "5-c1",
      author: { id: "demo-ward19", bn: "வார்டு 19 சமூகம்", en: "Ward 19 Community", initials: "வா" },
      time: { bn: "3 மணி நேரத்திற்கு முன்பு", en: "3 hours ago" },
      body: {
        bn: "இதுவரை நீர்த்தேக்கப் பிரச்சினைக்கே அதிக வாக்குகள் கிடைத்துள்ளன.",
        en: "Waterlogging is leading the vote so far.",
      },
    },
  ],
};

const FEED_AREAS = [
  { bn: "உத்தரா செக்டர் 7, டாக்கா", en: "Uttara Sector 7, Dhaka" },
  { bn: "அக்ராபாத், சிட்டகாங்", en: "Agrabad, Chattogram" },
  { bn: "ஜிந்தாபஜார், சில்ஹெட்", en: "Zindabazar, Sylhet" },
  { bn: "சோனாடாங்கா, குல்னா", en: "Sonadanga, Khulna" },
  { bn: "சாஹெப் பஜார், ராஜ்ஷாஹி", en: "Saheb Bazar, Rajshahi" },
  { bn: "போகுரா சதர்", en: "Bogura Sadar" },
  { bn: "கோத்வாலி, பரிசால்", en: "Kotwali, Barishal" },
  { bn: "மெடிக்கல் சந்திப்பு, ரங்க்பூர்", en: "Medical More, Rangpur" },
];

const FEED_TIMES = [
  { bn: "7 மணி நேரத்திற்கு முன்பு", en: "7 hours ago" },
  { bn: "11 மணி நேரத்திற்கு முன்பு", en: "11 hours ago" },
  { bn: "15 மணி நேரத்திற்கு முன்பு", en: "15 hours ago" },
  { bn: "1 நாளுக்கு முன்பு", en: "1 day ago" },
  { bn: "2 நாட்களுக்கு முன்பு", en: "2 days ago" },
  { bn: "3 நாட்களுக்கு முன்பு", en: "3 days ago" },
];

/**
 * Paginated demo feed. The five hand-written posts stay on top, followed by
 * area-shifted variants so infinite scroll on /explore has enough material.
 */
export const feedPosts: Post[] = [
  ...posts,
  ...Array.from({ length: 24 }, (_, i) => {
    const base = posts[i % posts.length];
    const area = FEED_AREAS[i % FEED_AREAS.length];
    const time = FEED_TIMES[i % FEED_TIMES.length];
    const page = Math.floor(i / posts.length) + 2;
    return {
      ...base,
      id: `${base.id}-${page}`,
      location: area,
      time,
      support: Math.max(12, Math.round(base.support * (0.35 + ((i * 7) % 9) / 10))),
      comments: Math.max(3, Math.round(base.comments * (0.3 + ((i * 5) % 8) / 10))),
      title: {
        bn: `${base.title.bn} — ${area.bn}`,
        en: `${base.title.en} — ${area.en}`,
      },
      images: base.images ? base.images.slice(0, ((i % 3) + 1)) : undefined,
    } satisfies Post;
  }),
];
