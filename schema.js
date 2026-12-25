window.SCHEMA = [
  [
    "general",
    "Brand & menu",
    null,
    [
      ["Business name", ".brand .bn1", "t"],
      ["Business name, second line", ".brand .bn2", "t"],
      ["Loading screen line", ".preloader small", "t"],
      ["Menu: Home", "a.nav-link[href='#home']", "t"],
      ["Menu: About", "a.nav-link[href='#about']", "t"],
      ["Menu: Services", "a.nav-link[href='#services']", "t"],
      ["Menu: Work", "a.nav-link[href='#work']", "t"],
      ["Menu: Testimonials", "a.nav-link[href='#testimonials']", "t"],
      ["Menu: Expertise", "a.nav-link[href='#skills']", "t"],
      ["Menu: Contact button", "a.nav-link[href='#contact']", "t"],
    ],
    [],
  ],
  [
    "home",
    "Hero",
    "#home",
    [
      ["Availability", ".availability", "t"],
      ["Small line", ".eyebrow", "t"],
      ["Paragraph", ".hero-copy>p", "t"],
      ["Main button", ".btn-light", "t"],
      ["Second button", ".btn-outline", "t"],
      ["Bottom line", ".hero-meta", "t"],
      ["Scroll hint", ".scroll-cue", "t"],
      ["Big background word", ".hero-bg-word", "t"],
      ["Card header", ".card-top", "t"],
      ["Card status", ".card-top span", "t"],
      ["Card monogram", ".monogram", "t"],
      ["Card name", ".card-bottom b", "t"],
      ["Card role", ".card-bottom small", "t"],
      ["Floating label 1", ".chip-one", "t"],
      ["Floating label 2", ".chip-two", "t"],
    ],
    [],
  ],
  [
    "about",
    "About me",
    "#about",
    [
      ["Section label", ".section-top span", "t"],
      ["Side label", ".section-top small", "t"],
      ["Heading", ".about-heading h2", "r"],
      ["Stamp", ".stamp", "r"],
      ["Link text", ".text-link", "t"],
    ],
    [
      ["Paragraphs", ".about-copy", "p:not(.hello)", [["Text", null, "t"]]],
      [
        "Highlights",
        ".facts",
        "div",
        [
          ["Number", "b", "t"],
          ["Label", "span", "t"],
        ],
      ],
    ],
  ],
  [
    "services",
    "Services",
    "#services",
    [
      ["Section label", ".section-top span", "t"],
      ["Side label", ".section-top small", "t"],
      ["Heading", ".heading-row h2", "r"],
      ["Intro", ".heading-row>p", "t"],
    ],
    [],
  ],
  [
    "work",
    "Selected work",
    "#work",
    [
      ["Section label", ".section-top span", "t"],
      ["Side label", ".section-top small", "t"],
      ["Heading", ".work-heading h2", "r"],
      ["Intro", ".work-heading p", "t"],
      ["Note under slider", ".carousel-bottom>small", "t"],
    ],
    [],
  ],
  [
    "testimonials",
    "Testimonials",
    "#testimonials",
    [
      ["Section label", ".section-top span", "t"],
      ["Side label", ".section-top small", "t"],
      ["Heading", "h2", "r"],
      ["Intro", ".heading-row>p", "t"],
      ["Message when no reviews yet", ".empty", "t"],
      ["Button", ".share", "t"],
    ],
    [],
  ],
  [
    "skills",
    "Expertise",
    "#skills",
    [
      ["Section label", ".section-top span", "t"],
      ["Heading", ".heading-row h2", "r"],
      ["Intro", ".heading-row>p", "t"],
      ["Note", ".skill-note", "t"],
    ],
    [],
  ],
  [
    "process",
    "How I work",
    ".process",
    [
      ["Section label", ".section-top span", "t"],
      ["Heading", ".process-layout h2", "r"],
      ["Intro", ".process-layout>div:first-child>p", "t"],
    ],
    [
      [
        "Steps",
        ".process-list",
        ".process-step",
        [
          ["Number", ":scope>span", "t"],
          ["Title", "h3", "t"],
          ["Text", "p", "t"],
        ],
      ],
    ],
  ],
  [
    "contact",
    "Contact",
    "#contact",
    [
      ["Small label", ".contact-heading>small", "t"],
      ["Heading", ".contact-heading h2", "r"],
      ["Intro", ".contact-heading>p", "t"],
      ["Side heading", ".contact-aside h3", "r"],
      ["Side text", ".contact-aside>p", "t"],
      ["Availability", ".contact-status", "t"],
      ["Form heading", ".contact-form h3", "t"],
      ["Send button", ".btn-submit", "t"],
    ],
    [],
  ],
  [
    "footer",
    "Footer",
    ".footer",
    [
      ["Tagline", ".footer-main p", "t"],
      ["Closing line", ".footer-bottom>span:last-child", "t"],
      ["Big heading", ".foot-cta h2", "t"],
      ["Button", ".foot-cta .btn", "t"],
    ],
    [],
  ],
];

window.upgrade = (o, b) => {
  if (!o) return structuredClone(b);
  if (o.tabs) return o;
  const n = { ...structuredClone(b), ...o },
    k = o.sections.skills;
  n.tabs.forEach((t, i) => {
    if (k.l[i]) {
      t.name = k.f[3 + i];
      t.skills = k.l[i].map((r) => ({ name: r[0], text: r[1], level: r[2] }));
    }
  });
  n.sections.skills = { f: [...k.f.slice(0, 3), k.f[6]], l: [] };
  n.sections.footer.f = [
    ...o.sections.footer.f,
    ...b.sections.footer.f.slice(2),
  ];
  return n;
};
