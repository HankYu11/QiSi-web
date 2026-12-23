// Copy for the case studies that share the CaseStudy template (WAWA HOUSE, court booking, scrap cars, laundry counter).
// The pages follow imdong.dev, the projects' own portfolio (court/, scrapcar/, wawahouse/, wash/, read December 2026):
// headline, summary, before / now, the screens and their captions, “what you get” (here, “what we built”) and the
// after-launch numbers are its wording, in our voice (“we”, not “I”). Its screenshots and demo videos are used as they are.
// The `card` copy (home page, work index, cross-links) follows imdong.dev's home-page cards: its tag is the kind, and its
// headline and points, joined into sentences, are the lede; the monthly price on the tag is left out.
// Not from imdong.dev: the release dates (checked against each repository's first production deploy) and the “shaped by
// the people using it” examples (from the repositories' history; laundry from cleaning_order_system docs/MVP_PLAN.md §11
// and PROGRESS.md).
// The laundry counter is still in development: the work index lists it under In the lab (workList.ts), and its page
// shows the court system's numbers, as imdong.dev does, because it has no store live yet.
// WAWA HOUSE is named with the client's agreement; the other clients stay anonymous.

import type { Lang } from "./copy";

export type CaseSlug = "wawa-house" | "court-booking" | "scrap-cars" | "laundry-counter";

type Pair = { k: string; v: string };
export interface Case {
  slug: CaseSlug;
  path: string;
  meta: { title: string; description: string };
  /** the live product, when the client is named */
  site?: { label: string; href: string };
  card: { kind: string; lede: string };
  chapter: string;
  name: string;
  nameAlt: string;
  tagline: string;
  status: string;
  summary: string;
  facts: Pair[];
  stageCaption: string;
  /** the demo video at the top of “how it works”: a label with its length, a heading, an optional note under it, and the player’s accessible name */
  demo: { kicker: string; title: string; caption?: string; label: string };
  beforeTitle: string;
  beforeLabel: string;
  afterLabel: string;
  before: { was: string; now: string }[];
  featuresTitle: string;
  /** one screen each; `id` picks its screenshot in CaseStudy.astro, `alt` describes it */
  features: { id: string; title: string; body: string; alt: string }[];
  /** under every screenshot: where it was taken and whether the data is real */
  shotNote: string;
  listenTitle: string;
  listenIntro: string;
  heardLabel: string;
  changedLabel: string;
  listen: { heard: string; changed: string }[];
  surfacesTitle: string;
  /** `tag` says who uses it */
  surfaces: { tag: string; name: string; body: string }[];
  proofTitle: string;
  proofIntro: string;
  /** `n` may end in “+”; `sub` is a second, quieter line under the label */
  proof: { n: string; label: string; sub?: string }[];
  note: string;
}

// ---------------------------------------------------------------- court booking

const courtEn: Case = {
  slug: "court-booking",
  path: "/en/work/court-booking/",
  meta: {
    title: "Badminton court booking case study — QI SI",
    description:
      "How QI SI built a booking system for an indoor badminton court at a primary school: a public booking site, a LINE Official Account and an admin. Players check free courts and book on their own.",
  },
  card: {
    kind: "Sports venues",
    lede: "A front desk that never clocks off. Players book on the web or in LINE without waiting for a reply, even at midnight, and the owner confirms bookings and handles refunds in LINE. An indoor badminton court at a primary school uses it every day.",
  },
  chapter: "Case study",
  name: "Court booking",
  nameAlt: "羽球場預約系統",
  tagline: "A front desk that |never clocks off",
  status: "Live since August 2026",
  summary:
    "Players check free courts online and book on their own, without waiting for you to reply. They can book on the web or in LINE, and an indoor badminton court at a primary school uses it every day. Nothing to build from scratch: set it up and go live.",
  facts: [
    { k: "We built", v: "Public booking site, LINE Official Account, admin" },
    { k: "Used by", v: "Players, and the venue’s owner and front-desk staff" },
    { k: "Release", v: "Live since August 2026, still shipping" },
    { k: "Venue", v: "An indoor badminton court at a primary school" },
  ],
  stageCaption: "Screens from the demo site (Chinese UI): the court grid on the public site, and a player’s LINE. Sample data.",
  demo: {
    kicker: "40 seconds",
    title: "How players book, and how the owner confirms",
    caption: "An animated walkthrough (Chinese UI). Names and bookings are sample data.",
    label: "Court booking system demo video",
  },
  beforeTitle: "What changed |once it was in use",
  beforeLabel: "Before",
  afterLabel: "Now",
  before: [
    {
      was: "“Is court B free on Saturday night?” Phone calls and LINE messages, all day.",
      now: "Players check for themselves and book when a court is free.",
    },
    {
      was: "Every booking was copied into a notebook or Excel.",
      now: "What players fill in becomes the record. Check the transfer and tap confirm.",
    },
    {
      was: "A request that came in while you were out had to wait until you got home to a computer.",
      now: "Tap the LINE menu to sign in automatically, and confirm on your phone.",
    },
    {
      was: "Long-term rentals running out had to be remembered, then each player asked whether they’d renew.",
      now: "Before a rental ends, LINE asks the player automatically.",
    },
    {
      was: "Changing or cancelling meant a phone call, and refunds were worked out by hand.",
      now: "Players reschedule or cancel themselves, and refunds follow the rules automatically.",
    },
    {
      was: "Knowing this month’s takings meant adding up every booking by hand.",
      now: "Reports add themselves up, and on the 1st of each month LINE sends last month’s summary.",
    },
  ],
  featuresTitle: "How it |works",
  features: [
    {
      id: "web",
      title: "Public site",
      body: "Court status, whole-venue bookings and prices on one page. Book without signing in.",
      alt: "Public site: the court status grid with a whole-venue column, and the selected slots, opening hours and prices on the right.",
    },
    {
      id: "admin",
      title: "Venue admin",
      body: "What needs doing and today’s courts, right when you open it.",
      alt: "Venue admin home: pending requests, today’s courts, and a lookup by the last five digits of a transfer.",
    },
    {
      id: "player",
      title: "A player’s LINE",
      body: "A notification the moment a request is sent.",
      alt: "A player’s LINE: a request-sent notification and the six-button rich menu.",
    },
    {
      id: "staff",
      title: "Venue staff’s LINE",
      body: "Check the transfer, then confirm right in LINE.",
      alt: "Venue staff’s LINE: a new booking request card and the four-button admin menu.",
    },
  ],
  shotNote: "From the demo site. Sample data.",
  listenTitle: "Shaped by the people |using it",
  listenIntro: "After launch we kept shipping in small steps. Almost every change started with something the operator or a player ran into.",
  heardLabel: "What came up",
  changedLabel: "What we changed",
  listen: [
    {
      heard: "Players typed their phone number into the chat to link their LINE, and many got it wrong.",
      changed: "Linking moved to a short form inside LINE, with separate menus for linked and unlinked players.",
    },
    {
      heard: "“My bookings” asked people to log in every single time.",
      changed: "Rebuilt as a page inside LINE that already knows who you are. No login button.",
    },
    {
      heard: "Regulars’ slots were taken while the operator waited to hear whether they’d renew.",
      changed: "The next season is now held for them automatically.",
    },
    {
      heard: "Players weren’t sure their request had gone through.",
      changed: "Every kind of request now sends a “request received” message in LINE.",
    },
  ],
  surfacesTitle: "What we |built",
  surfaces: [
    { tag: "For players", name: "Public booking site", body: "Check free courts without signing up. Pick several slots, or the whole venue, at once." },
    { tag: "For players", name: "LINE Official Account", body: "Check courts and bookings from the rich menu, with automatic updates on every request." },
    { tag: "For the venue", name: "Admin", body: "To-dos, courts, long-term rentals and customers, all looked after in one admin." },
    { tag: "For the venue", name: "Run it as a team", body: "Separate permissions for the owner and front desk, and a record of who did what." },
    { tag: "For the venue", name: "Payments and reports", body: "Every transfer and refund on record, and monthly revenue at a glance." },
    { tag: "Adjustable", name: "Set up for your venue", body: "Courts, time slots, prices and brand colours, all changed in the admin." },
  ],
  proofTitle: "Launch isn’t |the end",
  proofIntro: "Many needs only show up once a system is in use. We stay with the venue and keep adjusting until it fits.",
  proof: [
    { n: "1,100+", label: "updates", sub: "shaped by the venue’s feedback" },
    { n: "60+", label: "updates a week on average", sub: "and still going since launch" },
    { n: "1,200+", label: "automated tests", sub: "so changes don’t break what works" },
  ],
  note: "Laravel, Vue and LINE were the right tools for a venue whose players already live in LINE. The next product gets its own answer.",
};

