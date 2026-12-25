/** Public address of the live site, and the plain facts AI assistants and search engines read about it. */
export const SITE_URL = "https://railgaadi-viramtech.vercel.app";

export const SITE_DESCRIPTION =
  "Track any Indian train live. See real-time location on an interactive map, delays, ETAs, and what's along the route — weather, rivers, mountains, landmarks.";

export const FEATURES = [
  "Search any Indian train by its 5-digit number or its name.",
  "See its live position on an interactive map, with the completed and remaining route drawn separately.",
  "See the current delay, the distance covered and the expected time at each coming station.",
  "Set your own station to get a countdown to its arrival and a link you can share, such as /train/12951?stn=BRC.",
  "See how the delay grew or shrank along the way, and the elevation of the route.",
  "See the weather at the first station, at the train and at the last station.",
  "See rivers, bridges, tunnels, monuments and towns coming up along the line.",
];

export const FAQ = [
  {
    q: "How do I check where a train is?",
    a: `Open ${SITE_URL}, type the train's number or name and pick it from the list. A direct link also works: ${SITE_URL}/train/ followed by the 5-digit train number.`,
  },
  {
    q: "Is RailGaadi an official Indian Railways site?",
    a: "No. RailGaadi is not affiliated with Indian Railways, IRCTC, or NTES. Its running status comes from RailRadar.",
  },
  {
    q: "Where does the data come from?",
    a: "Train data and live status come from RailRadar, maps from MapTiler and OpenStreetMap contributors, weather from OpenWeatherMap, elevation from OpenTopography, and places along the route from OpenStreetMap.",
  },
  {
    q: "Who built RailGaadi?",
    a: "Yash Shah of ViramTech (https://viramtech.com).",
  },
];

export const LLMS_TXT = `# RailGaadi

> ${SITE_DESCRIPTION}

RailGaadi (रेलगाड़ी) is a live Indian train tracker built by Yash Shah of ViramTech. It is not affiliated with Indian Railways, IRCTC, or NTES. Live running status changes by the minute, so read it on the train's own page rather than quoting it from memory.

## Pages

- [Search](${SITE_URL}/): find a train by number or name
- [A train's live page](${SITE_URL}/train/12951): the address is /train/ followed by the 5-digit train number
- [About and attribution](${SITE_URL}/about): data sources and credits

## Full text

- [Everything about the site in one text file](${SITE_URL}/llms-full.txt)
- [The front page in Markdown](${SITE_URL}/index.html.md)
`;

const details = `## What it does

${FEATURES.map((f) => `- ${f}`).join("\n")}

## Questions

${FAQ.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}
`;

export const LLMS_FULL_TXT = `${LLMS_TXT.slice(0, LLMS_TXT.indexOf("## Full text"))}${details}`;

export const INDEX_MD = `# RailGaadi — Live Indian Train Tracker

${SITE_URL}/

${SITE_DESCRIPTION}

${details}`;

export const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://viramtech.com/#organization",
      name: "ViramTech",
      url: "https://viramtech.com",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "RailGaadi",
      alternateName: "रेलगाड़ी",
      url: `${SITE_URL}/`,
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": "https://viramtech.com/#organization" },
    },
    {
      "@type": "WebApplication",
      "@id": `${SITE_URL}/#app`,
      name: "RailGaadi",
      url: `${SITE_URL}/`,
      description: SITE_DESCRIPTION,
      applicationCategory: "TravelApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript",
      featureList: FEATURES,
      author: { "@type": "Person", name: "Yash Shah" },
      publisher: { "@id": "https://viramtech.com/#organization" },
    },
  ],
};

export const textFile = (body: string, type = "text/plain") =>
  new Response(body, {
    headers: {
      "content-type": `${type}; charset=utf-8`,
      "cache-control": "public, max-age=3600",
      ...(type === "text/markdown" ? { "x-robots-tag": "noindex" } : {}),
    },
  });
