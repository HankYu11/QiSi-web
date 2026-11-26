// Copy for the two landing pages people arrive at from search and from AI answers:
//   /services/     — clients looking to outsource an app, website or system (軟體外包・委託開發)
//   /sports-tech/  — companies, venues and coaches looking for a sports-tech partner (運動科技合作)
// Facts only from the rest of the site: copy.ts (services, process, address), work.ts (FreshToGo stack and counts),
// cases.ts (court, scrap, WAWA HOUSE stacks and features) and lab.ts (Spin Coach numbers and their limits).
// The FAQ answers lead with the answer, so search snippets and AI assistants can quote them as they are.
// Not stated anywhere: prices, timelines, team size, partners, clients beyond the case studies.

import { EMAIL, type Lang } from "./copy";
import { workEn, workZh } from "./work";
import { labs } from "./lab";

export type LandingSlug = "services" | "sports-tech";

type Link = { href: string; label: string };
export type Landing = {
  slug: LandingSlug;
  path: string;
  meta: { title: string; description: string };
  /** name in the breadcrumb trail */
  crumb: string;
  chapter: string;
  title: string;
  lede: string;
  ctaPrimary: string;
  ctaSecondary: Link;
  facts: { k: string; v: string }[];
  /** project cards: case slugs, FreshToGo ("freshtogo") or a lab product ("spin-coach") */
  workTitle: string;
  work: string[];
  /** says the card screens are real interfaces with sample data */
  workNote: string;
  band: { title: string; intro: string; items: { n: string; label: string }[]; note: string; link: Link };
  offerTitle: string;
  offerIntro: string;
  offers: { name: string; body: string; link?: Link }[];
  stepsTitle: string;
  steps: { title: string; body: string }[];
  faqTitle: string;
  faq: { q: string; a: string; link?: Link }[];
};

const spinEn = labs["spin-coach"].en;
const spinZh = labs["spin-coach"].zh;