const courtZh: Case = {
  slug: "court-booking",
  path: "/work/court-booking/",
  meta: {
    title: "羽球場預約系統案例｜奇斯科技 QI SI",
    description: "奇斯科技為國小室內羽球場打造的預約系統：公開預約網站、LINE 官方帳號與管理後台。球友上網查空場、自己預約，不用等場館回訊息。",
  },
  card: {
    kind: "運動場館",
    lede: "多一個不下班的櫃台：球友上網、在 LINE 都能自己預約，不用等你回訊息，半夜也接得到單；老闆在 LINE 上就能確認、處理退款。國小室內羽球場天天在用。",
  },
  chapter: "案例",
  name: "羽球場預約系統",
  nameAlt: "Court booking",
  tagline: "多一個|不下班的櫃台",
  status: "2026 年 8 月上線",
  summary: "球友上網查空場、自己預約，不用等你回訊息。網站和 LINE 都能預約，國小室內羽球場天天在用；不用從頭開發，設定好就上線。",
  facts: [
    { k: "我們打造", v: "公開預約網站、LINE\u00a0官方帳號、管理後台" },
    { k: "使用者", v: "球友，以及場館的業主與櫃台人員" },
    { k: "版本", v: "2026 年 8 月上線，持續更新中" },
    { k: "場館", v: "國小室內羽球場" },
  ],
  stageCaption: "畫面截自示範站：客人網站的場地狀況表，以及客人的 LINE。資料為示意。",
  demo: {
    kicker: "40 秒看懂",
    title: "客人怎麼預約，老闆怎麼確認",
    caption: "操作示意動畫，姓名與預約為示意資料。",
    label: "球場預約系統操作示範影片",
  },
  beforeTitle: "用了之後|差在哪",
  beforeLabel: "以前",
  afterLabel: "現在",
  before: [
    { was: "「週六晚上 B 場有空嗎？」電話、LINE 一直問。", now: "球友自己查，有空直接預約。" },
    { was: "每筆預約都要抄進本子或 Excel。", now: "客人填的資料直接變紀錄，核對匯款按確認就好。" },
    { was: "人在外面收到申請，要回家開電腦才能處理。", now: "點 LINE 選單自動登入，手機直接確認。" },
    { was: "長租快到期要自己記，再一個一個問要不要續。", now: "到期前自動用 LINE 問客人。" },
    { was: "改期、取消只能打電話喬，退多少錢還要自己算。", now: "客人自己改期、取消，退款照規則自動算好。" },
    { was: "這個月賺多少，要自己一筆一筆加。", now: "報表直接算好，每月 1 號 LINE 傳上月摘要。" },
  ],
  featuresTitle: "系統怎麼|運作",
  features: [
    {
      id: "web",
      title: "客人網站",
      body: "場地狀況、包場、收費一頁看完，免登入直接預約。",
      alt: "客人網站：場地狀況表含包場欄，右側已選時段與開放時間收費。",
    },
    {
      id: "admin",
      title: "場館後台",
      body: "待處理和今天的場地，一進來就看到。",
      alt: "場館後台首頁：待處理清單、今天的場地、匯款末五碼查詢。",
    },
    {
      id: "player",
      title: "客人的 LINE",
      body: "送出就收到通知。",
      alt: "客人的 LINE：已送出申請通知與六格圖文選單。",
    },
    {
      id: "staff",
      title: "場館人員的 LINE",
      body: "核對匯款後，在 LINE 上直接確認。",
      alt: "場館人員的 LINE：新場地申請卡片與四格管理選單。",
    },
  ],
  shotNote: "截自示範站，資料為示意。",
  listenTitle: "跟著使用的人，|一起長出來",
  listenIntro: "上線之後，我們一小步一小步地持續更新。幾乎每一次修改，都來自業主或球友實際遇到的狀況。",
  heardLabel: "遇到的狀況",
  changedLabel: "我們的調整",
  listen: [
    {
      heard: "球友要在聊天室輸入手機號碼來綁定 LINE，很多人打錯。",
      changed: "改成 LINE 裡的簡短表單，已綁定、未綁定的人看到不同的選單。",
    },
    {
      heard: "「我的預約」每次打開都要重新登入。",
      changed: "改成 LINE 裡的頁面，直接認得你是誰，不再有登入按鈕。",
    },
    {
      heard: "業主還在等熟客回覆要不要續租，時段就被別人訂走了。",
      changed: "下一季的時段，現在會自動先幫熟客保留。",
    },
    {
      heard: "球友不確定申請到底有沒有送出。",
      changed: "每一種申請送出後，都會在 LINE 收到「已收到申請」的訊息。",
    },
  ],
  surfacesTitle: "我們|打造的部分",
  surfaces: [
    { tag: "客人用", name: "公開預約網站", body: "免註冊查空場，多個時段、包場一次選。" },
    { tag: "客人用", name: "LINE 官方帳號", body: "圖文選單查空場、看預約，申請進度自動通知。" },
    { tag: "場館用", name: "管理後台", body: "待辦、場地、長租、客戶，一個後台全部顧好。" },
    { tag: "場館用", name: "多人一起管", body: "業主、櫃台分開權限，誰按了什麼都查得到。" },
    { tag: "場館用", name: "收款與報表", body: "匯款、退款都有紀錄，每月營收直接看。" },
    { tag: "都能改", name: "照你的場館設定", body: "球場、時段、價格、品牌色，後台自己改。" },
  ],
  proofTitle: "上線|不是結案",
  proofIntro: "很多需求是用了才知道，我們會陪著場館一起把系統改到順手。",
  proof: [
    { n: "1,100+", label: "次更新", sub: "跟著場館回饋一路改" },
    { n: "60+", label: "平均每週更新次數", sub: "上線後一直沒停" },
    { n: "1,200+", label: "項自動化測試", sub: "改得再多也不怕弄壞" },
  ],
  note: "對一間球友都在用 LINE 的場館來說，Laravel、Vue 加上 LINE 是最適合的組合。下一個產品，會有屬於它的答案。",
};

