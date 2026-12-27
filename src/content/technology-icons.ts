export type TechnologyIcon = {
  iconLight: string;
  iconDark?: string;
  /** When true, wrap the icon in a neutral surface for contrast on brand cards. */
  logoSafeSurface?: boolean;
};

/**
 * Exact display-name → local artwork for technology badges.
 * See docs/assets-guide.md and public/icons/technologies/notices.txt for sources.
 */
export const technologyIcons: Record<string, TechnologyIcon> = {
  "Next.js": {
    iconLight: "/icons/technologies/nextjs.svg",
    iconDark: "/icons/technologies/nextjs-dark.svg",
  },
  React: { iconLight: "/icons/technologies/react.svg" },
  "Payload CMS": {
    iconLight: "/icons/technologies/payloadcms.svg",
    iconDark: "/icons/technologies/payloadcms-dark.svg",
  },
  PostgreSQL: { iconLight: "/icons/technologies/postgresql.svg" },
  TypeScript: { iconLight: "/icons/technologies/typescript.svg" },
  Drizzle: { iconLight: "/icons/technologies/drizzle.svg" },
  Zod: { iconLight: "/icons/technologies/zod.svg" },
  "Objective-C": {
    iconLight: "/icons/technologies/objective-c.svg",
    iconDark: "/icons/technologies/objective-c-dark.svg",
  },
  AppKit: {
    iconLight: "/icons/technologies/appkit.svg",
    iconDark: "/icons/technologies/appkit-dark.svg",
  },
  IOBluetooth: {
    iconLight: "/icons/technologies/iobluetooth.svg",
    iconDark: "/icons/technologies/iobluetooth-dark.svg",
  },
  Python: { iconLight: "/icons/technologies/python.svg" },
  OpenCV: { iconLight: "/icons/technologies/opencv.svg" },
  MediaPipe: { iconLight: "/icons/technologies/mediapipe.svg" },
  NumPy: { iconLight: "/icons/technologies/numpy.svg" },
  Pillow: { iconLight: "/icons/technologies/pillow.png" },
  Pandas: { iconLight: "/icons/technologies/pandas.svg", logoSafeSurface: true },
  Streamlit: { iconLight: "/icons/technologies/streamlit.svg", logoSafeSurface: true },
  Plotly: { iconLight: "/icons/technologies/plotly.svg" },
  Prophet: {
    iconLight: "/icons/technologies/prophet.svg",
    iconDark: "/icons/technologies/prophet-dark.svg",
  },
  "C++17": { iconLight: "/icons/technologies/cplusplus.svg", logoSafeSurface: true },
  "POSIX IPC": {
    iconLight: "/icons/technologies/posix-ipc.svg",
    iconDark: "/icons/technologies/posix-ipc-dark.svg",
  },
  pthreads: {
    iconLight: "/icons/technologies/pthreads.svg",
    iconDark: "/icons/technologies/pthreads-dark.svg",
  },
  CMake: { iconLight: "/icons/technologies/cmake.svg", logoSafeSurface: true },
  Express: {
    iconLight: "/icons/technologies/express.svg",
    iconDark: "/icons/technologies/express-dark.svg",
  },
  JavaScript: { iconLight: "/icons/technologies/javascript.svg", logoSafeSurface: true },
  MySQL: { iconLight: "/icons/technologies/mysql.svg", logoSafeSurface: true },
  Vercel: {
    iconLight: "/icons/technologies/vercel.svg",
    iconDark: "/icons/technologies/vercel-dark.svg",
  },
  Neon: {
    iconLight: "/icons/technologies/neon.svg",
    iconDark: "/icons/technologies/neon-dark.svg",
  },
  "Cloudflare R2": {
    iconLight: "/icons/technologies/cloudflare-r2.svg",
    logoSafeSurface: true,
  },
  Turnstile: {
    iconLight: "/icons/technologies/turnstile.svg",
    logoSafeSurface: true,
  },
  "Streamlit Community Cloud": {
    iconLight: "/icons/technologies/streamlit-community-cloud.svg",
    logoSafeSurface: true,
  },
  Supabase: { iconLight: "/icons/technologies/supabase.svg", logoSafeSurface: true },
  Railway: {
    iconLight: "/icons/technologies/railway.svg",
    iconDark: "/icons/technologies/railway-dark.svg",
  },
  Aiven: {
    iconLight: "/icons/technologies/aiven.svg",
    iconDark: "/icons/technologies/aiven-dark.svg",
    logoSafeSurface: true,
  },
};
