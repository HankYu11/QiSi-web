// PaddleBro 拍檔 privacy policy, both languages, same shape.
// It describes the app with accounts (backend: HankYu11/paddlebro-backend, docs/model.md, 29 Dec 2026): Apple or
// Google sign-in, players (seats) with a name and birth date, each serve's reading stored on Supabase (Tokyo), coach
// groups joined by invite code with the player's consent, the free plan keeping records 30 days, purchases through
// the App Store and Google Play. Video stays on the phone that recorded it. Change this page when any of that changes.
// `*word*` renders as emphasis (md.ts).

import type { Lang } from "./copy";

export interface PrivacyCopy {
  path: string;
  meta: { title: string; description: string };
  eyebrow: string;
  title: string;
  updated: string;
  intro: string;
  sections: { h: string; p?: string[]; li?: string[] }[];
}

const zh: PrivacyCopy = {
  path: "/work/paddlebro/privacy/",
  meta: {
    title: "拍檔 PaddleBro 隱私權政策｜奇斯科技 QI SI",
    description: "拍檔 PaddleBro 收集哪些資料、怎麼使用、存在哪裡，以及你可以怎麼查詢、修改或刪除。",
  },
  eyebrow: "拍檔 PaddleBro",
  title: "隱私權政策",
  updated: "最後更新：2026 年 12 月 29 日",
  intro:
    "拍檔 PaddleBro（以下稱「拍檔」）是奇斯科技有限公司（QI SI TECHNOLOGY LIMITED，以下稱「我們」）開發的桌球發球教練 app。這份政策說明拍檔會收集哪些資料、為什麼收集、存在哪裡、會給誰看，以及你可以怎麼查詢、修改或刪除。",
  sections: [
    {
      h: "我們收集的資料",
      li: [
        "*帳號*：你用 Apple 或 Google 登入時，我們會收到該服務提供的帳號識別碼和 email；如果你同意提供，也會收到名字。我們不會收到你的密碼。",
        "*球員資料*：你為自己或孩子建立的球員名字和生日。",
        "*練習紀錄*：每一球的分析結果，例如旋轉種類、轉速、落點、擊球時的拍面角度和講評，以及錄製的時間和由哪個帳號錄製。",
        "*教練群組*：你的球員加入了哪位教練的群組、加入的時間。",
        "*訂閱狀態*：你買了幾個位置、有效到什麼時候。付款由 App Store 或 Google Play 處理，我們不會收到你的信用卡或付款資料。",
      ],
    },
    {
      h: "相機和影片",
      p: [
        "拍檔用手機相機拍下發球，並在手機上直接分析。影片只存在錄影的那支手機上，不會上傳到我們的伺服器。上傳的只有分析結果，也就是上面的「練習紀錄」。",
        "教練用自己的手機替學生錄影時，影片存在教練的手機上，學生的帳號只會收到分析結果。",
      ],
    },
    {
      h: "我們怎麼使用這些資料",
      li: [
        "提供發球分析，保存你的紀錄並顯示進步。",
        "讓你加入的教練看到你的紀錄，並替你錄製練習。",
        "產生你選擇分享的練習報告圖片。",
        "管理你的訂閱和免費額度。",
        "維護服務的安全，以及處理你的詢問。",
      ],
      p: ["我們不賣你的資料，不拿你的資料做廣告，也不用第三方廣告追蹤工具。"],
    },
    {
      h: "誰看得到你的資料",
      li: [
        "*你自己*：帳號持有人看得到自己帳號下所有球員的資料和紀錄。",
        "*你加入的教練*：球員加入教練的群組時，必須由帳號持有人在 app 裡按同意。加入之後，這位教練看得到這位球員的所有練習紀錄，包括球員自己練習的紀錄。退出群組之後，教練就看不到了，紀錄仍然留在你的帳號。",
        "*替我們提供服務的公司*：資料存放在 Supabase 的伺服器上，位於日本東京。登入由 Apple 和 Google 處理，付款由 App Store 和 Google Play 處理。這些公司只能為了提供服務而處理資料。",
        "*法律要求*：法律規定或司法機關依法要求時，我們才會提供資料。",
      ],
    },
    {
      h: "孩子的資料",
      p: [
        "孩子的球員資料由家長或監護人用自己的帳號建立和管理，孩子不需要自己的帳號。家長可以隨時刪除孩子的資料（名字和生日一年可以修改一次），也決定孩子要不要加入教練群組。如果你是未成年人，請在家長或監護人同意後再使用拍檔。",
      ],
    },
    {
      h: "資料保存多久",
      li: [
        "免費方案的練習紀錄保存 30 天。",
        "付費方案的練習紀錄在帳號存在期間一直保存。",
        "你刪除帳號後，帳號、球員資料和練習紀錄會立即刪除，並在 30 天內從備份中移除。",
      ],
    },
    {
      h: "你的權利",
      p: [
        "依照個人資料保護法，你可以查詢、閱覽、要求複本、補充或更正你的資料，也可以要求我們停止使用或刪除。練習紀錄、球員和帳號都可以直接在 app 裡刪除。其他要求請來信 support@handyla.co，我們會在 30 天內回覆。",
      ],
    },
    {
      h: "資料安全",
      p: [
        "資料在傳輸時加密。資料庫的存取規則確保每個帳號只看得到自己的資料，以及自己同意分享的資料。",
      ],
    },
    {
      h: "政策更新",
      p: ["這份政策更新時，我們會修改本頁的更新日期；如果有重大變更，也會在 app 裡通知你。"],
    },
    {
      h: "聯絡我們",
      p: ["奇斯科技有限公司 QI SI TECHNOLOGY LIMITED", "台北市萬華區開封街 2 段 39 號 1 樓", "support@handyla.co"],
    },
  ],
};

