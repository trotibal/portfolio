// Content source: output/pdf/Dragos_Ilie_Software_Engineer_CV.md (18 December 2026 version).

export const profile = {
  name: "Dragos Ilie",
  role: "Software Engineer",
  focus: "Frontend & Full-Stack · AI-Assisted Development",
  location: "Romania",
  timeZone: "Europe/Bucharest",
  availability: "Available for remote B2B contracts",
  email: "dragos.troty@gmail.com",
  github: "https://github.com/trotibal",
  githubLabel: "github.com/trotibal",
  linkedin: "https://www.linkedin.com/in/trotibal/",
  linkedinLabel: "linkedin.com/in/trotibal",
  cv: "/Dragos_Ilie_CV.pdf",
};

export const facts = [
  { value: "2014", label: "the year I started in web development, at SBM Development" },
  { value: "3", label: "platforms where I am the main frontend contributor: Travel Department, Matheson and UCD" },
  { value: "100+", label: "clients where I have carried out accessibility work, from a law firm to universities" },
  { value: "200+", label: "client websites built or maintained, across travel, law, retail, education and the public sector" },
];

export const story = [
  "I started in web development in February 2014 at SBM Development, a small Romanian company that built websites for Enhance.ie, a web company in Ireland. I turned Photoshop designs into custom websites with Bootstrap 2 and jQuery on Enhance's own CMS. As the technology moved on, I moved with it, into deeper JavaScript and newer frameworks.",
  "After about two years, Enhance was taken over by Granite Digital, a larger and fast-growing agency. That put bigger projects on the table, and each one meant adapting: a new programming language, a new CMS, a new milestone and a new challenge.",
  "Today I build React and Next.js applications from initial setup to release, working closely with clients and within cross-functional teams assembled to suit each project's requirements.",
];

export const howIWork = [
  {
    title: "From initial setup to release",
    body: "I build React and Next.js applications from the first commit to the production release, and I stay with them as they grow.",
  },
  {
    title: "AI is central to how I work",
    body: "I use Claude Code and GPT every day to plan, write, review and test code, with my own reusable skills and project instructions. I set the requirements and I verify the result.",
  },
  {
    title: "Close to clients and teams",
    body: "I work closely with clients and within cross-functional teams assembled to suit each project's requirements.",
  },
  {
    title: "Tested and accessible",
    body: "I cover interactions with Playwright and axe-core, and I have carried out WCAG work for a law firm, a bullion dealer, a state agency and three universities.",
  },
];

export const marketAtlas = {
  name: "Market Atlas",
  url: "https://market-atlas.net/",
  urlLabel: "market-atlas.net",
  image: "/work/market-atlas.jpg",
  kind: "Own product · In active development",
  summary:
    "Market Atlas is a stock and cryptocurrency analytics web application. I own the product, frontend, APIs, database and deployment.",
  points: [
    {
      title: "Heatmaps, watchlists and calendars",
      body: "I built heatmaps, searchable watchlists, stock screening, benchmarks, dividend tracking, and earnings and economic calendars in React, Next.js and TypeScript. The D3 heatmaps support keyboard navigation and TradingView Lightweight Charts show price history.",
    },
    {
      title: "Watchlists that sync across devices",
      body: "Netlify Identity and TypeScript APIs on Netlify Functions connect to Neon PostgreSQL. Optimistic concurrency prevents one device from overwriting another device's changes.",
    },
    {
      title: "Scanners that avoid duplicate runs",
      body: "I integrated market-data providers, SEC filings and news feeds with batching, pacing and caching. Scheduled scanners use signed requests and database claims to avoid duplicate runs.",
    },
    {
      title: "Tests before every release",
      body: "I maintain about 390 automated tests: calculation unit tests and Playwright coverage with axe-core checks. A Bitbucket pipeline runs lint, type checks, tests, the build and browser tests on every pull request. I manage 17 SQL migrations and the production deployments.",
    },
  ],
  stack: [
    "React",
    "Next.js",
    "TypeScript",
    "D3",
    "Lightweight Charts",
    "Netlify Functions",
    "Neon PostgreSQL",
    "Playwright",
    "axe-core",
  ],
};