const servicesEn: Landing = {
  slug: "services",
  path: "/en/services/",
  meta: {
    title: "App, website and software development in Taipei — QI SI",
    description:
      "Outsource your app, website, SaaS or internal system to QI SI, a product studio in Taipei. We work out what you and your users need, then design, build, test and launch it, and keep shipping after launch.",
  },
  crumb: "Services",
  chapter: "Software development services",
  title: "Apps, websites and systems, |from the first sketch |to long after launch.",
  lede:
    "QI SI is a product studio in Taipei. Hand us your mobile app, website, SaaS product or internal system: we work out what you and your users need, then design, build, test and launch it, and keep shipping updates based on what the people using it run into.",
  ctaPrimary: "Start a project",
  ctaSecondary: { href: "/en/work/", label: "See our work" },
  facts: [
    { k: "Studio", v: "QI SI TECHNOLOGY LIMITED, Taipei" },
    { k: "We build", v: "Mobile apps, websites, SaaS, internal systems, backends and APIs" },
    { k: "Live products", v: "4, all still shipping updates" },
    { k: "Contact", v: EMAIL },
  ],
  offerTitle: "What you can |hand us",
  offerIntro: "We choose the stack after we understand the problem and the people it’s for. Most of these come with a live product we built end to end.",
  offers: [
    {
      name: "Mobile apps",
      body: "iOS and Android from one shared codebase, from the first store release through every update after it. FreshToGo’s shopper side and shop side live in a single app.",
      link: { href: "/en/work/freshtogo/", label: "FreshToGo" },
    },
    {
      name: "Websites and online shops",
      body: "Marketing sites, shops and web apps that load fast, that search engines can read, and that are easy to change, like the WAWA HOUSE site and shop.",
      link: { href: "/en/work/wawa-house/", label: "WAWA HOUSE" },
    },
    {
      name: "Booking and operations systems",
      body: "Booking systems and back offices with the accounts, roles and admin tools a working business needs, like a badminton venue’s booking system. Subscription software too.",
      link: { href: "/en/work/court-booking/", label: "Court booking" },
    },
    {
      name: "LINE Official Accounts and LIFF",
      body: "Bookings, notifications, member pages and field work inside LINE, where customers and staff already are. In our scrap-car system, salespeople, drivers and the courier work entirely in LINE.",
      link: { href: "/en/work/scrap-cars/", label: "Scrap-car operations" },
    },
    {
      name: "Backends, APIs and AI features",
      body: "The services, data and integrations a product stands on, such as an ECPay payment integration and the Claude API. The WAWA HOUSE back office uses AI to help write product copy.",
    },
    {
      name: "Sports tech",
      body: "Measuring serve spin with a phone camera, and booking systems for venues. Spin Coach, our own app in testing, reads table-tennis serves.",
      link: { href: "/en/sports-tech/", label: "Sports tech" },
    },
  ],
  stepsTitle: "How a project runs",
  steps: [
    { title: "Tell us about it", body: "What you’re building, who it’s for, where it stands today, and what “done” looks like to you. An email is enough to start." },
    { title: "Both sides, first", body: "What you need, and what the people who’ll use it need. We work out both, and why, before anyone opens an editor." },
    { title: "Design and build", body: "Flows, states, edge cases and error messages, all designed on purpose. AI speeds up the drafting; we review every line before it ships." },
    { title: "Launch", body: "Store releases, servers, the unglamorous last mile. It isn’t finished until it’s live." },
    { title: "After launch", body: "We keep shipping based on what people run into. Whoever maintains it next gets readable code and clear documentation." },
  ],
  band: {
    title: workEn.proofTitle,
    intro: workEn.proofIntro,
    items: workEn.proof,
    note: workEn.proofNote,
    link: { href: workEn.path, label: "Read the FreshToGo case study" },
  },
  workTitle: "Products we’ve shipped",
  work: ["freshtogo", "wawa-house", "court-booking", "scrap-cars"],
  workNote: "Card screens are the real interfaces, shown with sample data.",
  faqTitle: "Questions clients ask",
  faq: [
    {
      q: "What does QI SI do?",
      a: "QI SI (奇斯科技, QI SI TECHNOLOGY LIMITED) is a product studio in Taipei, Taiwan. We design, build and launch mobile apps, websites, SaaS products, internal systems and backends for clients, and build products of our own such as Spin Coach. We build what the client asks for, and what the client’s own users need.",
    },
    {
      q: "Can we outsource our app or system to you?",
      a: "Yes. You can hand us all of it: working out the requirements, designing the flows and interface, building and testing, and launching to the app stores and servers. FreshToGo, the WAWA HOUSE site and shop, the court booking system and the scrap-car operations system were all built end to end by us.",
    },
    {
      q: "What should we prepare before we talk?",
      a: `Email ${EMAIL} with what you’re building, who it’s for, where it stands today and what “done” looks like to you. It doesn’t need to be worked out yet: working out what you and your users need is the first step of our job.`,
    },
    {
      q: "How do you price and schedule a project?",
      a: "It depends on what needs to be built. Email us about the project; once we understand it, we’ll talk through the scope, the quote and the timeline with you.",
    },
    {
      q: "Which technologies do you use?",
      a: "We have no house stack; we choose one after we understand the problem. Products we’ve shipped use Kotlin Multiplatform and Compose Multiplatform (one codebase for iOS and Android), Ktor on Google Cloud Run, React, Vue 3, Laravel, the LINE Messaging API and LIFF, an ECPay payment integration and the Claude API.",
    },
    {
      q: "Do you use AI? How do you keep the quality up?",
      a: "Yes. AI helps us explore directions, draft code, write tests and review changes. The architecture, every detail of the interface, the review of every line before it ships, and the call on when it’s ready stay with us.",
    },
    {
      q: "Do you keep working on it after launch?",
      a: "Yes. Our products keep shipping after launch, based on what the people using them run into. If someone else will maintain it, we hand over readable code and clear documentation.",
    },
    {
      q: "Can you build on LINE?",
      a: "Yes. Our court booking, scrap-car and WAWA HOUSE systems use the LINE Messaging API and LIFF: booking confirmations in LINE, a LINE menu for salespeople and drivers, and member and admin pages.",
    },
    {
      q: "Where are you based?",
      a: `In Taipei, Taiwan: 1F., No. 39, Sec. 2, Kaifeng St., Wanhua Dist., Taipei City 108. Email ${EMAIL}.`,
    },
  ],
};

