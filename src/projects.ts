// All the content for the projects section lives here.
// To add a project, copy one of the objects below and fill it in, then run `npm run build`.

export type ProjectTag = "web" | "mobile" | "desktop" | "backend" | "bot";

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  name: string;
  /** One line, shown in bold under the name. */
  summary: string;
  description: string;
  tech: string[];
  /** Used by the filter buttons. */
  tags: ProjectTag[];
  /** Screenshot in assets/screenshots, 16:10 works best. Leave out for a placeholder. */
  image?: string;
  /** Small label next to the name, e.g. "In development". */
  status?: string;
  links: ProjectLink[];
}

export interface SmallProject {
  name: string;
  description: string;
  tech: string;
  url: string;
}

export const projects: Project[] = [
  {
    name: "Rabbithole",
    summary: "A self-hosted music player for the household, on the web, Android and desktop.",
    description:
      "Everyone signs in with their own Navidrome account and gets their own library, playlists and queue, synced between devices. " +
      "On top of playback it adds synced lyrics, radio built from songs that sound alike in your own library, AI radio stations with a " +
      "generated host between songs, offline downloads, casting to Chromecast, Sonos and DLNA speakers, Android Auto, podcasts, " +
      "audiobooks and a yearly wrap-up.",
    tech: ["C#", ".NET 11", "EF Core", "PostgreSQL", "Hangfire", "React Native", "Expo", "Electron", "SignalR", "Docker"],
    tags: ["web", "mobile", "desktop"],
    image: "assets/screenshots/rabbithole.webp",
    links: [
      { label: "Code", url: "https://github.com/Bregann/Rabbithole" },
      { label: "Site", url: "https://rabbithole.bregan.me" }
    ]
  },
  {
    name: "RetroTrack",
    summary: "An achievement tracker for RetroAchievements.org.",
    description:
      "Log in with your RetroAchievements account and see your progress across every console in one place. Game and achievement data " +
      "syncs daily, and you can filter by console or completion, keep a watchlist, build playlists and see the latest sets as they're released. " +
      "Alongside the website there's a mobile app and an Electron desktop ROM manager.",
    tech: ["C#", ".NET 11", "EF Core", "PostgreSQL", "Hangfire", "Next.js", "TypeScript", "Mantine", "TanStack Query", "Expo", "Electron"],
    tags: ["web", "mobile", "desktop"],
    image: "assets/screenshots/retrotrack.webp",
    links: [
      { label: "Code", url: "https://github.com/Bregann/RetroTrack" },
      { label: "Live site", url: "https://retrotrack.bregan.me" }
    ]
  },
  {
    name: "Orbit",
    summary: "Personal finance and life admin in one app.",
    description:
      "Transactions import automatically through open banking (GoCardless and Monzo), then get sorted into budget pots, savings goals " +
      "and subscriptions, with monthly breakdowns, top merchants and 12-month trends. Around the finances sit a journal with mood tracking, " +
      "notes, tasks, a calendar with recurring events, shopping lists and document storage.",
    tech: ["C#", ".NET 10", "EF Core", "PostgreSQL", "Hangfire", "JWT", "Next.js 16", "TypeScript", "Mantine", "TanStack Query", "Recharts"],
    tags: ["web"],
    links: [
      { label: "Code", url: "https://github.com/Bregann/Orbit" }
    ]
  },
  {
    name: "ShutterStream",
    summary: "A self-hosted, Flickr-style photo gallery.",
    description:
      "Point it at a folder of photo folders and each one becomes an album. Albums start private and are published from the admin area. " +
      "The gallery uses a justified grid that keeps every photo's shape, shows camera and lens details from EXIF, and never serves originals: " +
      "generated images have all metadata, GPS included, stripped. Optional Google Gemini captions write a title and description for each photo.",
    tech: ["C#", ".NET 10", "EF Core", "PostgreSQL", "Hangfire", "SkiaSharp", "Gemini API", "Next.js 16", "TypeScript", "Mantine"],
    tags: ["web"],
    image: "assets/screenshots/shutterstream.webp",
    links: [
      { label: "Code", url: "https://github.com/Bregann/ShutterStream" },
      { label: "Live site", url: "https://shutterstream.bregan.me" }
    ]
  },
  {
    name: "GeoSlayer",
    summary: "An idle exploration RPG played on the real world.",
    description:
      "You walk, the map reveals itself and your skills level up. Around 80 OpenStreetMap place types are mapped to skills, so a church " +
      "is a Prayer altar and a quarry is a Mining node. Gatherers keep working while the app is closed, but only on what your walks have " +
      "collected, and you craft the gear that makes the next walk more productive.",
    tech: ["React Native", "Expo", "MapLibre", "Turf.js", "C#", ".NET 10", "PostgreSQL", "PostGIS", "S2 Geometry", "Hangfire", "Next.js"],
    tags: ["mobile"],
    status: "In development",
    links: [
      { label: "Code", url: "https://github.com/Bregann/GeoSlayer" }
    ]
  },
  {
    name: "BreganTwitchBot",
    summary: "A Twitch and Discord chatbot for a streaming community.",
    description:
      "Custom commands, a points system with games and gambling, watch-time tracking, leaderboards, moderation tools and AI replies, " +
      "shared between Twitch chat and Discord. It runs on Twitch EventSub over websockets, and I contributed endpoints back to the " +
      "TwitchLib libraries it's built on.",
    tech: ["C#", ".NET 11", "TwitchLib", "Discord.Net", "EF Core", "PostgreSQL", "Hangfire", "OpenAI", "NUnit", "Testcontainers"],
    tags: ["bot", "backend"],
    links: [
      { label: "Code", url: "https://github.com/Bregann/BreganTwitchBot" }
    ]
  },
  {
    name: "Project Monitor",
    summary: "One dashboard for all of my projects.",
    description:
      "Shows whether everything is up, whether CI is green, whether there are vulnerabilities and what needs attention. It pulls its own " +
      "data with uptime checks and the GitHub API (Actions, pull requests, Dependabot alerts), accepts heartbeats and reported values from " +
      "projects, and sends a Telegram alert through CommsSender when something critical breaks. Pages update live.",
    tech: ["C#", ".NET 10", "Blazor Server", "MudBlazor", "EF Core", "PostgreSQL", "Hangfire", "GitHub API"],
    tags: ["web", "backend"],
    links: [
      { label: "Code", url: "https://github.com/Bregann/ProjectMonitor" }
    ]
  },
  {
    name: "CommsSender",
    summary: "One API for push notifications and Telegram messages.",
    description:
      "My other projects send their notifications through this service. Messages are queued and processed in the background with retries, " +
      "push delivery is validated, and every message has a full audit trail. A companion Expo app registers devices for push notifications.",
    tech: ["C#", ".NET 10", "EF Core", "PostgreSQL", "Hangfire", "Serilog", "Swagger", "React Native", "Expo", "Telegram Bot API"],
    tags: ["backend", "mobile"],
    links: [
      { label: "Code", url: "https://github.com/Bregann/CommsSender" }
    ]
  },
  {
    name: "Clogger",
    summary: "An Android app for keeping track of collections.",
    description:
      "Books, games or anything else: create collections, add items with photos and custom tags, and search or filter to find " +
      "what you've got.",
    tech: ["React Native", "Expo", "TanStack Query", "C#", ".NET 11", "EF Core", "PostgreSQL", "JWT"],
    tags: ["mobile"],
    links: [
      { label: "Code", url: "https://github.com/Bregann/Clogger" }
    ]
  },
  {
    name: "LinkShortener",
    summary: "A link shortener with click analytics.",
    description:
      "Create short links from an account, then see how they're used on a dashboard of click analytics and charts.",
    tech: ["C#", ".NET 10", "ASP.NET Core Identity", "EF Core", "SQLite", "Next.js", "TypeScript", "Mantine", "Recharts"],
    tags: ["web"],
    links: [
      { label: "Code", url: "https://github.com/Bregann/LinkShortener" }
    ]
  }
];