export type Project = {
  name: string;
  context: string;
  highlight: { value: string; label: string };
  points: string[];
  stack: string[];
  image?: string;
  mobile?: string;
  caption?: string;
  brands?: { name: string; desktop: string; mobile: string }[];
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    name: "Travel Department, Outbounder and Belfast Telegraph Travel",
    context: "Guided group holidays sold in Ireland and the UK",
    highlight: { value: "6", label: "repositories, one UI library" },
    points: [
      "Built the original Travel Department frontend in React and Next.js in 2023, with responsive navigation, reusable content components and holiday search by destination, date and passenger count.",
      "Main contributor to the shared TypeScript UI library, with more than half of its commits since 2023. Five applications use it across three brands: content, booking, reservation management, gift vouchers and travel-agent accounts.",
      "Extended the booking flow with backend developers for passenger counts, room occupancy, availability and optional extras, and reduced the tours listing to a single API call that also fills the filter dropdowns.",
      "Initialised the correct brand before hydration in four applications and coordinated shared UI releases through Git submodules.",
      "Prepared the upgrade of all six repositories to Next.js 16, React 19 and Node 26 in December 2026, now in review.",
    ],
    stack: ["React", "Next.js", "TypeScript", "Git submodules"],
    image: "/work/travel-department.jpg",
    brands: [
      { name: "Travel Department", desktop: "/work/travel-department.jpg", mobile: "/work/travel-department-m.jpg" },
      { name: "Outbounder", desktop: "/work/outbounder.jpg", mobile: "/work/outbounder-m.jpg" },
      { name: "Belfast Telegraph Travel", desktop: "/work/bt-travel.jpg", mobile: "/work/bt-travel-m.jpg" },
    ],
    links: [
      { label: "traveldepartment.ie", href: "https://www.traveldepartment.ie/" },
      { label: "outbounder.ie", href: "https://www.outbounder.ie/" },
      { label: "bt.traveldepartment.co.uk", href: "https://bt.traveldepartment.co.uk/" },
    ],
  },
  {
    name: "Matheson",
    context: "Irish corporate law firm",
    highlight: { value: "App Router", label: "on headless WordPress" },
    points: [
      "Built the frontend with Next.js App Router on headless WordPress through GraphQL, with Algolia search and reusable editorial blocks for people, news and insights. Largest contributor in a team of 13.",
      "Managed merges from development through staging to production, with staged releases on AWS Amplify.",
      "Built each component from the Figma designs with its own configurable colour options, and kept them accessible: axe-core findings, colour contrast, heading order and semantic structure across navigation, video, pagination and card components.",
      "Maintain the site continuously after launch, including news and insight card navigation across touch, mouse, keyboard and hybrid devices.",
    ],
    stack: ["Next.js", "GraphQL", "WordPress", "Algolia", "AWS Amplify", "Accessibility"],
    image: "/work/matheson.jpg",
    mobile: "/work/matheson-m.jpg",
    links: [{ label: "matheson.com", href: "https://www.matheson.com/" }],
  },
  {
    name: "Merrion Gold",
    context: "Dublin gold and silver bullion dealer",
    highlight: { value: "Sole", label: "frontend developer on the storefront" },
    points: [
      "Sole frontend developer on the storefront, built in Next.js and TypeScript from the first commit, working with backend developers on the APIs.",
      "Built the content component library: hero banner, feature, tab, carousel, gallery, video, quote, item card and logo wall blocks, Trustpilot reviews, blog listing and blog detail.",
      "Built the customer journey screens and connected them to the backend APIs: product listing and product pages, cart, checkout, order confirmation, registration, login, password reset, profile, order history and order details.",
      "Added a Recharts dashboard for precious-metals pricing with currency, unit and date-range controls, automatic and manual refresh, and chart export.",
      "Completed several accessibility rounds on the storefront.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind", "Recharts", "REST", "Accessibility"],
    image: "/work/merrion-gold.jpg",
    mobile: "/work/merrion-gold-m.jpg",
    links: [{ label: "merriongold.ie", href: "https://www.merriongold.ie/" }],
  },
  {
    name: "Fine Software",
    context: "Czech developer of GEO5 geotechnical engineering software, sold through its own online shop",
    highlight: { value: "10 → 12", label: "Laravel upgrade, plus a Next.js redesign" },
    points: [
      "Built the Vue.js and Laravel Blade shop frontend, with a separate colour theme for each product, and connected purchasing, checkout and account screens to APIs.",
      "Adapted interfaces for software keys, languages, upgrades, subscriptions and renewals as licensing rules changed, and improved student verification, admin order details, invoices and transactional emails.",
      "Improved site speed with WebP images, preloading and layout-shift fixes.",
      "Developed a Next.js redesign with API-driven navigation and product listings, and contributed routing, middleware and dependency changes for the upgrade from Laravel 10 to 12.",
    ],
    stack: ["Vue.js", "Laravel", "Next.js"],
    image: "/work/fine-software.jpg",
    mobile: "/work/fine-software-m.jpg",
    links: [{ label: "finesoftware.eu", href: "https://www.finesoftware.eu/" }],
  },
  {
    name: "Circol ELT, Pensions Management Institute and Cairn Homes",
    context: "Umbraco websites for Ireland's tyre compliance scheme, a pensions body and an Irish homebuilder",
    highlight: { value: "Umbraco", label: "frontend builds" },
    points: [
      "Built the frontend for Circol ELT, Ireland's tyre compliance scheme, including the member and collector finder by county.",
      "Built frontend templates for the Pensions Management Institute and Cairn Homes on Umbraco, and worked on the PMI go-live in July 2024.",
    ],
    stack: ["Umbraco", "HTML", "Sass", "JavaScript"],
    image: "/work/circol-elt.jpg",
    mobile: "/work/circol-elt-m.jpg",
    links: [{ label: "circolelt.ie", href: "https://circolelt.ie/" }],
  },
  {
    name: "Munster Bovine",
    context: "Irish cattle breeding and herd services provider",
    highlight: { value: "5", label: "React apps inside one Umbraco site" },
    points: [
      "Built the frontend prototype and responsive templates, then worked across the React apps embedded in its Umbraco site: the bull list with API-driven search, filters, pagination, remembered preferences and media, and a global bull search with a shortlist and profile, data and ancestry views.",
    ],
    stack: ["React", "REST", "Umbraco"],
    image: "/work/munster-bovine.jpg",
    mobile: "/work/munster-bovine-m.jpg",
    links: [{ label: "munsterbovine.ie", href: "https://www.munsterbovine.ie/" }],
  },
  {
    name: "Marine Institute",
    context: "Irish state marine agency",
    highlight: { value: "Figma", label: "to a WordPress component system editors control" },
    points: [
      "Rebuilt the WordPress theme as a component system matched to the Figma designs at mobile, tablet and desktop widths: a header with click-to-open mega-menus, heroes, card grids with mobile carousels, galleries, side navigation and a notice carousel with pause, dots and keyboard control.",
      "Gave editors control without developer changes through ACF block options: a colour skin per section, button colours, two to five cards per row, header variants, image focal points and spacing.",
      "Kept a large component set consistent while content was poured in. I wrote a component contract with linting of stored block values, fixtures for every variant and difficult state, and Playwright regression scripts that check duplicate ids, heading order and before-and-after screenshots across pages.",
      "Resolved two WCAG review rounds: colour contrast, target size, unique ids, focus rings and keyboard-focusable scroll regions.",
    ],
    stack: ["WordPress/ACF", "Sass", "Playwright", "Figma", "Accessibility"],
    image: "/work/marine-institute.jpg",
    mobile: "/work/marine-institute-m.jpg",
    links: [],
  },
  {
    name: "UCD, UCC and University of Galway",
    context: "Irish universities",
    highlight: { value: "UCD", label: "design library, main contributor" },
    points: [
      "Main contributor to the UCD design library, a set of themeable components for Terminalfour publishing used across UCD sites, in a repository with 14 contributors.",
      "Built Open Day modules for UCC and carried out its 2024 accessibility work: carousel pause controls, accordions, focus handling and the cookie banner.",
      "Built student-story templates and new components for the University of Galway.",
    ],
    stack: ["Terminalfour", "Bootstrap", "Sass", "Accessibility"],
    links: [
      { label: "ucd.ie", href: "https://www.ucd.ie/" },
      { label: "ucc.ie", href: "https://www.ucc.ie/" },
    ],
  },
];