// ---------------------------------------------------------------- scrap cars

const scrapEn: Case = {
  slug: "scrap-cars",
  path: "/en/work/scrap-cars/",
  meta: {
    title: "Scrap-car operations case study — QI SI",
    description:
      "How QI SI built the purchase and towing system for a scrap-car business in Taipei: towing, registry paperwork and accounts that no longer live in the owner’s head.",
  },
  card: {
    kind: "Custom back office",
    lede: "Built for a scrap-car recycler in northern Taiwan: live scheduling and paperwork tracking, with the owner, the office and partner salespeople splitting the work in LINE.",
  },
  chapter: "Case study",
  name: "Scrap-car operations",
  nameAlt: "報廢車收購管理系統",
  tagline: "Towing, paperwork, accounts: |no longer kept in the owner’s head",
  status: "In production since July 2026",
  summary:
    "The owner, who also drives the tow truck, and the office staff, who handle the vehicle registry, ran a process held together by memory and LINE chats. Now it lives in one system. Same-day jobs and bookings share one schedule, and a last-minute job can be dragged into place. From pickup to tax refund and the recycling bonus, five stages sync in the cloud so nothing slips. Vehicle age and ownership are checked automatically, so subsidy eligibility is known the moment a car is collected.",
  facts: [
    { k: "We built", v: "LINE Official Account, owner’s back office, online quote site, backend" },
    { k: "Used by", v: "The owner (who also drives), the office, drivers and partner salespeople" },
    { k: "Release", v: "In production since July 2026, still shipping" },
    { k: "Area", v: "Taipei and New Taipei" },
  ],
  stageCaption:
    "Screens from the live system (Chinese UI): paperwork tracking in the owner’s back office, and a tow card in the driver’s LINE. Names, phone numbers and addresses are sample data or hidden.",
  demo: {
    kicker: "29 seconds",
    title: "Four rules the system now runs by itself",
    caption: "An animated explainer (Chinese UI). Cars and partners are sample data.",
    label: "Scrap-car purchase and towing system explainer video",
  },
  beforeTitle: "What changed |once it was in use",
  beforeLabel: "Before",
  afterLabel: "Now",
  before: [
    {
      was: "When the office found a missing document, or a salesperson needed an old file, both had to ask the owner first, while the owner was busy driving the tow truck.",
      now: "The office ticks what’s missing and the system tells the salesperson. Salespeople find their own cars and download ID and transfer documents themselves.",
    },
    {
      was: "Same-day jobs and bookings two months out were all held together by the owner’s memory and LINE chats.",
      now: "Same-day jobs and bookings share one schedule. A reminder goes out before a booking is due, and a last-minute job can be dragged into place.",
    },
    {
      was: "Follow-up documents, tax refunds and bonus progress were scattered across the owner’s memory, LINE chats and the office’s paper files.",
      now: "From registering a car to applying for the recycling bonus, five stages sync in the cloud, and you can see where each car is stuck.",
    },
    {
      was: "Unpaid fines and taxes usually surfaced only when the office was at the registry, and sorting them out took days.",
      now: "Subsidy eligibility (car at least 10 years old, owned for at least a year) is worked out the moment the car is registered.",
    },
    {
      was: "Cash deals, monthly accounts and swinging export prices were all recorded together, and month-end reconciliation relied on memory.",
      now: "Cash and monthly accounts are kept apart, and every export sale price is kept, so profit is clear.",
    },
  ],
  featuresTitle: "How it |works",
  features: [
    {
      id: "progress",
      title: "Owner’s back office · paperwork tracking",
      body: "From registering a car to applying for the recycling bonus, all five stages in one view.",
      alt: "Owner’s back office: paperwork tracking, listing each car’s filing status grouped by date.",
    },
    {
      id: "inquiry",
      title: "Online quote site",
      body: "A public front door launched in late 2026: leave the car’s details and photos, and someone replies with a quote.",
      alt: "Online quote site: leave the car’s details and get a quote.",
    },
    {
      id: "tow",
      title: "The driver’s LINE",
      body: "A tow card with the address and documents to collect, all in one place.",
      alt: "The driver’s LINE: a tow card with the contact, address and documents to collect.",
    },
    {
      id: "history",
      title: "A salesperson’s LINE",
      body: "Salespeople at partner garages check how far their cars have got, without calling.",
      alt: "A salesperson’s LINE: the cars they sent in, with tax refund and recycling bonus progress.",
    },
  ],
  shotNote: "From the live system. Names, phone numbers and addresses are sample data or hidden.",
  listenTitle: "Built with the owner, |one change at a time",
  listenIntro: "We shipped in small slices, and the owner tried each one on their own phone. What they said decided what came next.",
  heardLabel: "What the owner said",
  changedLabel: "What we changed",
  listen: [
    {
      heard: "“Why type in the manufacture date at all? You can tell at a glance.”",
      changed: "Both date fields became optional, and subsidy eligibility gained a “not yet known” state.",
    },
    {
      heard: "Booking a tow and then entering the car again was two jobs for one car.",
      changed: "The booking form became the place where cars are created.",
    },
    {
      heard: "T000001 was too long to read in a LINE message.",
      changed: "Tracking numbers became four digits: T0001.",
    },
    {
      heard: "A full accounting module wasn’t what the business needed.",
      changed: "Finance was cut down to a clear profit formula for each car.",
    },
  ],
  surfacesTitle: "What we |built",
  surfaces: [
    { tag: "For the owner", name: "Same-day and booked jobs, one schedule", body: "Drag a last-minute job into place. Bookings far ahead get a reminder before they’re due." },
    { tag: "For the owner-driver", name: "Tow cards in LINE", body: "Address, contact and documents to collect in one card, which also reports towed and delivered." },
    { tag: "For the office", name: "Paperwork tracking", body: "From registering a car to the recycling bonus: see which of the five stages each car is stuck at." },
    { tag: "For the owner and office", name: "Automatic subsidy check", body: "At least 10 years old and owned for a year: worked out when the car is registered, not after the work is wasted." },
    { tag: "For the owner", name: "Cash and monthly accounts", body: "Every export sale price is recorded, so month-end reconciliation no longer relies on memory." },
    { tag: "For partner salespeople", name: "Check your cars in LINE", body: "Partner garages and dealership contacts see how far their cars have got, without calling." },
  ],
  proofTitle: "Launch isn’t |the end",
  proofIntro: "Many needs only show up once a system is in use. We stay with the owner and keep adjusting until it fits.",
  proof: [
    { n: "1,108+", label: "updates", sub: "shaped by the owner’s feedback" },
    { n: "58+", label: "updates a week on average", sub: "and still going since launch" },
    { n: "1,017+", label: "automated tests", sub: "so changes don’t break what works" },
  ],
  note: "Laravel and LINE were the right tools for a team that already ran its day in LINE. The next product gets its own answer.",
};