// Smaller tools and experiments, shown as a simple list under the main projects.
export const smallProjects: SmallProject[] = [
  {
    name: "RAToolsScripts",
    description: "Achievement sets I've written for RetroAchievements, scripted with RATools.",
    tech: "RATools",
    url: "https://github.com/Bregann/RAToolsScripts"
  },
  {
    name: "renovate-runner",
    description: "Runs Renovate every hour on GitHub Actions to keep dependencies up to date across all my repos.",
    tech: "GitHub Actions · Renovate",
    url: "https://github.com/Bregann/renovate-runner"
  },
  {
    name: "ButteryBiscuitBase",
    description: "The starter template I use for new .NET APIs, with EF Core, Hangfire, JWT auth and logging set up.",
    tech: "C# · .NET",
    url: "https://github.com/Bregann/ButteryBiscuitBase"
  },
  {
    name: "BreganUtils",
    description: "A shared helper library used across my .NET projects.",
    tech: "C# · .NET",
    url: "https://github.com/Bregann/BreganUtils"
  },
  {
    name: "TillyCatBot",
    description: "A Twitter bot that posted cat pictures pulled from Reddit.",
    tech: "C# · Reddit API · Twitter API",
    url: "https://github.com/Bregann/TillyCatBot-Public"
  },
  {
    name: "SoTCookingTimer",
    description: "A small timer for cooking food in Sea of Thieves.",
    tech: "C#",
    url: "https://github.com/Bregann/SoTCookingTimer"
  }
];