const en: PrivacyCopy = {
  path: "/en/work/paddlebro/privacy/",
  meta: {
    title: "PaddleBro privacy policy | QI SI TECHNOLOGY",
    description: "What PaddleBro collects, how it is used, where it is stored, and how you can see, change or delete it.",
  },
  eyebrow: "PaddleBro 拍檔",
  title: "Privacy policy",
  updated: "Last updated: 29 December 2026",
  intro:
    "PaddleBro 拍檔 (“PaddleBro”) is a table tennis serve coaching app made by QI SI TECHNOLOGY LIMITED (“we”). This policy explains what PaddleBro collects, why, where it is stored, who can see it, and how you can see, change or delete it.",
  sections: [
    {
      h: "What we collect",
      li: [
        "*Account*: when you sign in with Apple or Google, we receive the account identifier and email address that service provides, and your name if you choose to share it. We never receive your password.",
        "*Players*: the name and birth date of each player you set up, for yourself or your children.",
        "*Practice records*: the reading of each serve, such as the kind of spin, its speed, where it landed, the paddle’s angle at contact and the coaching note, with when it was recorded and by which account.",
        "*Coach groups*: which coach’s group a player has joined, and when.",
        "*Subscription*: how many seats you have bought and until when. Payment is handled by the App Store or Google Play; we never receive your card or payment details.",
      ],
    },
    {
      h: "The camera and video",
      p: [
        "PaddleBro films your serve with the phone’s camera and reads it on the phone. The video stays on the phone that recorded it and is never uploaded to our servers. Only the reading is uploaded: the practice records above.",
        "When a coach records a student on the coach’s own phone, the video stays on the coach’s phone; the student’s account receives the reading only.",
      ],
    },
    {
      h: "How we use it",
      li: [
        "To read your serves, keep your records and show your progress.",
        "To let a coach whose group you joined see your records and record practice for you.",
        "To make the practice report images you choose to share.",
        "To manage your subscription and free allowance.",
        "To keep the service secure and to answer your questions.",
      ],
      p: ["We do not sell your data, use it for advertising, or use third-party advertising trackers."],
    },
    {
      h: "Who can see your data",
      li: [
        "*You*: the account holder sees every player and record in their account.",
        "*Coaches you join*: a player joins a coach’s group only when the account holder agrees in the app. While in the group, that coach sees all of the player’s practice records, including practice done on their own. After leaving the group, the coach no longer sees them; the records stay in your account.",
        "*Companies that run the service for us*: data is stored on Supabase servers in Tokyo, Japan. Sign-in is handled by Apple and Google, payment by the App Store and Google Play. They may process data only to provide their service.",
        "*When the law requires it*: we disclose data only when required by law or a lawful order.",
      ],
    },
    {
      h: "Children",
      p: [
        "A child’s player profile is created and managed by a parent or guardian from their own account; the child does not need an account. The parent can delete the child’s data at any time (the name and birth date can be changed once a year) and decides whether the child joins a coach’s group. If you are a minor, please use PaddleBro only with your parent’s or guardian’s consent.",
      ],
    },
    {
      h: "How long we keep it",
      li: [
        "On the free plan, practice records are kept for 30 days.",
        "On a paid plan, practice records are kept for as long as the account exists.",
        "When you delete your account, the account, its players and their records are deleted at once and removed from backups within 30 days.",
      ],
    },
    {
      h: "Your rights",
      p: [
        "Under Taiwan’s Personal Data Protection Act you may ask to see, get a copy of, add to or correct your data, and ask us to stop using or delete it. Records, players and the account itself can be deleted in the app. For anything else, write to support@handyla.co; we reply within 30 days.",
      ],
    },
    {
      h: "Security",
      p: [
        "Data is encrypted in transit. The database’s access rules let each account see only its own data and the data shared with it by consent.",
      ],
    },
    {
      h: "Changes",
      p: ["When this policy changes we update the date on this page, and tell you in the app if the change is significant."],
    },
    {
      h: "Contact",
      p: ["QI SI TECHNOLOGY LIMITED", "1F, No. 39, Sec. 2, Kaifeng St., Wanhua Dist., Taipei 108, Taiwan", "support@handyla.co"],
    },
  ],
};

export const privacy: Record<Lang, PrivacyCopy> = { zh, en };