const scrapZh: Case = {
  slug: "scrap-cars",
  path: "/work/scrap-cars/",
  meta: {
    title: "報廢車收購管理系統案例｜奇斯科技 QI SI",
    description: "奇斯科技為雙北一家報廢車業者打造的收購與拖吊管理系統：拖吊、監理、帳務不用再靠業主腦袋記，業主、行政、司機和合作業務都在同一套系統裡。",
  },
  card: {
    kind: "客製化後台",
    lede: "為北台灣報廢車回收業者打造：動態排程、行政進度追蹤，業主、行政、合作業務用 LINE 分工。",
  },
  chapter: "案例",
  name: "報廢車收購管理系統",
  nameAlt: "Scrap-car operations",
  tagline: "拖吊、監理、帳務，|不用再靠業主|腦袋記",
  status: "2026 年 7 月正式上線",
  summary:
    "業主（老闆兼司機）、行政（監理站窗口），原本全靠腦袋和 LINE 對話撐住的流程，現在都在同一套系統裡。動態、預約雙軌排程同畫面，臨時插單直接拖曳換單；收車到退稅、環保獎勵金，五個階段雲端同步不漏追；車齡、持有時間自動判定，補助資格收車當下就知道。",
  facts: [
    { k: "我們打造", v: "LINE\u00a0官方帳號、業主後台、線上詢價網站、後端" },
    { k: "使用者", v: "業主（老闆兼司機）、行政（監理站窗口）、司機、合作業務" },
    { k: "版本", v: "2026 年 7 月上線，持續更新中" },
    { k: "服務區域", v: "雙北" },
  ],
  stageCaption: "畫面截自實際系統：業主後台的行政進度追蹤，以及司機的 LINE 拖吊通知。畫面中的人名、電話、地址均為示意或遮蔽處理。",
  demo: {
    kicker: "29 秒看懂",
    title: "四個核心機制，系統自己怎麼跑",
    caption: "機制示意動畫，車輛與廠商為示意資料。",
    label: "報廢車收購與拖吊管理系統機制動畫說明",
  },
  beforeTitle: "用了之後|差在哪",
  beforeLabel: "以前",
  afterLabel: "現在",
  before: [
    {
      was: "行政發現缺件、業務要調舊資料，兩邊都得先問業主，業主還要忙著開車拖吊。",
      now: "行政勾選缺件，系統自動通知業務；業務自己上系統找自己的車，證件、異動書文件自己下載。",
    },
    {
      was: "當天臨時插單、兩個月後的預約，全部只能靠業主腦袋和 LINE 記憶撐著。",
      now: "動態、預約雙軌排程同畫面，預約到期前自動提醒，插單直接拖曳換單。",
    },
    {
      was: "收車後的補件、退稅、獎勵金進度，分別卡在業主腦袋、LINE 對話、行政手上的紙本。",
      now: "收車登錄到環保獎勵金申辦，五個階段雲端同步，卡在哪一步都看得到。",
    },
    {
      was: "車主欠繳罰單、稅金，通常是行政到監理站現場才發現，一來一回要數天。",
      now: "車齡滿 10 年、持有滿 1 年的補助資格，收車登錄當下就自動判定。",
    },
    {
      was: "現結、月結、外銷浮動價差，全部混在一起記，月底對帳只能憑印象兜數字。",
      now: "現結、月結分流記帳，外銷每一筆成交價都留存，利潤清楚可查。",
    },
  ],
  featuresTitle: "系統怎麼|運作",
  features: [
    {
      id: "progress",
      title: "業主後台．行政進度追蹤",
      body: "收車登錄到環保獎勵金申辦，五個階段一次看完。",
      alt: "業主後台：行政進度追蹤，按日期分組列出每台車的送件狀態。",
    },
    {
      id: "inquiry",
      title: "線上詢價網站",
      body: "2026 年底新上線的對外窗口，留資料、傳照片，專人回覆估價。",
      alt: "線上詢價網站：留下車輛資料，專人回覆估價。",
    },
    {
      id: "tow",
      title: "司機的 LINE",
      body: "拖吊通知卡片，地址、資料一次看完。",
      alt: "司機的 LINE 畫面：收到拖吊通知卡片，含聯絡人、地址、需收資料。",
    },
    {
      id: "history",
      title: "業務的 LINE",
      body: "配合的修車廠業務，自己查送來的車辦到哪，不用再打電話問。",
      alt: "業務的 LINE 畫面：查詢自己送來的歷史車輛，顯示退稅與獎勵金辦理進度。",
    },
  ],
  shotNote: "截自實際系統，人名、電話、地址均為示意或遮蔽處理。",
  listenTitle: "跟業主一起，|一次改一點",
  listenIntro: "我們一小段一小段地交付，業主用自己的手機實際試過每一版，業主的回饋決定下一步做什麼。",
  heardLabel: "業主說",
  changedLabel: "我們的調整",
  listen: [
    {
      heard: "「填出廠日期做什麼？行政瞄一眼就判斷得出來了。」",
      changed: "兩個日期欄位改成選填，補助資格多了「尚未判定」的狀態。",
    },
    {
      heard: "預約完拖吊，還要到車輛管理再填一次，同一台車做兩次工。",
      changed: "預約表單直接成為建立車輛的入口。",
    },
    {
      heard: "T000001 在 LINE 訊息裡太長、不好讀。",
      changed: "追蹤編號縮短成四碼：T0001。",
    },
    {
      heard: "完整的財務記帳模組，並不是業主要的。",
      changed: "財務改成每台車一條清楚的利潤公式。",
    },
  ],
  surfacesTitle: "我們|打造的部分",
  surfaces: [
    { tag: "業主用", name: "動態／預約雙軌排程", body: "臨時插單直接拖曳換單，遠期預約到期前自動提醒。" },
    { tag: "業主兼司機用", name: "LINE 拖吊通知卡", body: "地址、聯絡人、需收資料一次看完，已拖未交車、已交車都在同一張卡回報。" },
    { tag: "行政用", name: "行政進度追蹤", body: "收車登錄到環保獎勵金申辦，五個階段卡在哪一步都看得到。" },
    { tag: "業主、行政用", name: "補助資格自動判定", body: "車齡滿 10 年、持有滿 1 年，收車登錄當下就算好，不用事後才發現白忙。" },
    { tag: "業主用", name: "現結／月結財務記帳", body: "外銷浮動價差逐筆留存，月底對帳不用再憑印象兜數字。" },
    { tag: "合作業務用", name: "LINE 查自己送來的車", body: "配合的修車廠、營業所窗口，自己查辦到哪，不用再打電話問。" },
  ],
  proofTitle: "上線|不是結案",
  proofIntro: "很多需求是用了才知道，我們會陪著業主一起把系統改到順手。",
  proof: [
    { n: "1,108+", label: "次更新", sub: "跟著業主回饋一路改" },
    { n: "58+", label: "平均每週更新次數", sub: "上線後一直沒停" },
    { n: "1,017+", label: "項自動化測試", sub: "改得再多也不怕弄壞" },
  ],
  note: "對一個每天都在 LINE 上跑業務的團隊來說，Laravel 加上 LINE 是最適合的組合。下一個產品，會有屬於它的答案。",
};

// ---------------------------------------------------------------- WAWA HOUSE

