/**
 * Single source of truth for app navigation. Every surface (bottom tab bar,
 * desktop side rail, composer shortcuts, quick actions) reads from here so the
 * app always links to routes that actually exist.
 */

export interface NavItem {
  to: string;
  bn: string;
  en: string;
}

/** Primary tabs — mirrored in the mobile bottom bar and desktop rail. */
export const PRIMARY_NAV = [
  { to: "/dashboard", bn: "முகப்பு", en: "Home" },
  { to: "/explore", bn: "ஆராய்ச்சி", en: "Explore" },
  { to: "/map", bn: "வரைபடம்", en: "Map" },
  { to: "/community", bn: "சமூகமக்கள்", en: "Community" },
  { to: "/profile", bn: "சுயவிவரம்", en: "Profile" },
] as const satisfies readonly NavItem[];

/** Secondary civic tools — desktop rail plus the mobile "More" sheet. */
export const TOOLS_NAV = [
  { to: "/report", bn: "சம்பவ அறிக்கை", en: "Report incident" },
  { to: "/verify", bn: "தகவல் சரிபார்ப்பு", en: "Verify information" },
  { to: "/emergency", bn: "அவசர உதவி", en: "Emergency" },
  { to: "/rights", bn: "உரிமைகள்", en: "Rights" },
  { to: "/protest", bn: "பாதுகாப்பு முறை", en: "Safety Mode" },
  { to: "/friends", bn: "நண்பர்கள்", en: "Friends" },
  { to: "/messages", bn: "செய்திகள்", en: "Messages" },
  { to: "/todos", bn: "பணிகள்", en: "Todos" },
  { to: "/vehicle", bn: "வாகனம் சரிபார்ப்பு", en: "Verify Vehicle" },
  { to: "/complaints", bn: "புகார்கள்", en: "Complaints" },
  { to: "/account", bn: "கணக்கு", en: "Account" },
] as const satisfies readonly NavItem[];

/** Composer shortcuts → the route that actually handles each civic action. */
export const COMPOSER_ROUTES: Record<string, string> = {
  Report: "/report",
  Ask: "/community",
  Discuss: "/community",
  Emergency: "/emergency",
  Rights: "/rights",
  Missing: "/community",
  Traffic: "/map",
  Protest: "/protest",
  Media: "/community",
};

/** Treats `/community/abc` as active for the `/community` tab. */
export function isActivePath(pathname: string, to: string): boolean {
  if (to === "/") return pathname === "/";
  return pathname === to || pathname.startsWith(`${to}/`);
}