export const experience = [
  {
    period: "Oct 2016 – Present",
    title: "Senior Front-End Developer",
    company: "SBM Development",
    meta: "On-site, Romania",
    body: "Small Romanian software company that builds client projects for Granite Digital, the Irish digital agency that took over Enhance.ie. I first worked here as a Front-End Web Developer from Feb 2014 to Apr 2016, and returned in the senior role in Oct 2016. Alongside project work I handle daily scheduled support tickets and P1 production incidents across a large portfolio of client sites.",
  },
  {
    period: "In active development",
    title: "Independent Developer",
    company: "Market Atlas",
    meta: "Own product",
    body: "A stock and cryptocurrency analytics web application. I own the product, frontend, APIs, database and deployment.",
  },
  {
    period: "Mar 2021 – May 2026",
    title: "Contract Front-End Developer",
    company: "Fine Software",
    meta: "Remote, part-time",
    body: "Fine Software is a Czech company that develops GEO5 geotechnical engineering software and sells it through its own online shop. Part-time contract alongside SBM.",
  },
  {
    period: "Jan 2015 – Feb 2021",
    title: "Freelance Front-End Developer",
    company: "MRE Development",
    meta: "Romania",
    body: "Freelance work alongside employed roles. Clients included MenuPages, an Irish restaurant guide. I built responsive interfaces and maintained client sites with AngularJS, JavaScript and Bootstrap.",
  },
  {
    period: "May 2016 – Oct 2016",
    title: "Web Developer",
    company: "Gala Coral Interactive",
    meta: "Gibraltar",
    body: "Online division of Gala Coral, the UK betting and gaming group behind coral.co.uk. I built time-sensitive promotional pages for coral.co.uk, worked on internal projects and coordinated publishing with the webmaster team through Jira.",
  },
  {
    period: "Feb 2014 – Apr 2016",
    title: "Front-End Web Developer",
    company: "SBM Development",
    meta: "Romania",
    body: "I turned Photoshop designs into custom websites with Bootstrap 2 and jQuery at beginning stages on Enhance's own CMS.",
  },
];

