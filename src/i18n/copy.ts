// All site copy, one object per language with an identical shape.
// English is the source; zh-TW is written for Taiwanese readers, not translated line by line.
// FreshToGo copy follows the product's own brand brief (freshtogo-marketing-video/BRAND.md).

import { workEn, workZh } from "./work";

export type Lang = "zh" | "en";

export const EMAIL = "support@handyla.co";

const en = {
  htmlLang: "en",
  path: "/en/",
  meta: {
    title: "QI SI (奇斯科技) — App, website and software development in Taipei",
    description:
      "QI SI TECHNOLOGY (奇斯科技) is a product studio in Taipei. We design and build mobile apps, websites, SaaS and internal systems for clients, and sports tech of our own, and stay responsible for them from the first sketch to the live release.",
  },
  a11y: {
    skip: "Skip to content",
    nav: "Main",
    langSwitch: "Language",
    home: "QI SI TECHNOLOGY, home",
    menu: "Menu",
  },
  header: { cta: "Contact us" },
  nav: [
    { href: "work/", label: "Work" },
    { href: "services/", label: "Services" },
    { href: "sports-tech/", label: "Sports tech" },
    { href: "#process", label: "How we work" },
  ],
  hero: {
    title: ["Where rare ideas", "go live."],
    lede:
      "QI SI is a product studio in Taipei, building apps, websites and SaaS for you and the people you serve. Fast, because AI is built into how we work. Solid, because we answer for every line we ship.",
    ctaPrimary: "Start a project",
    ctaSecondary: "See our work",
    pause: "Pause the background animation",
    play: "Play the background animation",
  },
  // Pinned, scroll-driven statement under the hero. {…} and […] mark the two phrases that stay
  // on screen when the rest of the sentence scatters: what the client asks for, and what their users need.
  statement: {
    label: "What we believe",
    text: "We build {what you asked for}. Then we go one step further and build [what your users need], because a product only works when it works for the people who pay for it and the people who use it.",
    end: "Built for both.",
  },
  work: workEn,
  workIndex: {
    path: "/en/work/",
    meta: {
      title: "Work: apps, websites and systems we’ve shipped — QI SI",
      description: "Products QI SI has designed, built and shipped: a consumer app, the WAWA HOUSE fragrance shop, a court booking system and a scrap-car operations system, plus Spin Coach, our sports-tech app in testing.",
    },
    chapter: "Work",
    title: "Built, shipped, |and still shipping.",
    intro: "These products are live. We built each one end to end, and we kept shipping after launch, based on what the people using it ran into. Our own prototypes sit apart, under In the lab.",
    jump: "Projects on this page",
    labTitle: "In the lab",
    labIntro: "Our own products, built the same way and not released yet.",
    labCta: "See the prototype",
    cta: "Read the case study",
    homeAll: "See all work",
    back: "All work",
  },
  process: {
    chapter: "How we work",
    title: "One deep, one bright.",
    intro:
      "In our mark, the deep grain stands for reliable technology and the bright one for warm, energetic innovation. That’s how we work: AI gets us to new ideas fast, and the engineering underneath is ours to answer for. You need both.",
    bright: {
      word: "Fast",
      title: "Where AI speeds us up",
      items: [
        "Exploring directions and prototypes early",
        "Drafting and scaffolding code",
        "Writing tests and widening their coverage",
        "Reviewing changes for what people miss",
        "Keeping documentation current",
      ],
    },
    deep: {
      word: "Solid",
      title: "What stays with us",
      items: [
        "Deciding what’s worth building, for you and your users",
        "Architecture, and the trade-offs behind it",
        "Every interaction and every detail of the interface",
        "Reviewing every line before it ships",
        "The call on when it’s ready",
      ],
    },
    ownTitle: "What we take responsibility for",
    own: [
      { name: "Both sides", text: "What you need, and what the people who’ll use it need. We work out both, and why, before anyone opens an editor." },
      { name: "The experience", text: "Flows, states, edge cases, empty screens and error messages, all designed on purpose." },
      { name: "The engineering", text: "An architecture that fits, code that’s tested and reviewed, and a stack chosen for this product." },
      { name: "The launch", text: "Store releases, servers, the unglamorous last mile. It isn’t finished until it’s live." },
      { name: "The handover", text: "Readable code and clear documentation, so whoever maintains it next can keep going." },
    ],
  },
  build: {
    chapter: "Services",
    title: "Whatever the problem calls for.",
    intro: "We’re technology-agnostic. We choose the stack after we understand the problem and the people it’s for, never before.",
    stackA: "No house stack.",
    stackB: "The right one is an answer, not a starting point.",
    more: "Services and how a project runs",
    items: [
      { name: "Mobile apps", body: "iOS and Android, from the first store release through every update after it." },
      { name: "Websites", body: "Marketing sites and web apps that load fast, read well and are easy to change." },
      { name: "SaaS products", body: "Subscription software with the accounts, roles and admin tools a working business needs." },
      { name: "Internal tools", body: "Dashboards and back-office systems that keep an operation running." },
      { name: "Backends & APIs", body: "The services, data and integrations everything else depends on." },
      { name: "Something else", body: "If it’s software and it has to work, tell us about it." },
    ],
  },
  contact: {
    title: "Have something that needs to go live?",
    body: "Tell us what you’re building, who it’s for, where it stands today, and what “done” looks like to you. We’ll take it from there.",
    copy: "Copy email",
    copied: "Copied",
    addressLabel: "Studio",
    emailLabel: "Email",
  },
  footer: {
    legal: "QI SI TECHNOLOGY LIMITED",
    city: "Taipei, Taiwan",
  },
  address: "1F., No. 39, Sec. 2, Kaifeng St., Wanhua Dist., Taipei City 108, Taiwan",
  notFound: {
    title: "This page didn’t ship.",
    body: "The address may be mistyped, or the page has moved.",
    back: "Back to the homepage",
  },
};