const shopEn: Case = {
  slug: "wawa-house",
  path: "/en/work/wawa-house/",
  site: { label: "Visit wawahouse1688.com", href: "https://wawahouse1688.com/" },
  meta: {
    title: "WAWA HOUSE site and shop case study — QI SI",
    description:
      "How QI SI built WAWA HOUSE’s brand website, admin and LINE membership: a fragrance and beauty shop that sold on Shopee for ten years now has a website of its own.",
  },
  card: {
    kind: "Brand website + admin",
    lede: "A fragrance and beauty brand after ten years on Shopee: its own website, LINE membership and points on every purchase, with AI helping write product copy in the admin.",
  },
  chapter: "Case study",
  name: "WAWA HOUSE",
  nameAlt: "泰香旺旺屋",
  tagline: "Ten years on Shopee. |Now a website of its own.",
  status: "Live since October 2026",
  summary:
    "WAWA HOUSE is a fragrance and beauty shop that has sold on Shopee for years. This time we built its brand website, admin and LINE membership system. A website of its own means it isn’t only seen through Shopee and ETMall. Customers order, check progress and get updates straight from the LINE Official Account. Staff list products in the admin, where AI also helps write the product copy.",
  facts: [
    { k: "We built", v: "Brand website, admin, LINE membership system" },
    { k: "Used by", v: "Shoppers, the owner and staff" },
    { k: "Release", v: "Live since October 2026, still shipping" },
    { k: "Sells", v: "Fragrance and beauty" },
  ],
  stageCaption: "Screen from the live system (Chinese UI): the brand website’s home page. Real customer details are hidden.",
  demo: {
    kicker: "30 seconds",
    title: "How the admin helps write copy, and works out shipping",
    caption: "An animated walkthrough (Chinese UI). Products and prices are sample data.",
    label: "WAWA HOUSE website and admin demo video",
  },
  beforeTitle: "What changed |once it was in use",
  beforeLabel: "Before",
  afterLabel: "Now",
  before: [
    {
      was: "Customers only met the brand through Shopee and ETMall, so it never built an audience of its own.",
      now: "A website of its own that Google finds, and a LINE Official Account for its own regulars.",
    },
    {
      was: "Product descriptions were typed one by one, and staff got stuck not knowing what to write.",
      now: "In the admin, “Write with AI” drafts the copy first. Staff type feedback to tweak it, and apply it only when happy.",
    },
    {
      was: "Questions about delivery and shipping costs were answered one by one by hand.",
      now: "Common questions are listed on the product page. Anyone who still wants to ask can, and LINE tells the shop to reply.",
    },
    {
      was: "Shopee and ETMall set the rules, which made reaching new customers hard.",
      now: "A website of its own lets the shop try new services that suit its customers. Same-day delivery is one: the fee is worked out from the distance automatically.",
    },
    {
      was: "Customers bought once and were never heard from again, with no reason to come back or tell a friend.",
      now: "Purchases earn points, and referrals earn points for both sides. Building regulars no longer depends on a platform.",
    },
  ],
  featuresTitle: "How it |works",
  features: [
    {
      id: "web",
      title: "Brand website home page",
      body: "The brand story and the LINE Official Account QR code, right on the first screen.",
      alt: "WAWA HOUSE’s brand website home page, with the LINE Official Account QR code.",
    },
    {
      id: "products",
      title: "Product list and filters",
      body: "Filter by brand, scent family, size, who it’s for and price, so products stay easy to find as the range grows.",
      alt: "Product list: filters for brand, category, size, who it’s for and price.",
    },
    {
      id: "detail",
      title: "Product page",
      body: "Choose a variant and buy straight away, with a welcome offer the first time you sign in with LINE.",
      alt: "Product page: variant choice, add-to-cart and buy-now buttons, and a welcome offer for LINE sign-in.",
    },
    {
      id: "inquiry",
      title: "FAQ and product questions",
      body: "Common questions come first; only a real question notifies the shop in LINE, so no one has to watch every message.",
      alt: "The product page’s FAQ and question form; questions notify the shop in LINE.",
    },
    {
      id: "ai",
      title: "Admin · Write with AI",
      body: "Drafts in the brand’s style first; staff type feedback and go back and forth.",
      alt: "The admin’s “Write with AI” dialog: given a product name, AI drafts copy and flags what it isn’t sure of.",
    },
    {
      id: "shipping",
      title: "Admin · same-day delivery fees",
      body: "Base fee, distance covered and the charge beyond it are all adjustable, and the system works out the fee for the customer.",
      alt: "Shop settings in the admin: same-day delivery base fee, distance covered, and the charge per extra kilometre.",
    },
    {
      id: "points",
      title: "Admin · points and referrals",
      body: "Set how much spending earns a point and the redemption cap, and see business figures like points liability.",
      alt: "Points settings in the admin: earning rules, points liability, points issued this month, and referrals.",
    },
  ],
  shotNote: "From the live system. Real customer details are hidden.",
  listenTitle: "Shaped by the people |using it",
  listenIntro: "The owner and staff used each release for real, and what they ran into decided what we changed next.",
  heardLabel: "What came up",
  changedLabel: "What we changed",
  listen: [
    {
      heard: "Signing in meant visiting the member area first, which the owner found backwards.",
      changed: "“Sign in with LINE” moved onto the checkout page, and the first address typed goes into an address book.",
    },
    {
      heard: "Every round of edits rewrote the whole text, and the AI copy grew longer and drifted.",
      changed: "Edits now touch only what staff mention, copy has a length limit, and AI asks instead of guessing perfume notes.",
    },
    {
      heard: "Eight items in the admin menu felt cluttered.",
      changed: "Related pages became tabs, and everything that comes in from LINE got a section of its own.",
    },
    {
      heard: "Staff lost their edits when they left a product form before saving.",
      changed: "Every admin form now warns before you leave with unsaved changes.",
    },
  ],
  surfacesTitle: "What we |built",
  surfaces: [
    { tag: "For shoppers", name: "Brand website with filters", body: "Filter by scent family, who it’s for and price range. SEO done, so Google finds it." },
    { tag: "For shoppers", name: "LINE member centre", body: "Order progress, points, coupons and product questions, all handled in LINE." },
    { tag: "For the owner and staff", name: "AI-written product copy", body: "Drafts in the brand’s copy style first, revised back and forth in conversation, applied only when happy." },
    { tag: "For the owner and staff", name: "Same-day delivery fees", body: "Distance, base fee and the charge per extra kilometre, set in the admin, so no one has to quote on the spot." },
    { tag: "For the owner and staff", name: "Points and referrals", body: "Set the points rules and redemption rate yourself, and see business figures like points liability." },
    { tag: "For the owner and staff", name: "Orders and payments", body: "Bank transfers and 7-Eleven cash on pickup, with refunds and e-invoices handled in one place." },
  ],
  proofTitle: "Launch isn’t |the end",
  proofIntro: "Many needs only show up once a system is in use. We stay with the owner and keep adjusting until it fits.",
  proof: [
    { n: "950+", label: "updates", sub: "shaped by the owner’s feedback" },
    { n: "100+", label: "updates a week on average", sub: "and still going since launch" },
    { n: "930+", label: "automated tests", sub: "so changes don’t break what works" },
  ],
  note: "Laravel, Vue and LINE fit a shop whose customers already talk to it in LINE. The next product gets its own answer.",
};