export const skills = [
  {
    group: "Frontend",
    items: ["React", "Next.js (App Router)", "TypeScript", "JavaScript", "Vue.js", "HTML", "CSS/Sass", "Tailwind", "Bootstrap"],
  },
  {
    group: "AI-assisted engineering",
    items: ["Claude Code", "GPT", "Custom Claude Code skills", "Project instruction files", "AI-assisted planning", "Implementation", "Code review", "Testing"],
  },
  {
    group: "Accessibility and testing",
    items: ["WCAG 2.2", "axe-core", "Keyboard and focus behaviour", "Playwright", "Unit testing", "Visual regression checks"],
  },
  {
    group: "Backend and data",
    items: ["Node.js", "Netlify Functions", "PostgreSQL", "SQL", "MySQL", "REST", "GraphQL", "PHP/Laravel"],
  },
  {
    group: "Platforms and delivery",
    items: ["Headless WordPress/ACF", "Umbraco", "Terminalfour", "Strapi", "Algolia", "AWS Amplify", "Netlify", "Git", "Bitbucket Pipelines"],
  },
  {
    group: "Charts and search visibility",
    items: ["D3", "TradingView Lightweight Charts", "Recharts", "SEO/GEO", "Core Web Vitals"],
  },
];

export const languages = ["Romanian (native)", "English (C1)", "Spanish (B2)", "French (A2)"];
export const education = "Finance and Banking studies, Spiru Haret University, Romania, 2008 – 2011";