const servicesZh: Landing = {
  slug: "services",
  path: "/services/",
  meta: {
    title: "軟體開發外包：App、網站、系統｜奇斯科技 QI SI",
    description:
      "想把 App、網站、SaaS 或內部系統外包開發？奇斯科技是台北的產品工作室，先弄清楚你和你的使用者需要什麼，再設計、開發、測試到上線，上線之後持續更新。",
  },
  crumb: "服務",
  chapter: "軟體開發外包・委託開發",
  title: "App、網站與系統，|從第一張草圖|負責到上線之後。",
  lede:
    "奇斯科技是台北的產品工作室。行動 App、網站、SaaS 產品或內部系統，都可以交給我們：先弄清楚你和你的使用者需要什麼，再設計、開發、測試、上線；上線之後，也依照使用的人實際遇到的狀況持續更新。",
  ctaPrimary: "聊聊你的專案",
  ctaSecondary: { href: "/work/", label: "看看案例" },
  facts: [
    { k: "公司", v: "奇斯科技 QI SI TECHNOLOGY LIMITED，台北" },
    { k: "開發項目", v: "行動 App、網站、SaaS、內部系統、後端與 API" },
    { k: "已上線產品", v: "4 個，上線後都持續更新" },
    { k: "聯絡", v: EMAIL },
  ],
  offerTitle: "可以交給|我們的事",
  offerIntro: "先弄懂問題和要用它的人，再決定用什麼技術。以下大部分項目，都有我們從頭到尾打造、已經上線的產品可以看。",
  offers: [
    {
      name: "行動 App",
      body: "iOS 與 Android 共用一份程式碼，從第一版上架，到之後的每一次更新。鮮款款的消費者端和店家端，就在同一個 App 裡。",
      link: { href: "/work/freshtogo/", label: "鮮款款" },
    },
    {
      name: "網站與購物網站",
      body: "形象官網、購物網站到網頁應用，載入快、Google 讀得懂，之後要改也容易，像是泰香旺旺屋的官網與購物系統。",
      link: { href: "/work/wawa-house/", label: "泰香旺旺屋" },
    },
    {
      name: "預約與營運系統",
      body: "預約系統與管理後台，連同帳號、權限與管理工具，真正在營運的產品該有的都有，像是羽球場的預約系統。訂閱制的 SaaS 也做。",
      link: { href: "/work/court-booking/", label: "羽球場預約系統" },
    },
    {
      name: "LINE 官方帳號與 LIFF",
      body: "預約確認、通知、會員頁面和外勤作業，直接在客戶和員工每天打開的 LINE 裡完成。報廢車收購管理系統的業務、司機和送件大哥，都直接在 LINE 上作業。",
      link: { href: "/work/scrap-cars/", label: "報廢車收購管理系統" },
    },
    {
      name: "後端、API 與 AI 功能",
      body: "撐起整個產品的服務、資料與系統串接，像是串接綠界金流和 Claude API。泰香旺旺屋的管理後台，會用 AI 幫忙寫商品文案。",
    },
    {
      name: "運動科技",
      body: "用手機相機量測發球的旋轉，也替球館打造預約系統。我們自己開發中的 App「旋轉教練」，看得懂桌球發球的旋轉。",
      link: { href: "/sports-tech/", label: "運動科技" },
    },
  ],
  stepsTitle: "合作流程",
  steps: [
    { title: "先聊聊", body: "跟我們說說你在做什麼、做給誰用、現在進展到哪裡，還有你心中「完成」的樣子。寄一封信就能開始。" },
    { title: "兩邊都搞清楚", body: "你需要什麼，實際使用的人又需要什麼。兩邊都搞清楚、知道為什麼，才打開編輯器。" },
    { title: "設計與開發", body: "流程、狀態、例外情境和錯誤訊息，每一處都經過設計。AI 幫我們加速起草，每一行程式碼上線前都由我們親自審查。" },
    { title: "上線", body: "上架審核、伺服器，那些不起眼卻最關鍵的最後一哩路。沒上線，就不算完成。" },
    { title: "上線之後", body: "依照使用者實際遇到的狀況持續更新。之後換人維護，也有看得懂的程式碼和寫清楚的文件可以接。" },
  ],
  band: {
    title: workZh.proofTitle,
    intro: workZh.proofIntro,
    items: workZh.proof,
    note: workZh.proofNote,
    link: { href: workZh.path, label: "看鮮款款完整案例" },
  },
  workTitle: "已經上線的產品",
  work: ["freshtogo", "wawa-house", "court-booking", "scrap-cars"],
  workNote: "卡片畫面為實際介面，店家、價格與姓名為示意資料。",
  faqTitle: "常見問題",
  faq: [
    {
      q: "奇斯科技是做什麼的？",
      a: "奇斯科技（QI SI TECHNOLOGY LIMITED）是台北的產品工作室，為客戶設計、開發行動 App、網站、SaaS 產品、內部系統與後端 API，並負責到正式上線；也打造自己的產品，像是旋轉教練。我們不只做出客戶要的，也做出客戶的使用者需要的。",
    },
    {
      q: "可以把 App 或系統|外包給你們開發嗎？",
      a: "可以。從釐清需求、設計流程與介面、開發與測試，到上架審核和伺服器上線，都可以整個交給我們。鮮款款、泰香旺旺屋的官網與購物系統、羽球場預約系統和報廢車收購管理系統，都是我們從頭到尾打造的。",
    },
    {
      q: "開始談之前，要準備什麼？",
      a: `寄信到 ${EMAIL}，說說你在做什麼、做給誰用、現在進展到哪裡，還有你心中「完成」的樣子。還沒想清楚也沒關係，弄清楚你和使用者需要什麼，本來就是我們工作的第一步。`,
    },
    {
      q: "費用和時程怎麼估？",
      a: "要看專案範圍而定。先寄信跟我們聊聊你的專案，我們弄清楚之後，再跟你討論範圍、報價與時程。",
    },
    {
      q: "你們用什麼技術？",
      a: "我們不綁定任何技術，先弄懂問題再選。已上線的產品用過 Kotlin Multiplatform 與 Compose Multiplatform（iOS、Android 共用程式碼）、Google Cloud Run 上的 Ktor、React、Vue 3、Laravel、LINE Messaging API 與 LIFF、綠界金流串接，以及 Claude API。",
    },
    {
      q: "你們用 AI 開發嗎？品質怎麼顧？",
      a: "會用。AI 幫我們探索方向、起草程式碼、撰寫測試、審查變更；架構設計、介面的每個細節、每一行程式碼上線前的審查，以及什麼時候可以上線，始終由我們親自把關。",
    },
    {
      q: "上線之後會繼續維護嗎？",
      a: "會。我們的產品上線後，都依照使用者實際遇到的狀況持續更新。如果之後要交給別人維護，我們會留下看得懂的程式碼和寫清楚的文件。",
    },
    {
      q: "可以串接 LINE 官方帳號嗎？",
      a: "可以。羽球場預約、報廢車收購和泰香旺旺屋的系統都用了 LINE Messaging API 與 LIFF：在 LINE 裡確認預約、給業務和司機用的 LINE 選單，還有會員與管理員頁面。",
    },
    {
      q: "公司在哪裡？",
      a: `台北市萬華區開封街2段39號1樓。信箱 ${EMAIL}。`,
    },
  ],
};