const shopZh: Case = {
  slug: "wawa-house",
  path: "/work/wawa-house/",
  site: { label: "前往 wawahouse1688.com", href: "https://wawahouse1688.com/" },
  meta: {
    title: "泰香旺旺屋 WAWA HOUSE 官網與購物系統案例｜奇斯科技 QI SI",
    description: "奇斯科技為泰香旺旺屋打造的品牌官網＋後台＋LINE 會員系統：經營蝦皮多年的香氛美妝店，這次換自己的官網上場。",
  },
  card: {
    kind: "品牌官網＋後台",
    lede: "經營蝦皮十年的香氛美妝品牌：品牌官網、LINE 會員、消費點數，後台 AI 幫忙寫商品文案。",
  },
  chapter: "案例",
  name: "泰香旺旺屋",
  nameAlt: "WAWA HOUSE",
  tagline: "蝦皮賣了十年，|這次換自己的官網|上場",
  status: "2026 年 10 月上線",
  summary:
    "泰香旺旺屋，經營蝦皮多年的香氛美妝店，這次做的是品牌官網＋後台＋LINE 會員系統。自己的官網，不是只能靠蝦皮、東森被看到；LINE 官方帳號直接下單、查進度、收通知；後台自己上架，AI 還能幫忙寫商品文案。",
  facts: [
    { k: "我們打造", v: "品牌官網、管理後台、LINE\u00a0會員系統" },
    { k: "使用者", v: "消費者、業主與員工" },
    { k: "版本", v: "2026 年 10 月上線，持續更新中" },
    { k: "品類", v: "香氛美妝" },
  ],
  stageCaption: "畫面截自正式上線的系統：品牌官網首頁。畫面中的真實客戶資料均已遮蔽處理。",
  demo: {
    kicker: "30 秒看懂",
    title: "後台怎麼幫忙寫文案，怎麼自動試算運費",
    caption: "操作示意動畫，商品與金額為示意。",
    label: "泰香旺旺屋品牌官網與後台操作示範影片",
  },
  beforeTitle: "用了之後|差在哪",
  beforeLabel: "以前",
  afterLabel: "現在",
  before: [
    {
      was: "客人只能透過蝦皮、東森認識品牌，品牌自己的客群一直養不起來。",
      now: "自己的官網，Google 搜得到；LINE 官方帳號直接養自己的熟客。",
    },
    {
      was: "商品介紹一款一款手打，文案卡很久，員工不知道怎麼下筆。",
      now: "後台「AI 幫我寫」先出草稿，員工打字回饋微調，滿意才套用。",
    },
    {
      was: "客人問到貨、問運費，要一一人工回覆。",
      now: "常見問題先列在商品頁，真的要問，LINE 直接通知店家回覆。",
    },
    {
      was: "蝦皮、東森規則都訂好了，想拓展新客群也很難。",
      now: "客製化官網，照客群能接受的範圍開發新業務；網站中的當天配送就是其中一個例子：依距離、里程自動算運費。",
    },
    {
      was: "客人買完就沒下文，沒有回購、介紹朋友的誘因。",
      now: "消費轉點數、推薦好友雙方拿點數，養自己的熟客不用再靠平台。",
    },
  ],
  featuresTitle: "系統怎麼|運作",
  features: [
    {
      id: "web",
      title: "品牌官網首頁",
      body: "品牌故事、LINE 官方帳號 QR code 都在第一個畫面。",
      alt: "泰香旺旺屋品牌官網首頁，含 LINE 官方帳號 QR code。",
    },
    {
      id: "products",
      title: "商品列表與篩選",
      body: "依品牌、香調、規格、適用對象、價格都能篩，商品一多也找得到。",
      alt: "商品列表頁：依品牌、品項、規格、適用對象、價格多重篩選。",
    },
    {
      id: "detail",
      title: "商品詳情頁",
      body: "多款式選擇、直接購買，首次用 LINE 登入還有新朋友優惠。",
      alt: "商品詳情頁：多款式選擇、加入購物車與直接購買按鈕、新朋友 LINE 登入優惠。",
    },
    {
      id: "inquiry",
      title: "常見問題與商品詢問",
      body: "先列常見問題，真的要問才用 LINE 通知店家，不用全部人工盯著回。",
      alt: "商品頁常見問題與商品詢問區塊，詢問會用 LINE 通知店家。",
    },
    {
      id: "ai",
      title: "後台．AI 幫我寫",
      body: "照品牌風格先出草稿，員工打字回饋就能來回修改。",
      alt: "後台「AI 幫我寫」對話框：輸入商品名稱，AI 產出文案草稿並誠實標註不確定的資訊。",
    },
    {
      id: "shipping",
      title: "後台．當天配送運費試算",
      body: "基本費、涵蓋里程、超出里程加價都能自己調，系統自動算給客人看。",
      alt: "後台購物設定：當天配送基本費、涵蓋里程、超出里程加價規則。",
    },
    {
      id: "points",
      title: "後台．點數與推薦好友",
      body: "消費多少轉幾點、折抵上限自己訂，還看得到「點數負債」這種經營數字。",
      alt: "後台點數設定：消費轉點數規則、點數負債、本月發放、推薦好友。",
    },
  ],
  shotNote: "截自正式上線的系統，真實客戶資料均已遮蔽處理。",
  listenTitle: "跟著使用的人，|一起長出來",
  listenIntro: "業主和員工每一版都實際拿來用，他們遇到的狀況，決定了下一步要改什麼。",
  heardLabel: "遇到的狀況",
  changedLabel: "我們的調整",
  listen: [
    {
      heard: "要先進會員中心才能登入，業主覺得不直覺。",
      changed: "「用 LINE 登入」直接放在結帳頁，第一次填的地址存進收件地址簿。",
    },
    {
      heard: "AI 每次修改都整篇重寫，越改越長、越寫越歪。",
      changed: "改成只修改員工提到的地方、文案有字數上限，查不到香調就先問員工。",
    },
    {
      heard: "後台選單有 8 個項目，太雜。",
      changed: "有從屬關係的功能併成頁內分頁籤，LINE 送來的東西獨立成一區。",
    },
    {
      heard: "員工編輯商品到一半離開頁面，改好的內容就不見了。",
      changed: "後台所有表單都加上「離開前未存檔」提醒。",
    },
  ],
  surfacesTitle: "我們|打造的部分",
  surfaces: [
    { tag: "客人用", name: "品牌官網＋商品篩選", body: "香調、適用對象、價格區間都能篩，SEO 做好，Google 搜得到。" },
    { tag: "客人用", name: "LINE 會員中心", body: "訂單進度、點數、優惠票券、商品詢問，都在 LINE 裡一次搞定。" },
    { tag: "業主、員工用", name: "AI 幫我寫商品文案", body: "照品牌文案風格先出草稿，對話來回修改，滿意才套用。" },
    { tag: "業主、員工用", name: "當天配送運費試算", body: "距離、基本費、超出里程加價，後台設定好，不用現場喊價。" },
    { tag: "業主、員工用", name: "消費點數與推薦好友", body: "點數規則、兌換比例自己調，還看得到「點數負債」這種經營數字。" },
    { tag: "業主、員工用", name: "訂單與金流管理", body: "銀行轉帳、7-11 取貨付款，退款、電子發票一次處理。" },
  ],
  proofTitle: "上線|不是結案",
  proofIntro: "很多需求是用了才知道，我們會陪著業主一起把系統改到順手。",
  proof: [
    { n: "950+", label: "次更新", sub: "跟著業主回饋一路改" },
    { n: "100+", label: "平均每週更新次數", sub: "上線後一直沒停" },
    { n: "930+", label: "項自動化測試", sub: "改得再多也不怕弄壞" },
  ],
  note: "對一家客人本來就用 LINE 聯絡的店來說，Laravel、Vue 加上 LINE 是最適合的組合。下一個產品，會有屬於它的答案。",
};

