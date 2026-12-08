// Copy for PaddleBro 拍檔 (until December 2026: 旋轉教練 / Spin Coach), QI SI's own product, still a prototype in testing.
// Facts trace to the project repository (experiments/04-live-coach: README up to 0.19.25, research/, ios/docs/STATUS.md;
// experiments/05-ball-marker), read 8 Dec 2026:
// - answers in about 1.1 s (median of 14 clear serves), spin within about 5% of a frame-by-frame count on 4 serves,
//   18 of 18 real serves recorded and no real serve among the skipped clips (15 Nov 2026 sessions at home, serving
//   against a wall; research/missed-serves-2026-11-15.md), 14 of them read clearly. 0.1 took 9–16 s a serve.
// - the contact: 105 of 109 club serves (30 Nov, 1 Dec) shown within 3 frames of the contact marked frame by frame,
//   64 by the rules alone (README 0.19.25: the app's own Kotlin run on the desktop with the phone's flights). The judge
//   is six 3x3 convolutions, 53 k weights, 106 KB, trained on 152 marked serves, on by default (0.19.9).
// - the paddle: a flat blade 150 mm across fitted on the contact frame, its tilt from flat by the phone's gravity, its
//   distance from the ball's real size (toss and body pose) (0.15.5, 0.18.7, 0.18.8). About 10° off the angle the blade
//   marked by eye implies, on the 18 serves of 26 Nov with a blade in view (0.18.8); it reads the tilt, not open or
//   closed (0.15.5), and, a separate limit, one picture can't tell either sign of the face's depth, toward the camera or
//   away (research/contact-and-blade). The 22° in the replay
//   illustration is an example (it is the app's own screenshot tests' value), and the caption says so.
// - WATCH (0.19.6), frames 4 ms apart; players and progress (0.17.0, 0.19.0–0.19.2); ten kinds of serve and the ball drawn
//   turning slowed 55 times (0.19.5); the voice and screens in 中文 (0.19.4, 0.19.7); no cloud AI calls (0.15.1; the
//   developer's tools can still share test clips, so the page says neither "no cloud service" nor "offline", only that
//   measuring needs no frame to leave the phone and that no cloud AI is called); the engine in
//   Kotlin, identical answers to engine.js on 126 test captures, real and simulated, shared with iOS (0.18.0); the
//   iPhone app built and launched at 0.19.8, nothing past launch checked (ios/docs/STATUS.md).
// - the screens in the illustrations are redrawn from the app's 0.19 screens (its screenshot tests), in the page's
//   language, with the app's own words (core SpinLogText, teaching_*.properties: 「準備好了：發球」, 「最高 {kind}」,
//   「拍面離水平 {deg}°」, 「最高的一球」); fix wording there, in the app, not only here. The result screen carries a real serve's reading: 2,710 RPM, strong backspin (0.13.24, a real serve's clip
//   replayed). The progress chart's numbers are the app's own sample data, labelled as such. Keep them redrawn, not
//   pasted: they follow the app's redesigns, and the real frames show players, who stay off the site.
// - setting up: the phone's own setup check, on the phone, shown and spoken (move closer, tilt down, too dark...; 0.9.1,
//   0.19.3; in Chinese 「靠近一點。」「手機往下斜一點。」 0.19.4). The cloud setup assistant was dropped in 0.15.1.
// - the voice: "Ready. Strong backspin, 27 hundred." / 「準備好了。強烈下旋，2700轉。」 and "Not read. Add more light." /
//   「沒讀到。燈光要再亮一點。」 (0.19.3, 0.19.4; the Chinese lines a first draft for the coach to correct).
// - players: START asks who's serving (「開始」, 「誰在發球？」), a guest's serves aren't kept (0.19.1); every serve read
//   is kept on the phone, filed under its kind (0.19.0); the club's list, whoever served last first (0.19.2); progress:
//   per kind, the average as a line and each practice's top serve as dots (0.17.0), its top and lowest serves' clips kept
//   for replay (0.17.6, 0.19.0). Serve drills (發球關卡): rounds of 10 passed with 8 (0.15.2; MODE in 0.19.0).
// - the contact: at a club the rules' walk back from the flight slid off the ball onto the paddle and took the paddle's
//   jump for the hit; the judge is shown the frames round each place the rules put the ball (0.19.9).
// - what it's built with: Kotlin, Camera2 (HighSpeedCamera), OpenGL ES (the chip's windows), MediaPipe (the pose model),
//   Swift (ios/), Kotlin Multiplatform (ios/shared), PyTorch for training the judge (research/contact-judge),
//   OpenSCAD for the marking tools (05-ball-marker).
// - 18 of 18 across three sessions (research/missed-serves-2026-11-15.md: sessions 21:44, 21:45, 23:04).
// - marking tools: not printed yet (05-ball-marker README).
// Not public: pricing, partners, the club's name, government contacts, team size, the company's district.