const sportsEn: Landing = {
  slug: "sports-tech",
  path: "/en/sports-tech/",
  meta: {
    title: "Sports tech development and partnerships — QI SI",
    description:
      "QI SI builds sports tech in Taipei. Spin Coach, our own app in testing, uses a phone’s 240 fps slow motion to measure table-tennis serve spin and answers in about a second. We also built a badminton venue’s booking system.",
  },
  crumb: "Sports tech",
  chapter: "Sports tech",
  title: "Let’s build sports tech |that holds up on court.",
  lede:
    "Spin Coach is our own product in testing: a phone beside the table that reads a serve’s spin in about a second. We also built the booking system a badminton venue runs on. If you’re a sports brand, a venue, a coaching team or a sports-tech company with an idea for an app or system, we’d like to hear it.",
  ctaPrimary: "Talk to us",
  ctaSecondary: { href: spinEn.path, label: "See Spin Coach" },
  facts: [
    { k: "Own product", v: "Spin Coach (旋轉教練), a prototype in testing" },
    { k: "Client work", v: "Badminton court booking system, live" },
    { k: "On the phone", v: "1080p at 240 fps, measured on the device" },
    { k: "Contact", v: EMAIL },
  ],
  workTitle: "Sports tech we’ve built",
  work: ["spin-coach", "court-booking"],
  workNote: "The Spin Coach screen is redrawn from the real app; the court booking screen is the real interface with sample data.",
  band: {
    title: spinEn.proofTitle,
    intro: spinEn.proofIntro,
    items: spinEn.proof,
    note: spinEn.proofNote,
    link: { href: spinEn.path, label: "Read the Spin Coach story" },
  },
  offerTitle: "What we can |build with you",
  offerIntro: "What we’ve built and learned in table tennis and badminton.",
  offers: [
    {
      name: "Measuring with a phone camera",
      body: "Slow-motion capture that tracks a small ball in flight and measures it on the phone itself. Spin Coach records 1080p at 240 frames a second on a Pixel 8.",
      link: { href: spinEn.path, label: "Spin Coach" },
    },
    {
      name: "Feedback between balls",
      body: "The result is spoken, in English for now, before the next ball, so players never walk to the screen. When a serve has little spin, Spin Coach says why.",
    },
    {
      name: "Apps for players and coaches",
      body: "An app that shows players what they can’t see for themselves. A coach view that follows each student’s serves over time is planned for Spin Coach.",
    },
    {
      name: "Venue booking and operations",
      body: "Players check free courts on the web or in LINE with no sign-up, and the operator confirms with one tap. Seasonal plans renew themselves; changes and cancellations need no phone call.",
      link: { href: "/en/work/court-booking/", label: "Court booking" },
    },
    {
      name: "Gear designed with the software",
      body: "When the software needs something physical, we design that too. Spin Coach’s ball-marking tools are designed for 3D printing (not printed yet).",
    },
    {
      name: "From feasibility to the court",
      body: "First prove the phone can do it, then close in on something players can use. Spin Coach went from 9 to 16 seconds a serve in version 0.1 to a 1.1 s median in 0.13.",
    },
  ],
  stepsTitle: "Ways to work together",
  steps: [
    { title: "We build it for you", body: "You have a sports product in mind, or a service that needs an app or system. We design, build and launch it, and keep shipping after launch." },
    { title: "Build and test it together", body: "You bring the sport: the know-how, the venue, the players. We bring the engineering. Together we turn the idea into a prototype and test it on a real court." },
    { title: "Test Spin Coach with us", body: "Venues, coaches and table-tennis brands: Spin Coach needs more halls, real tables and more kinds of light. If you’d like to try it, write to us." },
  ],
  faqTitle: "Questions about sports tech",
  faq: [
    {
      q: "What sports tech has QI SI built?",
      a: "Two products. Spin Coach (旋轉教練), our own app, measures the spin of table-tennis serves with a phone; it is a version 0.13 prototype in testing on Android (Pixel 8). And a booking system for an indoor badminton venue in New Taipei, live, with a public website, a LINE Official Account and LIFF pages, and a back office for the operator.",
    },
    {
      q: "What is Spin Coach, and can I download it?",
      a: "A phone on a stand beside the table films every serve in 240 fps slow motion, measures the spin rate, splits it into backspin, sidespin and gyro, and says the result out loud in about a second. It is still a prototype in testing and not available to download yet.",
    },
    {
      q: "Can a single phone measure spin accurately?",
      a: "In early testing, the spin rate came within 5% of a frame-by-frame count on 4 real serves, and the median time from serve to answer was 1.1 s (14 clear serves). These were measured in November 2026 on one Pixel 8, at home, serving against a wall; it still needs testing in more halls, at real tables and under more kinds of light.",
    },
    {
      q: "We’re a venue, coach or sports brand. How can we work with you?",
      a: `Email ${EMAIL} with your sport, the problem you want to solve, who will use it (players, coaches, venue staff or casual players), and the venue, gear or data you already have. You can hire us to build it, or we can build a prototype together and test it on a real court.`,
    },
    {
      q: "Do you work on sports other than table tennis and badminton?",
      a: "Let’s talk. We’re not tied to one sport or one technology: we work out the problem and the people who will use the product first, then decide how to build it.",
    },
    {
      q: "Do you also take on general app and website projects?",
      a: "Yes. We design and build mobile apps, websites, SaaS products and internal systems for clients, from the first sketch to the live release.",
      link: { href: "/en/services/", label: "Services" },
    },
  ],
};