// ---------------------------------------------------------------- laundry and shoe-care counter

const laundryEn: Case = {
  slug: "laundry-counter",
  path: "/en/work/laundry-counter/",
  meta: {
    title: "Laundry and shoe-care counter case study — QI SI",
    description:
      "How QI SI built an online counter for laundries and shoe-care shops: the shop’s website, online booking, order progress and LINE updates in one system. Tap once when an order is done, and the customer hears in LINE.",
  },
  card: {
    kind: "Laundries, shoe and bag care",
    lede: "No more “is it ready yet?” Tap once when an order is done and the customer hears in LINE. Type a phone number to bring up a regular and open an order in a minute; confirm transfers as they arrive, and the reports add themselves up. Website, price list and online booking included.",
  },
  chapter: "In the lab",
  name: "Laundry & shoe care counter",
  nameAlt: "洗衣洗鞋線上櫃台",
  tagline: "No more “is it |ready yet?”",
  status: "In development, demo site live",
  summary:
    "Tap once when an order is ready, and the customer hears in LINE straight away. It works for laundries and shoe and bag care shops alike, with the website, booking and order progress all in one. Nothing to build from scratch: set it up and go live.",
  facts: [
    { k: "We built", v: "Shop website, LINE Official Account, order entry and board, admin" },
    { k: "Used by", v: "Customers, and the shop’s owner and staff" },
    { k: "Release", v: "Demo live since December 2026, still shipping" },
    { k: "For", v: "Laundries, and shoe and bag care shops" },
  ],
  stageCaption: "Screens from the demo site (Chinese UI): the shop’s website and a customer’s LINE. The shop and its data are sample data.",
  demo: {
    kicker: "40 seconds",
    title: "How customers hear it’s done, and how orders and payments work",
    caption: "An animated walkthrough (Chinese UI). Customers and orders are sample data.",
    label: "Laundry and shoe-care counter demo video",
  },
  beforeTitle: "What changes |once it’s in use",
  beforeLabel: "Before",
  afterLabel: "Now",
  before: [
    {
      was: "“Are my shoes ready?” Phone calls and LINE messages, all day.",
      now: "Tap once when it’s done, and the customer hears in LINE automatically.",
    },
    {
      was: "Handwritten tickets, and ages spent hunting for one.",
      now: "Type a phone number to bring up a returning customer. Items and add-ons are priced automatically.",
    },
    {
      was: "Bank transfers checked one by one, and no clear record of who had paid.",
      now: "Confirm a payment as soon as it shows up, and every order’s payment status is clear.",
    },
    {
      was: "Finding which orders were done but not collected meant searching the racks item by item.",
      now: "A three-column board (to receive, in progress, ready) shows where every order is at a glance.",
    },
    {
      was: "A website and price list meant finding someone else to make them.",
      now: "The website, price list and online booking all live in the same system.",
    },
    {
      was: "Knowing this month’s takings meant adding everything up by hand.",
      now: "Daily takings and monthly revenue, worked out in the reports.",
    },
  ],
  featuresTitle: "How it |works",
  features: [
    {
      id: "web",
      title: "Shop website",
      body: "Services, price list and shop details. Customers look and book for themselves.",
      alt: "The shop website’s home page: services and a button to book a pickup or drop-off.",
    },
    {
      id: "board",
      title: "Order board",
      body: "See where every order is at a glance, and tap to move it to the next step.",
      alt: "The order board in the shop’s admin: three columns, to receive, in progress and ready.",
    },
    {
      id: "customer",
      title: "A customer’s LINE",
      body: "An automatic message when it’s ready.",
      alt: "A customer’s LINE: a ready-for-pickup message and the rich menu.",
    },
    {
      id: "store",
      title: "The shop’s LINE",
      body: "Know the moment a booking comes in, and confirm payments right in LINE.",
      alt: "The shop’s LINE: a new online booking and the admin menu.",
    },
    {
      id: "reports",
      title: "Reports",
      body: "Revenue, money still owed and returning customers, all worked out.",
      alt: "Reports: takings this month, money still owed, and order and customer figures.",
    },
  ],
  shotNote: "From the demo site. Sample data.",
  listenTitle: "Shaped by |the trials",
  listenIntro: "Around the demo site’s launch the system went through four rounds of trial feedback, and each round fixed what tripped people up.",
  heardLabel: "What came up",
  changedLabel: "What we changed",
  listen: [
    {
      heard: "New customers who added the shop on LINE couldn’t link until they had an order, so they missed the welcome coupon.",
      changed: "“Join as a member” needs only a phone number and a name. If the number is already in use, staff confirm it with a code in the shop.",
    },
    {
      heard: "Coupons only worked once an order had been opened, so customers booking online never saw them.",
      changed: "Staff pick a coupon as soon as they choose the customer, and LINE members can pick one on the booking page.",
    },
    {
      heard: "Received and in progress were two separate steps, so every order needed an extra tap.",
      changed: "Orders go straight to in progress once received, and the board has three columns: to receive, in progress, ready.",
    },
    {
      heard: "A mistaken “ready” tap had already sent the customer a message.",
      changed: "Mistakes can be undone within 7 days, and the customer automatically gets a correction.",
    },
  ],
  surfacesTitle: "What we |built",
  surfaces: [
    { tag: "For customers", name: "Shop website", body: "Services, price list and shop details, with online booking." },
    { tag: "For customers", name: "LINE Official Account", body: "Book and check progress from the rich menu, with an automatic update whenever the status changes." },
    { tag: "For the shop", name: "Order entry and board", body: "To receive, in progress, ready: update it with a tap on your phone." },
    { tag: "For the shop", name: "Run it as a team", body: "Separate permissions for the owner and staff, and a record of who did what." },
    { tag: "For the shop", name: "Payments and reports", body: "Deposits, balances and refunds on record, with daily takings and monthly revenue at a glance." },
    { tag: "Adjustable", name: "Set up for your shop", body: "Laundry, shoe and bag care, or both. Items, prices and time slots are changed in the admin." },
  ],
  proofTitle: "Launch isn’t |the end",
  proofIntro:
    "Many needs only show up once a system is in use. We stay with the shop and keep adjusting until it fits. This is how our court booking system has been refined since it went live at a primary school’s indoor badminton court:",
  proof: [
    { n: "1,100+", label: "updates", sub: "shaped by the venue’s feedback" },
    { n: "60+", label: "updates a week on average", sub: "and still going since launch" },
    { n: "1,200+", label: "automated tests", sub: "so changes don’t break what works" },
  ],
  note: "Laravel, Vue and LINE fit laundries and shoe-care shops whose customers already talk to them in LINE. The next product gets its own answer.",
};