import type { Lang } from "./copy";

export type LabSlug = "paddlebro";

// The app's free-practice readout after one serve, played as a guest (nothing saved), in the page's language.
const hudEn = {
  status: "READY: SERVE",
  meta: "SERVE 01",
  rpm: "2,710",
  unit: "RPM",
  type: "STRONG BACKSPIN",
  watch: "WATCH SERVE 1",
  best: ["best backspin", "2,710"] as [string, string],
  stop: "STOP",
  chip: ["NOT SAVED", "Guest"] as [string, string],
};
const hudZh: typeof hudEn = {
  status: "準備好了：發球",
  meta: "第 1 球",
  rpm: "2,710",
  unit: "RPM",
  type: "強烈下旋",
  watch: "重播第 1 球",
  best: ["最高 下旋", "2,710"],
  stop: "停止",
  chip: ["不記錄", "訪客"],
};

// The replay (WATCH) at the contact frame, the app's own labels.
const replayEn = {
  title: "Your serve at contact",
  chip: "CONTACT · 0 ms",
  blade: "BLADE 22° FROM FLAT",
  spin: "BACKSPIN",
  brush: "BRUSH",
  slowmo: "240 FPS · SLOW-MO",
  drawing: "◉ DRAWING ON",
  zoom: "ZOOM 2× · BALL",
  contact: "CONTACT",
  step: "◀ ▶ STEP ONE FRAME (4 ms)",
  statK: "Blade angle",
  statV: "22° from flat",
};
const replayZh: typeof replayEn = {
  title: "這一球，觸球的瞬間",
  chip: "觸球 · 0 毫秒",
  blade: "拍面離水平 22°",
  spin: "下旋",
  brush: "摩擦",
  slowmo: "240 FPS · 慢動作",
  drawing: "◉ 標示：開",
  zoom: "放大 2× · 球",
  contact: "觸球",
  step: "◀ ▶ 一次一格（4 毫秒）",
  statK: "拍面角度",
  statV: "離水平 22°",
};

// Players and progress: one kind of serve over five practices (the app's sample data).
const progressPoints = [
  { d: "11/3", avg: 1940, top: 2400 },
  { d: "11/10", avg: 1980, top: 2560 },
  { d: "11/15", avg: 2050, top: 2600 },
  { d: "11/17", avg: 2110, top: 2760 },
  { d: "11/22", avg: 2240, top: 2940 },
];
const progressEn = { crumb: ["PROGRESS", "Backspin"] as [string, string], avg: "Average", top: "Top serve", points: progressPoints };
const progressZh: typeof progressEn = { crumb: ["進度", "下旋"], avg: "平均", top: "最高的一球", points: progressPoints };

