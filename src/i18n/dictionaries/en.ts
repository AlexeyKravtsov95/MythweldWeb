import type { Dictionary } from "../types";

export const en = {
  buildPreview: {
    title: "Build preview — TalentForge",
    heading: "Build preview",
    game: "Forever",
    version: "Talent data {version}",
    points: "{spent} / {budget} points spent",
    allocatedTalents: "Allocated talents",
    empty: "No points spent",
    rank: "Rank {rank} of {maxRank}",
    unnamedTalent: "Talent {entryId}",
    englishFallback: "EN",
    loading: "Checking build…",
    javascriptRequired: "Enable JavaScript to preview this build.",
    invalidLink: "This build link is invalid or damaged",
    unsupportedFormat: "Unsupported build link format",
    unavailable: "Talent data {version} is unavailable on the web",
    invalidAllocation: "These talents are invalid for this version",
    badData: "The talent data could not be loaded or verified",
    openInApp: "Open in TalentForge",
    copyCode: "Copy code",
    copied: "Code copied",
    manualCopy: "Copy the selected code manually.",
  },
  legal: {
    ui: {
      contents: "On this page",
      effectiveDate: "Effective date",
      email: "Email",
    },
    pages: {
      privacy: {
        meta: {
          title: "Privacy Policy — Mythweld",
          description:
            "How mythweld.com handles technical requests, which infrastructure services deliver its pages, and what visitors should know about their personal data rights.",
        },
        heading: "Privacy Policy",
        effectiveDate: "2026-11-04",
        introduction: [
          {
            kind: "paragraph",
            content: [
              "This policy describes personal data processing when you visit the static pages of mythweld.com. It provides information about that processing and does not itself constitute consent.",
            ],
          },
        ],
        sections: [
          {
            heading: "Operator and scope",
            blocks: [
              {
                kind: "paragraph",
                content: [
                  "The operator of mythweld.com is Alexey Kravtsov (Алексей Кравцов), an individual in the Russian Federation.",
                ],
              },
              {
                kind: "paragraph",
                content: [
                  "This policy covers this website only. It does not cover the TalentForge app, the Forever Journey addon, CurseForge, or Book Creator at journal.mythweld.com. The app documents at legal.mythweld.com do not replace this policy.",
                ],
              },
              {
                kind: "paragraph",
                content: [
                  "Personal data is information relating to a directly or indirectly identifiable person. Processing includes receiving, using, storing and deleting such information.",
                ],
              },
            ],
          },
          {
            heading: "What the website does",
            blocks: [
              {
                kind: "paragraph",
                content: [
                  "The website serves static information pages. There are no accounts, sign-in, purchase facilities, forms, comments or file uploads on these pages. The website code contains no web analytics, advertising pixels or tracking scripts.",
                ],
              },
              {
                kind: "paragraph",
                content: [
                  "The code does not set cookies or write to browser storage. Fonts and images are served by the website, without loading third-party scripts. These statements describe the website code; they do not establish that infrastructure providers never use cookies or logs.",
                ],
              },
            ],
          },
          {
            heading: "Technical data when you visit",
            blocks: [
              {
                kind: "paragraph",
                content: [
                  "Delivering a page involves technical requests through VK Cloud Object Storage and a CDN. The delivery chain may process your IP address, request time, requested URL, User-Agent and TLS connection parameters when HTTPS is used. Such data may relate to an identifiable person; it is not automatically anonymous.",
                ],
              },
              {
                kind: "paragraph",
                content: [
                  "The CDN handles the visitor connection, while the origin may receive a forwarded request. The same fields are not necessarily available at every step. Technical information may be retained in logs after a response. The exact logged fields, retention periods and provider access arrangements have not been confirmed.",
                ],
              },
            ],
          },
          {
            heading: "Purposes and legal basis",
            blocks: [
              {
                kind: "paragraph",
                content: [
                  "Technical requests are processed to deliver the pages and resources you request and to protect the availability and integrity of the service.",
                ],
              },
              {
                kind: "paragraph",
                content: [
                  "The intended legal basis for necessary processing for these purposes is Article 6, part 1, point 7 of Russian Federal Law No. 152-FZ: the legitimate interests of the operator or third parties, provided that visitors’ rights and freedoms are not infringed. This basis does not justify excessive data collection, tracking or every possible use of logs by a provider.",
                ],
              },
            ],
          },
          {
            heading: "Infrastructure and recipients",
            blocks: [
              {
                kind: "paragraph",
                content: [
                  "VK Cloud Object Storage and the CDN participate in delivering the website. Cloudflare provides DNS only, separately from the HTTP delivery chain. That DNS role does not itself mean that the website sends Cloudflare the URLs or content of HTTP requests; a DNS request may come from a resolver rather than directly from a visitor.",
                ],
              },
              {
                kind: "paragraph",
                content: [
                  "The providers’ contractual legal entities, processing roles, access conditions and locations of processing or copies remain to be confirmed. Their technical involvement does not automatically make each service a processor acting on the operator’s instructions.",
                ],
              },
              {
                kind: "paragraph",
                content: [
                  "The available information does not establish whether cross-border transfers occur or whether all processing takes place in Russia. Disclosure to competent authorities requires an applicable lawful basis.",
                ],
              },
            ],
          },
          {
            heading: "Retention and deletion",
            blocks: [
              {
                kind: "paragraph",
                content: [
                  "The exact retention periods and deletion arrangements for infrastructure logs are not known. This policy does not set a fixed CDN log retention period or promise immediate deletion after a page is delivered.",
                ],
              },
              {
                kind: "paragraph",
                content: [
                  "Personal data must not be kept longer than required by its lawful processing purposes, unless a different period is required by law or another applicable lawful basis. Cessation, blocking and deletion are subject to the grounds and time limits of applicable law, including Articles 20 and 21 of Law No. 152-FZ. No unverified ability to search or delete provider logs is promised; limitations of access do not remove the operator’s statutory duties.",
                ],
              },
            ],
          },
          {
            heading: "Cookies",
            blocks: [
              {
                kind: "paragraph",
                content: [
                  "The website code does not install cookies. This does not rule out cookies used by infrastructure services under particular conditions. A lack of cookies in the code is also not evidence that technical requests are never logged.",
                ],
              },
            ],
          },
          {
            heading: "Your rights and requests",
            blocks: [
              {
                kind: "paragraph",
                content: [
                  "Under applicable law, you may obtain information about processing and access your personal data; request correction, blocking, destruction or cessation of processing where the statutory grounds apply; withdraw consent if processing relied on it; and challenge the operator’s actions before Roskomnadzor or a court. Another lawful basis may require continued retention of particular data.",
                ],
              },
              {
                kind: "paragraph",
                content: [
                  "A public contact channel is temporarily not listed while the mail service is being restored. This limits the practical ability to send a request directly to the operator and does not remove visitors’ rights or the operator’s legal duties. Contact information will be added after the channel is restored and checked.",
                ],
              },
              {
                kind: "paragraph",
                content: [
                  "Do not post identity documents, passwords or other sensitive personal data in public Discord or GitHub discussions. Those discussions are not a private channel for personal data requests.",
                ],
              },
            ],
          },
          {
            heading: "Available protections and their limits",
            blocks: [
              {
                kind: "paragraph",
                content: [
                  "HTTPS is available for this website and protects data in transit when used. HTTP is also accessible, so encrypted transport is not guaranteed for every visit.",
                ],
              },
              {
                kind: "paragraph",
                content: [
                  "The absence of forms and tracking scripts in the website code limits collection through the pages themselves. This policy does not claim that unverified access controls, encryption of stored data or other provider security measures have been implemented.",
                ],
              },
            ],
          },
          {
            heading: "Changes to this policy",
            blocks: [
              {
                kind: "paragraph",
                content: [
                  "An updated version will be published on this page with its effective date after approval. A change to this policy does not itself create consent to new processing purposes.",
                ],
              },
            ],
          },
        ],
      },
      terms: null,
      contact: null,
    },
  },
  meta: {
    htmlLang: "en",
    ogLocale: "en_US",
    dateLocale: "en-GB",
    siteName: "Mythweld",
    homeTitle: "Mythweld — independent tools for World of Warcraft: Forever",
    homeDescription:
      "Independent tools for World of Warcraft: Forever. TalentForge plans talent builds on your phone; the Forever Journey addon keeps an in-game journal that Book Creator turns into a printable book.",
    shareImageAlt:
      "Mythweld logo mark and name, tools for World of Warcraft: Forever: TalentForge, Forever Journey, Book Creator",
  },
  a11y: {
    skipToContent: "Skip to content",
    primaryNav: "Primary",
    languageSwitcher: "Language",
    homeLink: "Mythweld home",
    menu: "Menu",
    footerNav: "Footer",
    opensInNewTab: "opens in a new tab",
  },
  languageNames: {
    en: "English",
    ru: "Русский",
  },
  home: {
    eyebrow: "Tools for World of Warcraft: Forever",
    heading: "Plan the build. Keep the story.",
    lead: "A talent planner for your phone and an in-game journal that becomes a printable book.",
    productsHeading: "Products",
    products: {
      talentforge: {
        name: "TalentForge",
        kind: "Mobile app",
        summary:
          "Plan talent builds for all nine classes in the real specialization trees, then pick them up later.",
      },
      foreverJourney: {
        name: "Forever Journey",
        kind: "WoW addon",
        summary:
          "Records level-ups, zones, deaths, boss kills and your own notes while you play.",
      },
      bookCreator: {
        name: "Book Creator",
        kind: "Web tool",
        summary:
          "Turns the journal into a printable PDF, right in your browser.",
      },
    },
    talentforgeFeatures: {
      autosave: "Saves as you edit",
      offline: "Works offline",
      languages: "English and Russian",
    },
    exploreTalentforge: "Explore TalentForge",
    exploreForeverJourney: "About Forever Journey",
    curseforgeStates: {
      available: "Available on CurseForge",
      testing: "Testing on CurseForge",
      prep: "Coming to CurseForge",
    },
    downloadAddon: "Download Addon",
    bookCreatorLinkLabel: "Create Adventure Book",
    bookSample: {
      coverAlt:
        "Sample book cover: My Journey, Aelirien, Night Elf Druid, level 80",
      chapterAlt:
        "Sample book page: Chapter I, June 2026, with journal entries",
      caption: "Sample book · demo character",
    },
    flow: {
      heading: "Plan → Play → Remember",
      steps: {
        plan: { title: "Plan", text: "TalentForge, before you log in." },
        play: { title: "Play", text: "Forever Journey, while you level." },
        remember: {
          title: "Remember",
          text: "Book Creator, when the chapter ends.",
        },
      },
    },
    communityInvite: {
      heading: "Join the Mythweld community",
      text: "Support for the tools, news and everyday talk live on our Discord server.",
      action: "About the community",
    },
  },
  footer: {
    disclaimer:
      "Mythweld is an independent fan project. It is not affiliated with or endorsed by Blizzard Entertainment. World of Warcraft and related names and images are trademarks of Blizzard Entertainment, Inc.",
    products: "Products",
    getTools: "Get the tools",
    site: "Site",
    pages: {
      privacy: "Privacy",
      terms: "Terms",
      contact: "Contact",
    },
    legalPending:
      "Privacy policy, terms and contact details are in preparation.",
  },
  release: {
    heading: "Release status",
    updated: "Updated",
    states: {
      available: "Available",
      testing: "Closed testing",
      prep: "In preparation",
      awaiting_review: "Awaiting Apple review",
    },
    channels: {
      android: "Android",
      ios: "iOS",
      googlePlay: "Google Play",
      appStore: "App Store",
      talentData: "Talent data",
    },
  },
  notFound: {
    title: "Page not found",
    description: "There is no page at this address on mythweld.com.",
    heading: "Page not found",
    lead: "There is no page at this address. It may have moved, or the link may contain a typo.",
    homeLink: "Go to the Mythweld home page",
  },
  actions: {
    linkPending: "link pending",
    inPreparation: "in preparation",
  },
  product: {
    flowLabel: "Plan → Play → Remember",
  },
  talentforgePage: {
    meta: {
      title: "TalentForge — WoW Forever talent calculator & planner · Mythweld",
      description:
        "Free WoW Forever talent calculator and planner: all nine classes in the real specialization trees, offline planning on your phone, and builds you can share as text codes.",
    },
    kind: "Mobile app · Android and iOS",
    lead: "A free talent planner for World of Warcraft: Forever. Plan builds for all nine classes in the real specialization trees — offline, right on your phone.",
    install: {
      googlePlay: "Install on Google Play",
      facts: {
        free: "Free",
        classes: "All nine classes",
        offline: "Works offline",
      },
    },
    dataVersionNote:
      "Talent data is the version of the World of Warcraft: Forever talent data the app plans on, not the app version.",
    classes: {
      heading: "Nine classes",
      text: "Pick a class and start a build. Every class has its own artwork, drawn for TalentForge.",
      artwork: {
        title: "Class artwork",
        text: "Drawn for TalentForge. Used for class choice and saved builds. These are not game icons.",
      },
      icons: {
        title: "Talent icons",
        text: "From the game. They appear only inside the trees, as in this fragment of the editor.",
      },
      iconsCropAlt:
        "Fragment of the TalentForge talent editor: rows of game talent icons with their rank counters",
      iconsCropCaption:
        "Fragment of the talent editor · app screenshot, iPhone",
    },
    trees: {
      heading: "The real trees",
      text: "Every class has its three specialization trees, built from World of Warcraft: Forever client data.",
      points: {
        tabs: {
          title: "Three trees, one tap apart",
          text: "Switch between the specialization trees with the tabs above the tree. Each tab shows the points spent in it.",
        },
        rules: {
          title: "The game's rules",
          text: "Tier requirements and prerequisites are checked with every point you spend. Undo and redo are always there.",
        },
        details: {
          title: "Talent details",
          text: "Tap a talent to read its description for the current and the next rank.",
        },
        landscape: {
          title: "Turn the phone",
          text: "In landscape, talent details open in a side panel next to the tree.",
        },
      },
    },
    features: {
      heading: "What it does",
      items: {
        autosave: {
          title: "Saves as you edit",
          text: "Every change is kept at once. There is no Save button: close the app and the build is still there.",
        },
        library: {
          title: "Your build library",
          text: "Every build lives in one list on your phone. Continue where you stopped, or start a new build for any class.",
        },
        organize: {
          title: "Search, sort and favorites",
          text: "Find a build by name or class, sort the list, and mark the builds you come back to.",
        },
        offline: {
          title: "Works offline",
          text: "Trees, icons and builds live on the phone. Planning needs no connection.",
        },
        languages: {
          title: "English and Russian",
          text: "The app follows your phone's language. In Russian, talent names and most descriptions come from the game's own Russian text; the rest is shown in English.",
        },
        share: {
          title: "Import and export build codes",
          text: "Send a build as a short text code through any messenger, or import a code you were given.",
        },
        dataUpdates: {
          title: "Talent data updates",
          text: "In OTA-enabled builds, new talent data can be downloaded when you are online, without reinstalling the app. A saved build still opens on the talent data version it was made with.",
        },
      },
      notShown: "Not shown in the screenshots on this page.",
    },
    upcoming: {
      label: "New in TalentForge 1.2",
      heading: "Keep your builds across game updates",
      text: "Create a copy of your build using newer talent data. TalentForge checks which ranks can be transferred and keeps your original build unchanged.",
    },
    faq: {
      heading: "FAQ",
      items: {
        what: {
          question: "What is TalentForge?",
          answer:
            "A free mobile talent planner for World of Warcraft: Forever. It shows the talent trees of all nine classes, checks the game's rules while you spend points, and keeps every build on your phone.",
        },
        foreverOrRetail: {
          question: "Is it for WoW: Forever or Retail?",
          answer:
            "For WoW: Forever only. The trees are built from the Forever client's own data, so they are not the Retail or Classic trees.",
        },
        internet: {
          question: "Does it need an internet connection?",
          answer:
            "No. Planning works offline on the talent data already available on your phone. An internet connection may be needed to download updates or historical talent data that is not on your device yet.",
        },
        storage: {
          question: "Where are my builds stored?",
          answer:
            "Builds are stored locally on your device. TalentForge requires no account and does not store your builds on its own servers.",
        },
        share: {
          question: "Can I share a build?",
          answer:
            "Yes. Export a build as a short text code and send it through any messenger; the other person imports the code into their app.",
        },
        russian: {
          question: "Does the app support Russian?",
          answer:
            "Yes. The app follows your phone's language; in Russian, talent names and most descriptions come from the game's own Russian text.",
        },
        account: {
          question: "Do I need to create an account?",
          answer: "No. Install the app and plan — no sign-up, no accounts.",
        },
      },
    },
    next: {
      text: "Then play it. Forever Journey records the run.",
      action: "Forever Journey",
    },
  },
  foreverJourneyPage: {
    meta: {
      title: "Forever Journey — journal addon for WoW: Forever · Mythweld",
      description:
        "Forever Journey is a World of Warcraft: Forever addon that keeps a journal of your character: level-ups, zones, deaths, boss kills and your notes. Book Creator turns it into a printable PDF in your browser.",
    },
    kind: "World of Warcraft addon",
    lead: "Keeps a journal of your character while you play: level-ups, zones, deaths, boss kills and your own notes. When a chapter ends, Book Creator turns it into a printable book.",
    facts: {
      label: "At a glance",
      bookCreator: "Book Creator",
      worksInBrowser: "Works in the browser",
      account: "Account",
      notNeeded: "Not needed",
    },
    records: {
      heading: "What the addon records",
      text: "It writes as you play. You add notes when you want to.",
      items: {
        levelUps: "Level-ups",
        zones: "Zones",
        deaths: "Deaths",
        bossKills: "Boss kills",
        notes: "Your notes",
      },
    },
    steps: {
      heading: "Install → Play → Make the book",
      items: {
        install: {
          title: "Install",
          text: "Download the addon from CurseForge.",
        },
        play: {
          title: "Play",
          text: "The journal fills in on its own.",
        },
        book: {
          title: "Make the book",
          text: "Export the journal from the addon, open Book Creator and download a PDF.",
        },
      },
    },
    book: {
      label: "Book Creator",
      heading: "From journal to book.",
      text: "Book Creator lays out the journal as chapters and pages and saves a PDF you can print.",
      action: "Explore Book Creator",
    },
    next: {
      text: "Plan the build before you log in.",
      action: "TalentForge",
    },
  },
  bookCreatorPage: {
    meta: {
      title: "Book Creator — turn your journal into a PDF · Mythweld",
      description:
        "Turn your Forever Journey journal into a printable PDF with Book Creator. Import an export code or SavedVariables file and make your book in the browser.",
    },
    kind: "Web tool for Forever Journey",
    lead: "Turn your character’s journal into a book. Book Creator lays out your Forever Journey entries as chapters and pages, ready to save as a printable PDF.",
    open: "Open Book Creator",
    local:
      "No account needed. The journal is read and the PDF is made locally in your browser.",
    sampleCaption:
      "Cover and chapter from a PDF made by Book Creator · English demo book, synthetic character. These are PDF pages, not screenshots of the tool.",
    steps: {
      heading: "From journal to PDF",
      items: {
        journal: {
          title: "Keep a journal",
          text: "Play with the Forever Journey addon. It records your adventures; you can add your own notes.",
        },
        import: {
          title: "Bring it to Book Creator",
          text: "Open the journal with /fj open and use Export Book. Paste all FJBOOK1: blocks into Book Creator. Or type /reload in game, then choose the ForeverJourney.lua file from SavedVariables and select your character.",
        },
        pdf: {
          title: "Save your book",
          text: "Download the PDF to keep or print. You can also try the demo journal before importing your own.",
        },
      },
    },
    archive:
      "A book imported from SavedVariables also includes a Character Archive: a historical snapshot that may differ from your character today.",
    next: {
      text: "The story starts with your in-game journal.",
      action: "About Forever Journey",
    },
  },
  communityPage: {
    meta: {
      title: "Community — Mythweld Discord server · Mythweld",
      description:
        "The official Mythweld Discord server: support for the Forever Journey addon, Book Creator and the TalentForge app, news and community talk. One invite for everything.",
    },
    nav: "Community",
    kind: "Official Discord server",
    heading: "Mythweld community",
    lead: "The Mythweld community lives on one Discord server: that is where Forever Journey, Book Creator and TalentForge are supported, where we post news and where the tools are discussed.",
    join: "Join our Discord",
    foreverJourney: {
      title: "Forever Journey and Book Creator",
      text: "Forever Journey has its own support forum: bug reports, questions and feature requests for the addon. Next to it, the Book Creator forum covers the web tool that turns the journal into a printable PDF.",
    },
    talentforge: {
      title: "TalentForge",
      text: "TalentForge has its own support forum: bug reports, questions about the app and feedback.",
    },
    rules: {
      heading: "Community rules",
      text: "Be respectful, stay on topic and keep the server free of spam and ads. The full rules are published inside the server — the same invite takes you there.",
      link: "Read the rules on the server",
    },
    support: {
      label: "Community",
      talentforge: {
        text: "A question about the app, a bug or an idea? TalentForge support lives on the Mythweld Discord.",
        action: "Support on Discord",
      },
      foreverJourney: {
        text: "Addon trouble, a bug report or a wish? Forever Journey and Book Creator support lives on the Mythweld Discord.",
        action: "Support on Discord",
      },
    },
  },
  talentforge: {
    classNames: {
      warrior: "Warrior",
      paladin: "Paladin",
      hunter: "Hunter",
      rogue: "Rogue",
      priest: "Priest",
      shaman: "Shaman",
      mage: "Mage",
      warlock: "Warlock",
      druid: "Druid",
    },
    classArtworkCaption: "Nine classes · TalentForge class artwork",
  },
  media: {
    images: {
      "tf-editor": {
        alt: "TalentForge talent editor on iPhone: Paladin build, Holy tree, 33 of 51 points spent, game talent icons in the tree",
        caption: "Talent editor · app screenshot, iPhone",
      },
      "tf-class-picker": {
        alt: "TalentForge class picker on iPhone: nine classes shown with TalentForge class artwork, talent data 1.60.1",
        caption: "Class selection · app screenshot, iPhone",
      },
      "tf-build-library": {
        alt: "TalentForge home screen on iPhone: a Paladin build to continue editing and recent Priest, Druid and Mage builds",
        caption: "Saved builds · app screenshot, iPhone",
      },
      "tf-build-migration": {
        alt: "TalentForge build library with the Copy build to a newer patch dialog open: patch 1.60.1.70374 → 1.60.1.70450, all allocated points can be transferred, copy name Warrior PvP — 70450, and the Create copy button",
        caption:
          "Copy build to a newer patch · screenshot of the app's shared interface",
      },
      "bc-sample-cover": {
        alt: "Sample book cover: My Journey, Aelirien, Night Elf Druid, level 80",
        caption: "Sample book · demo character",
      },
      "bc-sample-chapter": {
        alt: "Sample book page: Chapter I, June 2026, with journal entries",
        caption: "Sample book page · demo character",
      },
      "bc-app-cover": {
        alt: "Book Creator in the browser with the Russian interface: cover of the book “Моё путешествие” for a demo character",
        caption: "Book Creator · web app screenshot, Russian interface",
      },
      "bc-app-chapter": {
        alt: "Book Creator in the browser with the Russian interface: chapter page for September 2026 with journal entries",
        caption: "Book Creator · web app screenshot, Russian interface",
      },
    },
    addon: {
      overview: {
        alt: "Forever Journey open in World of Warcraft: Forever on the Overview tab: a level 20 Undead Paladin, journey statistics and the latest recorded discoveries and a death",
        caption: "Overview tab · in-game addon screenshot",
      },
      chronicle: {
        alt: "Forever Journey Chronicle in World of Warcraft: Forever: a timeline of zone discoveries and a level-up, with a personal note and a favourite mark",
        caption: "Chronicle tab · in-game addon screenshot",
      },
    },
    addonNote:
      "From the addon’s CurseForge gallery. The current version may look different.",
    requiredBeforeRelease: "Required before release",
    placeholders: {
      addonScreenshot: {
        title: "In-game addon screenshot",
        note: "A real screenshot of the addon in World of Warcraft: Forever goes here. It is not drawn or mocked up.",
      },
      editorLandscape: {
        title: "Talent editor in landscape",
        note: "A verified landscape capture of the app goes here. Not mocked up.",
      },
      bookCreatorScreenshot: {
        title: "Book Creator screenshot in English",
        note: "Only a Russian-interface capture exists so far. Not mocked up.",
      },
    },
  },
} as const satisfies Dictionary;