const laundryZh: Case = {
  slug: "laundry-counter",
  path: "/work/laundry-counter/",
  meta: {
    title: "洗衣洗鞋線上櫃台案例｜奇斯科技 QI SI",
    description: "奇斯科技打造的洗衣洗鞋線上櫃台：店家官網、線上預約、訂單進度與 LINE 通知一次到位。洗好了按一下，客人 LINE 馬上收到通知。",
  },
  card: {
    kind: "洗衣店、鞋包洗護店",
    lede: "客人不用再問「好了沒？」洗好按一下，客人 LINE 自動收到通知；輸入電話帶出舊客人，一分鐘開好單；查到匯款隨手確認，報表直接算好。官網、價目表、線上預約都包含。",
  },
  chapter: "研發中",
  name: "洗衣洗鞋線上櫃台",
  nameAlt: "Laundry & shoe care counter",
  tagline: "客人不用再問|「好了沒？」",
  status: "開發中，示範站已上線",
  summary: "洗好了按一下，客人 LINE 馬上收到通知。洗衣店、鞋包洗護店都能用，官網、預約、訂單進度一次到位；不用從頭開發，設定好就上線。",
  facts: [
    { k: "我們打造", v: "店家官網、LINE\u00a0官方帳號、開單與訂單看板、管理後台" },
    { k: "使用者", v: "客人，以及店家的業主與店員" },
    { k: "版本", v: "示範站已上線，持續更新中" },
    { k: "適用", v: "洗衣店、鞋包洗護店" },
  ],
  stageCaption: "畫面截自示範站：店家官網，以及客人的 LINE。店家與資料為示意。",
  demo: {
    kicker: "40 秒看懂",
    title: "洗好怎麼通知客人，開單、收款怎麼做",
    caption: "操作示意動畫，客人與訂單為示意資料。",
    label: "洗衣洗鞋線上櫃台操作示範影片",
  },
  beforeTitle: "用了之後|差在哪",
  beforeLabel: "以前",
  afterLabel: "現在",
  before: [
    { was: "「我的鞋洗好了嗎？」電話、LINE 一直問。", now: "洗好按一下，客人 LINE 自動收到通知。" },
    { was: "手寫單據，找一張單要翻半天。", now: "輸入電話就帶出舊客人，品項、加購自動算錢。" },
    { was: "轉帳要一筆一筆對，誰付了誰沒付記不清。", now: "查到入帳隨手確認，付款狀態清清楚楚。" },
    { was: "哪些單洗好了還沒拿，要到架上一件一件找。", now: "看板分成待收件、處理中、洗好了，每張單在哪一眼看到。" },
    { was: "官網、價目表要另外找人做。", now: "官網、價目表、線上預約，都在同一套系統裡。" },
    { was: "這個月賺多少，要自己一筆一筆加。", now: "每日收款、每月營收，報表直接算好。" },
  ],
  featuresTitle: "系統怎麼|運作",
  features: [
    {
      id: "web",
      title: "店家官網",
      body: "服務項目、價目表、門市資訊，客人自己看、自己約。",
      alt: "店家官網首頁：服務介紹與預約送洗按鈕。",
    },
    {
      id: "board",
      title: "訂單看板",
      body: "每張單走到哪一眼看到，按一下就換下一步。",
      alt: "店家後台訂單看板：待收件、處理中、洗好了三欄。",
    },
    {
      id: "customer",
      title: "客人的 LINE",
      body: "洗好了自動通知。",
      alt: "客人的 LINE：洗好了可以來取件通知與圖文選單。",
    },
    {
      id: "store",
      title: "店家的 LINE",
      body: "有新預約馬上知道，在 LINE 上就能確認收款。",
      alt: "店家的 LINE：新的線上預約通知與管理選單。",
    },
    {
      id: "reports",
      title: "報表",
      body: "營收、應收未收、回頭客，直接算好。",
      alt: "報表：本月實收、應收未收、訂單與客人統計。",
    },
  ],
  shotNote: "截自示範站，資料為示意。",
  listenTitle: "跟著試用的回饋，|一次改一點",
  listenIntro: "示範站上線前後，已經做了四輪試用回饋，每一輪都照試用時卡住的地方調整。",
  heardLabel: "遇到的狀況",
  changedLabel: "我們的調整",
  listen: [
    {
      heard: "新客人加了 LINE，卻要先有訂單才能綁定，拿不到新人票券。",
      changed: "改成「加入會員」只填電話和稱呼；電話已經有人用時，到店由店員輸入確認碼。",
    },
    {
      heard: "票券只能在開單之後使用，客人在官網預約時看不到。",
      changed: "櫃台開單選好客人就能直接選票券，LINE 會員在預約頁也能選。",
    },
    {
      heard: "「已收件」和「處理中」分成兩步，每張單都要多按一次。",
      changed: "收件後直接進入處理中，看板改成待收件、處理中、洗好了三欄。",
    },
    {
      heard: "不小心按了「洗好了」，客人已經收到通知。",
      changed: "7 天內可以復原，系統會自動發更正通知給客人。",
    },
  ],
  surfacesTitle: "我們|打造的部分",
  surfaces: [
    { tag: "客人用", name: "店家官網", body: "服務項目、價目表、門市資訊，線上預約送洗。" },
    { tag: "客人用", name: "LINE 官方帳號", body: "圖文選單預約、查進度，狀態一變自動通知。" },
    { tag: "店家用", name: "開單與訂單看板", body: "收件、處理、可取件，手機點一下就更新。" },
    { tag: "店家用", name: "多人一起管", body: "業主、店員分開權限，誰按了什麼都查得到。" },
    { tag: "店家用", name: "收款與報表", body: "訂金、尾款、退款都有紀錄，每日收款、每月營收直接看。" },
    { tag: "都能改", name: "照你的店設定", body: "洗衣、鞋包或兩種都做，品項、價格、時段後台自己改。" },
  ],
  proofTitle: "上線|不是結案",
  proofIntro: "很多需求是用了才知道，我們會陪著店家一起把系統改到順手。我們做的球場預約系統，在國小室內羽球場上線後，是這樣一路改過來的：",
  proof: [
    { n: "1,100+", label: "次更新", sub: "跟著場館回饋一路改" },
    { n: "60+", label: "平均每週更新次數", sub: "上線後一直沒停" },
    { n: "1,200+", label: "項自動化測試", sub: "改得再多也不怕弄壞" },
  ],
  note: "對客人本來就用 LINE 聯絡的洗衣店、洗鞋店來說，Laravel、Vue 加上 LINE 是最適合的組合。下一個產品，會有屬於它的答案。",
};

// The work index lists them in this order, after FreshToGo; the home page shows the first two.
export const cases: Record<CaseSlug, Record<Lang, Case>> = {
  "wawa-house": { en: shopEn, zh: shopZh },
  "court-booking": { en: courtEn, zh: courtZh },
  "scrap-cars": { en: scrapEn, zh: scrapZh },
  "laundry-counter": { en: laundryEn, zh: laundryZh },
};
export const caseSlugs = Object.keys(cases) as CaseSlug[];

// Cross-links between case studies (home page and the end of each case page).
export const moreWork = {
  en: { title: "More work", homeTitle: "More from the studio", cta: "Read the case study", ftgKind: "Consumer app · iOS, Android, web" },
  zh: { title: "更多案例", homeTitle: "更多我們做的產品", cta: "看完整案例", ftgKind: "消費者 App・iOS、Android、網站" },
};