export type Copy = typeof en;

const zh: Copy = {
  htmlLang: "zh-Hant-TW",
  path: "/",
  meta: {
    title: "奇斯科技 QI SI｜台北 App、網站與軟體開發",
    description:
      "奇斯科技是台北的產品工作室，接受委託開發 App、網站、SaaS 與內部系統，也打造自己的運動科技產品。不只做出客戶要的，也做出客戶的使用者需要的，從第一張草圖一路負責到正式上線。",
  },
  a11y: {
    skip: "跳到主要內容",
    nav: "主選單",
    langSwitch: "語言",
    home: "奇斯科技首頁",
    menu: "選單",
  },
  header: { cta: "聯絡我們" },
  nav: [
    { href: "work/", label: "案例" },
    { href: "services/", label: "服務" },
    { href: "sports-tech/", label: "運動科技" },
    { href: "#process", label: "工作方式" },
  ],
  hero: {
    title: ["讓獨特的可能，", "在這裡上線。"],
    lede:
      "奇斯科技是台北的產品工作室，為你、也為你要服務的人，打造 App、網站與 SaaS 產品。AI 讓我們快，親自把關讓成品穩，從草圖到上線之後全程負責。",
    ctaPrimary: "聊聊你的專案",
    ctaSecondary: "看看案例",
    pause: "暫停背景動畫",
    play: "播放背景動畫",
  },
  statement: {
    label: "我們相信",
    text: "我們做出{你要的}，再多走一步，做出[你的使用者需要的]。因為一個產品，要讓委託的你和每天使用它的人都滿意，才算真的做成。",
    end: "兩邊都要顧到。",
  },
  work: workZh,
  workIndex: {
    path: "/work/",
    meta: {
      title: "案例：App、網站與系統開發作品｜奇斯科技 QI SI",
      description: "奇斯科技設計、開發並上線的產品：消費者 App、泰香旺旺屋香氛選物店官網、羽球場預約系統、報廢車收購管理系統，以及研發中的運動科技 App「旋轉教練」。",
    },
    chapter: "案例",
    title: "做出來、上線了，|持續更新中。",
    intro: "以下的產品都已經上線，從頭到尾由我們打造，上線之後也依照使用者實際遇到的狀況持續更新。還在測試中的自有產品，另外放在最下方的「研發中」。",
    jump: "本頁案例",
    labTitle: "研發中",
    labIntro: "我們自己的產品，用同樣的方式打造，還沒正式推出。",
    labCta: "看產品原型",
    cta: "看完整案例",
    homeAll: "看全部案例",
    back: "所有案例",
  },
  process: {
    chapter: "工作方式",
    title: "一深一亮。",
    intro:
      "標誌裡的深藍米粒代表穩健可靠的技術底蘊，亮橘米粒代表積極、有溫度的創新能量。我們做事也是這樣：用 AI 加速，更快走到新點子；底下是我們親自把關的工程。兩者缺一不可。",
    bright: {
      word: "快",
      title: "AI 幫我們加速的",
      items: [
        "前期快速探索方向、做出原型",
        "起草程式碼、搭好骨架",
        "撰寫測試，並補齊覆蓋範圍",
        "審查變更，抓出人容易漏看的地方",
        "讓文件隨時跟上進度",
      ],
    },
    deep: {
      word: "穩",
      title: "始終由我們把關的",
      items: [
        "判斷什麼值得做，對你、也對你的使用者",
        "架構設計，以及背後的取捨",
        "每一個互動、介面上的每個細節",
        "每一行程式碼上線前的審查",
        "什麼時候可以上線的最後決定",
      ],
    },
    ownTitle: "我們負責|到底的事",
    own: [
      { name: "兩邊", text: "你需要什麼，實際使用的人又需要什麼。兩邊都搞清楚、知道為什麼，才打開編輯器。" },
      { name: "體驗", text: "流程、狀態、例外情境、空白畫面、錯誤訊息，每一處都經過設計。" },
      { name: "工程", text: "架構貼合問題，程式碼經過測試與審查，技術選型是為了這個產品。" },
      { name: "上線", text: "上架審核、伺服器，那些不起眼卻最關鍵的最後一哩路。沒上線，就不算完成。" },
      { name: "交接", text: "看得懂的程式碼、寫清楚的文件，之後誰來接手維護，都能順順地接下去。" },
    ],
  },
  build: {
    chapter: "服務",
    title: "問題需要什麼，|我們就做什麼。",
    intro: "我們不綁定任何技術。先弄懂問題、弄懂要用它的人，再決定用什麼技術，這個順序不會反過來。",
    stackA: "沒有固定的技術棧。",
    stackB: "適合的技術是答案，不是起點。",
    more: "服務內容與合作流程",
    items: [
      { name: "行動 App", body: "iOS 與 Android，從第一版上架，到之後的每一次更新。" },
      { name: "網站", body: "形象網站到網頁應用，載入快、讀起來舒服，之後要改也容易。" },
      { name: "SaaS 產品", body: "訂閱制軟體，連同帳號、權限與管理工具，真正在營運的產品該有的都有。" },
      { name: "內部系統", body: "讓營運順利運轉的儀表板與後台系統。" },
      { name: "後端與 API", body: "其他一切都仰賴的服務、資料與系統串接。" },
      { name: "其他需求", body: "只要是軟體，而且必須真的能用，都歡迎來聊。" },
    ],
  },
  contact: {
    title: "手上有|需要上線的|產品嗎？",
    body: "跟我們說說你在做什麼、做給誰用、現在進展到哪裡，還有你心中「完成」的樣子。接下來，交給我們。",
    copy: "複製信箱",
    copied: "已複製",
    addressLabel: "地址",
    emailLabel: "信箱",
  },
  footer: {
    legal: "奇斯科技 QI SI TECHNOLOGY LIMITED",
    city: "台灣台北",
  },
  address: "台北市萬華區開封街2段39號1樓",
  notFound: {
    title: "這一頁|沒有上線。",
    body: "網址可能打錯了，或是頁面已經搬家。",
    back: "回到首頁",
  },
};

export const copy: Record<Lang, Copy> = { en, zh };
