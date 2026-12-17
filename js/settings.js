/* Site settings, edit text here */
window.SITE = {

  tabTitle: "XExc4l1burX's Profile",

  name: "XExc4l1burX",
  tagline: ["Tech Entrepreneur", "Owner of Excalibur-Enterprises", "CFO of Sentinel-Systems"],
  /* highlighted tagline item (0 = first, -1 = none) */
  taglineHighlight: 1,

  avatarUrl: "https://ik.imagekit.io/sentineldb/mcbe-media/XExc4l1burX_PfP(Prof).png?updatedAt=1792880888984",

  /* background music, opened from the Music button */
  music: {
    /* songs play in this order, add more and skip buttons appear */
    tracks: [
      {
        title: "Rogue VHS - Dust + Stars",
        url: "https://ik.imagekit.io/sentineldb/audio-media/Rogue%20VHS%20-%20Dust%20+%20Stars.mp3?updatedAt=1797465832806",
        cover: "images/dust-and-stars-cover.jpg"
      }
    ],
    volume: 0.4,
    loop: true,
    autoplay: true
  },

  discordName: "XExc4l1burX",
  discordCopy: "xexc4l1burx",
  discordUrl: "https://discord.com/users/1386223169442156636",
  /* used for live Discord status (Lanyard), join discord.gg/lanyard to turn it on */
  discordId: "1386223169442156636",

  /* links, an empty url shows as coming soon */
  links: [
    { label: "Discord Profile",       url: "https://discord.com/users/1386223169442156636" },
    { label: "Sentinel-Database",     url: "https://sentinel-database.org/" },
    { label: "Excalibur-Enterprises", url: "" }
  ],

  /* status lines, live Discord activity replaces these when there is any */
  statusLabel: "Right now",
  statuses: [
    "Closing multi-million pound deals",
    "Overseeing Excalibur-Enterprises",
    "Probably sipping an Earl grey tea"
  ],
  statusSeconds: 7.5,

  /* copy protection, add your domain to allowedHosts (e.g. "mysite.com") to block copies hosted elsewhere */
  protect: {
    blockShortcuts: true,
    copyCredit: true,
    allowedHosts: []
  },

  timeZone: "Europe/London",

  /* weather from Open-Meteo (free, no key needed) */
  weather: {
    city: "Rotherham",
    country: "United Kingdom",
    lat: 53.43012,
    lon: -1.35678,
    units: "celsius",
    cacheMinutes: 30
  },

  labels: {
    copied: "Discord username copied",
    failed: "Couldn’t copy, press Ctrl+C",
    blocked: "Sorry, that’s turned off on this site"
  },

  sections: {
    about:    { title: "About",          sub: "" },
    projects: { title: "Projects",       sub: "" },
    skills:   { title: "Skills",         sub: "" },
    privacy:  { title: "Privacy Policy", sub: "" },
    terms:    { title: "Terms of Use",   sub: "" }
  },

  /* first paragraph shows on Home, the rest on About */
  about: [
    "I'm XExc4l1burX. A suave tech entrepreneur, owner of the multi-million pound UK tech company Excalibur-Enterprises, and Co-owner of Sentinel-Systems.",
    "I spend my days driving innovation, scaling tech infrastructure, and making sure everything runs flawlessly. From high-level corporate strategy to the nitty-gritty of MCJE scripting, I like to keep my hands in the code.",
    "When I step away from the boardroom, I'm usually deep in a single-player RPG or refining my latest Minecraft builds."
  ],

  /* quick facts */
  facts: [
    { label: "Based in",   value: "Rotherham, UK" },
    { label: "Owner",      value: "Excalibur-Enterprises" },
    { label: "CFO",        value: "Sentinel-Systems" },
    { label: "Co-owner",   value: "Sentinel-Database" },
    { label: "Scripts in", value: "Minecraft Java Edition" },
    { label: "Plays",      value: "Single-player RPGs" },
    { label: "Builds",     value: "Minecraft" },
    { label: "Drinks",     value: "Earl Grey tea" }
  ],

  projects: [
    { name: "Excalibur-Enterprises", wide: true, url: "",
      desc: "Owner & CEO of a multi-million pound UK tech company. Spearheading innovation and driving enterprise-scale technology solutions." },
    { name: "Sentinel-Database", wide: true, url: "https://sentinel-database.org/", button: "Open Sentinel-Database",
      desc: "Co-owner & CFO. An automated Minecraft behavior reporting and archival system. Logs, verifies and archives player behavior across servers and tracks repeat offenders.",
      features: [
        { title: "Reporting", items: ["Minecraft reports", "Discord reports", "Report archives", "Evidence media"] },
        { title: "Tracking",  items: ["Hacker stats", "Flagged players", "Escalations", "Suspicious keywords"] },
        { title: "Lookups",   items: ["XUID", "Minecraft UUID", "Discord ID"] },
        { title: "Sharing",   items: ["Partner networks", "Shared reports", "Shared news"] },
        { title: "Admin",     items: ["Admin hub", "Sentinel AI", "Discord bot"] }
      ] },
    { name: "MCJE Scripting", wide: true, url: "",
      desc: "Script Developer for Minecraft Java Edition. Building custom server-side tooling, plugins and automation scripts focused on performance, anti-cheat hooks and seamless admin workflows." }
  ],

  /* skills, grouped by difficulty */
  skills: [
    { title: "Very easy",        colour: "#39ff14", items: ["Python", "SQL"] },
    { title: "Easy",             colour: "#4ade80", items: ["Ruby", "JavaScript"] },
    { title: "Easy to moderate", colour: "#fb923c", items: ["Dart", "COBOL"] },
    { title: "Moderate",         colour: "#ef4444", items: ["TypeScript", "C#", "Kotlin"] },
    { title: "Moderate to hard", colour: "#dc2626", items: ["Swift", "Golang", "Fortran"] },
    { title: "Hard",             colour: "#a855f7", items: ["C", "C++", "Rust"] }
  ],

  /* privacy and terms, lines starting with "- " become bullet points */
  legalUpdated: "17 December 2026",
  privacy: [
    { h: "The short version", p: [
      "This is a personal website. There are no accounts, no sign-ups, no adverts, no analytics and no tracking cookies. I don’t receive anything about you when you visit."
    ]},
    { h: "What gets saved on your device", p: [
      "A few small settings are saved in your own browser (local storage) so the site remembers them next time. They never leave your device and I can’t see them:",
      "- A copy of the Rotherham weather, kept for 30 minutes so the weather tile loads faster",
      "- Whether the background music is on or off, and its volume",
      "You can clear these at any time by clearing this site’s data in your browser settings."
    ]},
    { h: "Other services the site loads from", p: [
      "To work, your browser fetches a few things from other companies. Like any website, they receive your IP address and basic browser details when that happens, and they handle it under their own privacy policies:",
      "- Google Fonts, for the fonts",
      "- ImageKit, which hosts the profile picture, icon and music",
      "- Open-Meteo, for the Rotherham weather (only Rotherham is looked up, never your location)",
      "- Lanyard, which shows my live Discord status",
      "Links to Discord, Sentinel-Database and other sites take you to those sites, and their own policies apply there."
    ]},
    { h: "Your rights", p: [
      "I don’t collect or store any personal information about visitors. If you have any questions about privacy, message me on Discord."
    ]},
    { h: "Changes", p: [
      "If anything here changes, this page will be updated and the date at the top will change with it."
    ]}
  ],
  terms: [
    { h: "Using this site", p: [
      "This is my personal website. By using it you agree to these terms. If you don’t agree, please don’t use the site."
    ]},
    { h: "My content", p: [
      "The writing, layout and images on this site are mine unless stated otherwise. Music and cover art belong to their owners. You’re welcome to link to any page, but please don’t copy, reupload or pass off my content, profile picture or projects as your own without asking first."
    ]},
    { h: "Projects and other sites", p: [
      "Excalibur-Enterprises, Sentinel-Database and any other projects linked from here have their own rules and terms, which apply when you use them. I’m not responsible for the content or availability of external sites."
    ]},
    { h: "No guarantees", p: [
      "The site is provided as it is. I try to keep everything accurate and working, but the time, weather, Discord status and other details may sometimes be wrong, late or unavailable."
    ]},
    { h: "Changes", p: [
      "I may update these terms now and then. The date at the top shows when they last changed. Questions? Message me on Discord."
    ]}
  ]
};