const sportsZh: Landing = {
  slug: "sports-tech",
  path: "/sports-tech/",
  meta: {
    title: "運動科技合作・運動 App 開發｜奇斯科技 QI SI",
    description:
      "奇斯科技在台北打造運動科技產品：自有產品「旋轉教練」用手機 240 fps 慢動作量測桌球發球的旋轉，大約一秒說出結果；也為羽球場打造 LINE 預約系統。想合作運動科技，歡迎來聊。",
  },
  crumb: "運動科技",
  chapter: "運動科技",
  title: "一起把運動科技，|做成上場|就能用的產品。",
  lede:
    "旋轉教練是我們自己開發中的產品：手機架在球桌旁，大約一秒就說出這顆發球的旋轉。我們也為一間羽球場打造預約系統，已經正式上線使用。如果你是運動品牌、球館、教練團隊，或正在做運動科技的公司，手上有想做成 App 或系統的點子，我們很想聽聽。",
  ctaPrimary: "聊聊合作",
  ctaSecondary: { href: spinZh.path, label: "看旋轉教練" },
  facts: [
    { k: "自有產品", v: "旋轉教練，開發中原型" },
    { k: "客戶案例", v: "羽球場預約系統，已上線" },
    { k: "規格", v: "1080p、每秒 240 格，量測在手機上完成" },
    { k: "聯絡", v: EMAIL },
  ],
  workTitle: "我們做過的運動科技",
  work: ["spin-coach", "court-booking"],
  workNote: "旋轉教練畫面依 App 實際介面重新繪製；羽球場畫面為實際介面，姓名為示意資料。",
  band: {
    title: spinZh.proofTitle,
    intro: spinZh.proofIntro,
    items: spinZh.proof,
    note: spinZh.proofNote,
    link: { href: spinZh.path, label: "看旋轉教練的完整故事" },
  },
  offerTitle: "我們能|一起做的事",
  offerIntro: "以下是我們在桌球與羽球上做過、學到的事。",
  offers: [
    {
      name: "用手機相機量測",
      body: "用慢動作錄影追蹤飛行中的小球，直接在手機上算出結果。旋轉教練在 Pixel 8 上，用 1080p、每秒 240 格錄影。",
      link: { href: spinZh.path, label: "旋轉教練" },
    },
    {
      name: "即時語音回饋",
      body: "下一顆球之前，就用語音說出結果（目前是英文語音），球員不用走到手機前看；旋轉不夠時，還會說出原因。",
    },
    {
      name: "給球員和教練的 App",
      body: "讓球員看見自己看不到的表現。旋轉教練接下來規劃的教練模式，會記錄每位學員長期的發球變化。",
    },
    {
      name: "球館預約與營運",
      body: "球友不用註冊，在網站或 LINE 就能查空場、送出預約，業主在 LINE 按一下就能確認；季租自動續約，改期、取消也不用再打電話。",
      link: { href: "/work/court-booking/", label: "羽球場預約系統" },
    },
    {
      name: "搭配軟體的器材",
      body: "軟體需要搭配實體工具時，我們連工具一起設計。旋轉教練的球標記工具，就是為 3D 列印設計的（設計完成，尚未實際列印）。",
    },
    {
      name: "從可行性到上場",
      body: "先證明手機做得到，再一版一版逼近球員真的能用的樣子。旋轉教練從 0.1 版一顆發球要算 9 到 16 秒，到 0.13 版中位數約 1.1 秒。",
    },
  ],
  stepsTitle: "合作方式",
  steps: [
    { title: "委託我們開發", body: "你有運動產品的構想，或現有的服務需要 App、系統。我們負責設計、開發到上線，上線之後持續更新。" },
    { title: "一起做、一起驗證", body: "你熟悉這項運動、有場地和球員；技術和開發交給我們。一起把點子做成原型，在真實的場地上測試。" },
    { title: "一起測試旋轉教練", body: "球館、教練與桌球品牌：旋轉教練需要更多球館、真正的球桌和各種光線來測試。想試試看，歡迎來信。" },
  ],
  faqTitle: "運動科技常見問題",
  faq: [
    {
      q: "奇斯科技做過哪些運動科技產品？",
      a: "兩個。自有產品「旋轉教練」用手機量測桌球發球的旋轉，目前是 0.13 版原型，在 Android（Pixel 8）上測試中；另一個是為新北一間室內羽球場打造的預約系統，包含公開查詢網站、LINE 官方帳號與 LIFF 頁面，以及給業主用的管理後台，已經上線。",
    },
    {
      q: "旋轉教練是什麼？可以下載嗎？",
      a: "手機架在球桌旁，用每秒 240 格的慢動作拍下每一顆發球，量出轉速，並把旋轉拆成下旋、側旋和陀螺旋，大約一秒後用語音說出結果。目前還是開發中的原型，尚未開放下載。",
    },
    {
      q: "只用一支手機，量得準嗎？",
      a: "初期測試中，轉速與逐格人工計數相差不到 5%（4 顆真實發球），從發球到說出結果的中位數約 1.1 秒（14 顆讀得清楚的發球）。這些數字是 2026 年 11 月用一支 Pixel 8 在家中對牆發球測得的，還要在更多球館、真正的球桌和不同光線下測試。",
    },
    {
      q: "我們是球館、教練或運動品牌，可以怎麼合作？",
      a: `寄信到 ${EMAIL}，告訴我們你的運動項目、想解決的問題、誰會用它（球員、教練、球館人員或一般球友），以及手上已經有的場地、器材或資料。可以委託我們開發，也可以一起做原型、在真實場地驗證。`,
    },
    {
      q: "桌球、羽球以外的運動也能做嗎？",
      a: "可以聊聊。我們不綁定運動項目或技術：先弄懂問題、弄懂要用它的人，再決定怎麼做。",
    },
    {
      q: "一般的 App、網站開發也可以委託嗎？",
      a: "可以。我們為客戶設計、開發行動 App、網站、SaaS 和內部系統，從第一張草圖一路負責到正式上線。",
      link: { href: "/services/", label: "服務" },
    },
  ],
};

export const landings: Record<LandingSlug, Record<Lang, Landing>> = {
  services: { en: servicesEn, zh: servicesZh },
  "sports-tech": { en: sportsEn, zh: sportsZh },
};