const en = {
  slug: "paddlebro" as LabSlug,
  path: "/en/work/paddlebro/",
  meta: {
    title: "PaddleBro (拍檔): a phone that reads your serve — QI SI",
    description:
      "QI SI’s own product in development: a phone beside the table films each table-tennis serve in 240 fps slow motion, says how much spin it had, and replays the contact with the paddle’s angle.",
  },
  card: {
    kind: "Our own product · Mobile app",
    lede: "A phone beside the table watches your serve, says in about a second how much spin it had, and shows the paddle at the moment it met the ball.",
  },
  chapter: "In the lab",
  name: "PaddleBro",
  nameAlt: "拍檔",
  status: "Prototype in testing",
  tagline: "Learn table tennis serves |with just your phone.",
  summary:
    "Spin decides a serve, and nobody can see it: a beginner can’t tell whether a serve had backspin, let alone why it didn’t. PaddleBro is our own product. A phone on a stand beside the table films every serve in 240 fps slow motion, measures how fast and which way the ball turned, and says the result out loud before the player picks up the next ball. Then it can replay the moment of contact and read the angle of the paddle’s face. Everything is measured on the phone, and the app calls no cloud AI.",
  facts: [
    { k: "We built", v: "The app, the spin-measuring engine, contact and paddle detection, designs for 3D-printable ball-marking tools" },
    { k: "Status", v: "Prototype, version 0.19. Not available to download yet." },
    { k: "Tested on", v: "Android (Pixel 8). An iPhone version is built, not tested yet." },
    { k: "Camera", v: "1920×1080 at 240 frames a second" },
    { k: "Languages", v: "Chinese (Taiwan) and English, on screen and spoken" },
  ],
  stageCaption:
    "Illustration of the result screen, redrawn from the real app (English UI). The number is one real serve’s reading.",
  hud: hudEn,
  stepsTitle: "From serve to answer, |in about a second",
  steps: [
    {
      title: "Set the phone up",
      body: "A stand beside the table, level with the net. The app opens the camera’s slow-motion mode at 240 frames a second, finds the table, and says when to move closer or tilt the phone.",
    },
    {
      title: "See the serve",
      body: "The graphics chip shrinks every frame as it arrives, and a tracker follows small round things that fly. A toss, a ball being picked up or someone walking past is not a serve, and the app has learned to tell.",
    },
    {
      title: "Measure the spin",
      body: "The ball carries a simple marking: one half black, three coloured dots. From the frames of its flight the engine fits how the ball turned, then splits the spin into end over end, sideways and corkscrew.",
    },
    {
      title: "Say it out loud",
      body: "Rate, type and strength, spoken in Chinese or English, so the player never has to walk to the phone: “Ready. Strong backspin, 27 hundred.” A serve it couldn’t read gets a reason: “Not read. Add more light.”",
    },
  ],
  contactTitle: "The paddle, at the moment of contact",
  contactBody: [
    "Spin is made in the few thousandths of a second the paddle touches the ball, too fast for anyone to see. Once a serve is read, one tap replays it around the contact, frame by frame, 4 ms apart.",
    "The app follows the ball back from its flight to the paddle, and a small model picks the frame where they meet. On that frame it fits the paddle’s blade, 15 cm across, and reads how far the face is tilted from flat: the ball’s real size gives the distance, the phone’s own sense of gravity gives level. The outline, the angle, the ball’s path and its spin are drawn over the frame.",
  ],
  contactPoints: [
    {
      k: "The contact",
      v: "A 106 KB model, trained on serves marked frame by frame, is shown the frames around each place the rules put the ball, and picks the hit.",
    },
    {
      k: "The paddle’s angle",
      v: "How far the face is tilted from flat at the hit. It doesn’t yet tell an open face from a closed one. And from one picture, a face tipped toward the camera looks the same as one tipped away.",
    },
    {
      k: "On the phone",
      v: "Both run in the app’s own code, on the phone. No cloud AI is called, and no frame has to leave the phone to be measured.",
    },
  ],
  replay: replayEn,
  replayCaption:
    "Illustration of the replay screen, redrawn from the real app (English UI), without the player. The angle is an example.",
  splitTitle: "One number isn’t enough",
  splitBody:
    "Two serves at 2,700 RPM can behave nothing alike. The engine splits the spin around three axes: backspin, end over end, which makes the ball stop or come back; sidespin, which bends it; and gyro, the corkscrew turn along the flight that does little until the bounce. From the split the app names the serve, one of ten kinds, and draws the ball turning the way it turned, slowed 55 times.",
  axes: {
    label: "A ball in flight with its three spin axes: backspin end over end, sidespin around the vertical, gyro along the flight.",
    back: "Backspin",
    side: "Sidespin",
    gyro: "Gyro",
    note: "Illustration.",
  },
  playersTitle: "Every player’s serves, kept",
  playersBody:
    "At a club, one phone covers a whole group. START asks who’s serving, and every serve the app reads is kept for that player, on the phone, filed under its kind of spin. In a player’s progress, each kind of serve has its own curve: the average and the top serve of every practice, with that practice’s top and lowest serves ready to replay. A guest’s serves aren’t kept.",
  progress: progressEn,
  progressCaption: "Illustration of the progress screen, redrawn from the real app. Sample data.",
  markTitle: "The marking, and the tools for it",
  markBody:
    "A plain ball’s turn is invisible, so the ball is marked: the black half gives the spin over a full turn, a coloured dot seen in a few frames gives it from a quarter turn. Marking by hand is slow and uneven, so we designed 3D-printed tools: a cup that holds the ball to its middle, a tray for a batch, and a stencil for the dots.",
  markAlt: "Renders of the marking-tool designs: a single cup, a tray of twelve cups and a dot stencil.",
  markNote: "3D renders of the tool designs; not printed yet.",
  proofTitle: "Measured on real serves",
  proofIntro:
    "We check readings against slow-motion frames we go through one by one. These are early numbers from testing, and we say where they stop.",
  proof: [
    { n: "1.1 s", label: "median time from the serve to the answer (14 clear serves)" },
    { n: "5%", label: "spin within this of a frame-by-frame count, on 4 real serves" },
    { n: "105/109", label: "serves filmed at a club with the contact found within 3 frames (about 12 ms); 64 before the model" },
    { n: "18/18", label: "real serves recorded across three sessions; none of the clips the app skipped held a serve" },
  ],
  proofNote:
    "Answer time and spin: November 2026, one Pixel 8 at home, serving against a wall with no table; 14 of the 18 serves read clearly. Contact: serves filmed at a club on 30 November and 1 December, run through the app’s own code. The paddle’s angle is still rough: on the first 18 serves checked, about 10° off the angle we read from the frames by eye.",
  storyTitle: "What the phone taught us",
  storyIntro: "Most of the work was finding out what a phone can really do at 240 frames a second, then changing course.",
  story: [
    {
      v: "0.1",
      title: "Can a phone even do this?",
      body: "The first version only asked questions. The answer: a Pixel 8 gives apps 1080p at a full 240 frames a second, and the measuring worked, but took 9 to 16 seconds a serve.",
    },
    {
      v: "0.3",
      title: "Watch the ball, don’t listen for it",
      body: "In a hall, other tables click too, so listening for the bat can’t work. The app now looks for the ball’s flight instead.",
    },
    {
      v: "0.5",
      title: "Let the graphics chip look",
      body: "Decoding 2 million pixels 240 times a second fell behind. The preview now goes through the graphics chip, which hands over a picture a sixteenth the size.",
    },
    {
      v: "0.10",
      title: "One glance between serves",
      body: "A player reads the screen for about a second, from a metre and a half away. Twelve groups of information became one number, one scale and the spin in three parts.",
    },
    {
      v: "0.13",
      title: "An answer before the next ball",
      body: "Measuring only a box around the ball, and only the frames that matter, brought the answer to about a second.",
    },
    {
      v: "0.15",
      title: "Look at the paddle, not only the ball",
      body: "Spin is made at the contact, so the replay goes back through the frames to the hit, finds the paddle there and reads its angle. The same version dropped the cloud AI it once offered for setup advice, since the phone’s own setup check already said what mattered: the app makes no cloud AI calls at all.",
    },
    {
      v: "0.18",
      title: "One engine for both phones",
      body: "The measuring engine moved from JavaScript into Kotlin, checked to give identical answers on 126 test captures, real and simulated, so the iPhone app runs the very same code.",
    },
    {
      v: "0.19",
      title: "A small model as the judge",
      body: "At a club, following the ball back from its flight, the rules often slid onto the paddle and took its jump for the hit. A model small enough for the phone is now shown the frames and picks the hit: 105 of 109 club serves within 3 frames, up from 64.",
    },
  ],
  surfacesTitle: "What we |built",
  surfaces: [
    {
      name: "Android and iPhone apps",
      tech: "Kotlin · Camera2 · OpenGL ES · MediaPipe · Swift",
      body: "Slow-motion capture, the serve tracker, the result screen, the voice in two languages, the replay, serve drills and each player’s progress. The iPhone app is built, not tested yet.",
    },
    {
      name: "Measuring engine and models",
      tech: "Kotlin Multiplatform · PyTorch for training",
      body: "The spin engine, the contact judge and the paddle fit, in one core both apps share, running on the phone.",
    },
    {
      name: "Ball-marking tools",
      tech: "OpenSCAD · designed for 3D printing",
      body: "A cup, a tray and a dot stencil, designed so every ball can be marked the same way. Not printed yet.",
    },
  ],
  nextTitle: "What’s next",
  next: [
    "More sessions at clubs, at real tables, under more kinds of light.",
    "A coach going over every line the app says, in both languages.",
    "Telling an open paddle face from a closed one, not only its tilt.",
    "Practising with the iPhone app, not only launching it.",
  ],
  note: "We build products for clients, and we build our own. Both get the same engineering: measure, look at the data, change course.",
  alts: {
    hud: "The app’s result screen: serve 1, 2,710 RPM, strong backspin, with the marked ball turning beside the number and a button to watch the serve again.",
    replay:
      "The replay at the contact frame: the paddle’s outline drawn over it with its angle, 22° from flat, the ball’s path after the hit, and a strip of the frames around it.",
    progress:
      "The progress screen for one kind of serve over five practices: the average as a rising line, and each practice’s top serve as a dot above it.",
  },
};

const zh: typeof en = {
  slug: "paddlebro",
  path: "/work/paddlebro/",
  meta: {
    title: "PaddleBro 拍檔：用一支手機看懂發球｜奇斯科技 QI SI",
    description:
      "奇斯科技自己開發中的產品：手機架在球桌旁，用 240 fps 慢動作拍下每一顆發球，用語音說出轉速和旋轉種類，還能重播觸球瞬間、量出拍面角度。",
  },
  card: {
    kind: "自有產品・手機 App",
    lede: "手機架在球桌旁看你發球，大約一秒就說出這顆球轉多快，還能重播球拍碰到球的那一瞬間。",
  },
  chapter: "研發中",
  name: "拍檔",
  nameAlt: "PaddleBro",
  status: "開發中原型",
  tagline: "只要一支手機，|學會桌球發球。",
  summary:
    "發球好不好，關鍵在旋轉，偏偏旋轉看不見：初學者分不出自己的發球有沒有下旋，更不知道為什麼沒轉。PaddleBro 拍檔是我們自己的產品。手機架在球桌旁，用 240 fps 慢動作拍下每一顆發球，量出球轉多快、往哪個方向轉，在球員撿下一顆球之前就用語音說出結果。發完之後，還能重播觸球的瞬間，量出拍面的角度。所有量測都在手機上完成，App 不呼叫任何雲端 AI。",
  facts: [
    { k: "我們打造", v: "App、|旋轉量測引擎、|觸球與拍面偵測、|球的標記工具設計（3D 列印用）" },
    { k: "狀態", v: "開發中原型，|0.19 版，|尚未開放下載" },
    { k: "測試環境", v: "Android（Pixel 8）；|iPhone 版已完成建置，|尚未實測" },
    { k: "相機", v: "1920×1080，|每秒 240 格" },
    { k: "語言", v: "中文和英文，|畫面與語音都有" },
  ],
  stageCaption: "結果畫面示意圖：依 App 實際介面（中文）重新繪製，數值取自一顆真實發球的量測結果。",
  hud: hudZh,
  stepsTitle: "從發球到結果，|大約一秒",
  steps: [
    {
      title: "架好手機",
      body: "手機架在球桌旁，跟球網差不多高。App 打開相機的慢動作模式，每秒 240 格，先找到球桌；位置不對時，會用語音提醒要靠近一點，或把手機往下斜一點。",
    },
    {
      title: "看見發球",
      body: "每一格畫面一進來，就交給顯示晶片縮小，再由追蹤器找出會飛的小圓點。拋球、撿球、有人從鏡頭前走過都不算發球，App 已經學會分辨。",
    },
    {
      title: "量出旋轉",
      body: "球上有簡單的標記：一半塗黑，再點三個彩色圓點。引擎從飛行過程的每一格算出球怎麼轉，再把旋轉拆成上下旋、側旋和陀螺旋三個部分。",
    },
    {
      title: "說出結果",
      body: "轉速、旋轉種類和強弱直接用語音說出來，中文或英文都可以，球員不用走到手機前看：「準備好了。強烈下旋，2700 轉。」讀不到的球，也會說出原因：「沒讀到。燈光要再亮一點。」",
    },
  ],
  contactTitle: "觸球瞬間的拍面",
  contactBody: [
    "旋轉是在球拍碰到球的那幾毫秒裡產生的，快到肉眼看不見。每一球量完之後，點一下就能重播觸球前後的畫面，一格一格看，每格相隔 4 毫秒。",
    "App 從球的飛行路線往回追到球拍上，再由一個小模型挑出球拍碰到球的那一格。接著在這一格找出寬約 15 公分的拍面，算出拍面和水平面的夾角：距離由球的真實大小推算，水平則靠手機內建的重力感測器。拍面輪廓、角度、球的路徑和旋轉，都直接畫在畫面上。",
  ],
  contactPoints: [
    {
      k: "觸球的那一格",
      v: "一個 106 KB 的小模型，用逐格標記過的發球訓練而成。規則先標出球在每一格的位置，模型再比對每個位置前後幾格的畫面，挑出觸球的那一格。",
    },
    {
      k: "拍面角度",
      v: "觸球時，拍面和水平面的夾角。目前還分不出拍面是打開還是蓋住。另外，只看一張畫面，拍面朝鏡頭傾斜或朝反方向傾斜，看起來一模一樣。",
    },
    {
      k: "都在手機上完成",
      v: "兩者都在 App 自己的程式裡、在手機上執行，不呼叫任何雲端 AI，量測也不需要把畫面傳出手機。",
    },
  ],
  replay: replayZh,
  replayCaption: "重播畫面示意圖：依 App 實際介面（中文）重新繪製，省略球員；角度為示意數值。",
  splitTitle: "只看一個數字不夠",
  splitBody:
    "同樣 2,700 RPM 的兩顆發球，表現可能完全不同。引擎把旋轉依三個軸拆開：前後翻滾、讓球停住或往回跑的下旋；讓球拐彎的側旋；以及順著飛行方向、像螺旋一樣，落地前幾乎沒作用的陀螺旋。App 再依這三個部分替發球命名，一共分成十種，並把球照實際的轉向畫出來，放慢 55 倍轉給你看。",
  axes: {
    label: "飛行中的球與三個旋轉軸：前後翻滾的下旋、繞垂直軸的側旋、順著飛行方向的陀螺旋。",
    back: "下旋",
    side: "側旋",
    gyro: "陀螺旋",
    note: "示意圖。",
  },
  playersTitle: "每位球員的發球，都記下來",
  playersBody:
    "在球館，一支手機就能給一整組人用。按下「開始」，App 會先問「誰在發球？」，之後讀到的每一球都記在這位球員名下、依旋轉種類分開，資料只存在這支手機裡。打開一位球員的進度，每一種發球各有一條曲線，標出每次練習的平均和最高的一球；那次練習轉速最高和最低的發球，也都能重播。訪客發的球不會記錄。",
  progress: progressZh,
  progressCaption: "進度畫面示意圖：依 App 實際介面（中文）重新繪製，數據為示意。",
  markTitle: "球上的標記，和畫標記的工具",
  markBody:
    "一般的球看不出轉動，所以要先做標記：黑色半邊可以算出轉一整圈的旋轉，彩色圓點只要出現幾格，轉四分之一圈就算得出來。手工畫標記又慢又不一致，所以我們設計了 3D 列印的工具：把球卡在正中間的杯子、一次處理一批的托盤，以及畫圓點用的模板。",
  markAlt: "標記工具設計的渲染圖：單個杯子、十二格托盤，和畫圓點的模板。",
  markNote: "工具設計的 3D 渲染圖，尚未實際列印。",
  proofTitle: "在真實發球上量過",
  proofIntro: "我們拿慢動作畫面，一格一格核對量測結果。以下是測試初期的數字，也寫清楚它們的限制。",
  proof: [
    { n: "1.1 秒", label: "從發球到說出結果的中位數（14 顆讀得清楚的發球）" },
    { n: "5%", label: "轉速與逐格人工計數相差不到 5%（4 顆真實發球）" },
    { n: "105/109", label: "在球館拍下的發球，找到的觸球時刻與逐格標記相差不到 3 格（約 12 毫秒）；用模型之前是 64 顆" },
    { n: "18/18", label: "三次測試的 18 顆真實發球都錄到了；App 略過的片段裡沒有一顆是發球" },
  ],
  proofNote:
    "發球到結果的時間和轉速：2026 年 11 月用一支 Pixel 8 在家中對牆發球測得，沒有球桌，18 顆中 14 顆讀得清楚。觸球時刻：11 月 30 日和 12 月 1 日在球館拍下的發球，用 App 本身的程式跑過。拍面角度還不夠準：最早核對的 18 顆發球，和我們逐格看畫面判讀的角度大約差 10°。",
  storyTitle: "手機教會我們的事",
  storyIntro: "大部分的功夫，花在弄清楚一支手機在每秒 240 格下真正做得到什麼，再據此調整方向。",
  story: [
    {
      v: "0.1",
      title: "手機真的做得到嗎？",
      body: "第一版只是可行性測試。結果是：Pixel 8 開放 App 用 1080p、每秒整整 240 格錄影，量測也成功了，只是一顆發球要算 9 到 16 秒。",
    },
    {
      v: "0.3",
      title: "用看的，不用聽的",
      body: "球館裡別桌也在擊球，靠聲音分不出來。App 改成直接看球的飛行軌跡。",
    },
    {
      v: "0.5",
      title: "交給顯示晶片去看",
      body: "每秒解碼 240 次、每次兩百萬個像素，手機跟不上。現在預覽畫面先經過顯示晶片，交出來的畫面只剩十六分之一大。",
    },
    {
      v: "0.10",
      title: "兩顆球之間，看一眼就懂",
      body: "球員從一公尺半外看螢幕，大約只看一秒。十二組資訊精簡成一個數字、一條刻度，和拆成三部分的旋轉。",
    },
    {
      v: "0.13",
      title: "下一顆球之前就有答案",
      body: "只量球周圍的一小塊、只用真正需要的那幾格，把結果縮短到大約一秒。",
    },
    {
      v: "0.15",
      title: "不只看球，也看球拍",
      body: "旋轉是在觸球時產生的，所以重播會倒回觸球的那一格，找出球拍、算出拍面角度。同一版也拿掉了原本提供架設建議的雲端 AI，因為手機自己的架設檢查已經會提醒重點：App 從此不再呼叫任何雲端 AI。",
    },
    {
      v: "0.18",
      title: "兩種手機，同一套引擎",
      body: "量測引擎從 JavaScript 改寫成 Kotlin，在 126 個真實與模擬的測試片段上核對過，答案完全一致；iPhone 版跑的就是同一套程式。",
    },
    {
      v: "0.19",
      title: "請一個小模型來當裁判",
      body: "在球館，原本的規則從飛行路線往回追，常常追到球拍上，把球拍的跳動當成觸球。現在由一個小到能放進手機的模型看畫面、挑出觸球的那一格：球館的 109 顆發球中，105 顆相差不到 3 格，原本只有 64 顆。",
    },
  ],
  surfacesTitle: "我們|打造的部分",
  surfaces: [
    {
      name: "Android 與 iPhone App",
      tech: "Kotlin · Camera2 · OpenGL ES · MediaPipe · Swift",
      body: "慢動作錄影、發球追蹤、結果畫面、中英文語音、觸球重播、發球關卡，以及每位球員的進度。iPhone 版已完成建置，尚未實測。",
    },
    {
      name: "量測引擎與模型",
      tech: "Kotlin Multiplatform · PyTorch（訓練用）",
      body: "旋轉引擎、觸球判斷模型和拍面偵測，放在兩個 App 共用的同一套核心裡，在手機上執行。",
    },
    {
      name: "球的標記工具",
      tech: "OpenSCAD · 3D 列印設計",
      body: "杯子、托盤和圓點模板，設計來讓每一顆球都標得一致；還沒實際印出來。",
    },
  ],
  nextTitle: "接下來",
  next: [
    "到更多球館、在真正的球桌和更多種燈光下測試。",
    "請教練把 App 說的每一句話，中文和英文都看過一遍。",
    "除了拍面傾斜幾度，也要分辨拍面是打開還是蓋住。",
    "實際用 iPhone 版練球，不只是能打開而已。",
  ],
  note: "我們幫客戶做產品，也做自己的產品。兩者用的是同一套工程方法：量測、看數據、隨時調整方向。",
  alts: {
    hud: "App 的結果畫面：第 1 球，2,710 RPM，強烈下旋；數字旁是照實際轉向轉動的標記球，下方有重播這一球的按鈕。",
    replay: "觸球那一格的重播畫面：拍面輪廓畫在畫面上，標出拍面和水平面夾 22°，還有球被擊出後的路徑，以及前後幾格的縮圖。",
    progress: "同一種發球五次練習的進度畫面：每次的平均連成一條往上的線，每次最高的一球是線上方的圓點。",
  },
};

export type Lab = typeof en;
export const labs: Record<LabSlug, Record<Lang, Lab>> = { paddlebro: { en, zh } };
