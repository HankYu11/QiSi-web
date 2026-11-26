import type { APIRoute } from "astro";
import { EMAIL, copy, type Lang } from "../i18n/copy";
import { landings } from "../i18n/landing";
import { workItems, labItems } from "../i18n/workList";
import { plain } from "../i18n/md";

// /llms.txt (https://llmstxt.org): a plain summary of who QI SI is, what it builds and where each answer lives,
// for AI assistants and answer engines. Built from the same copy as the pages, so it never drifts from them.
// Chinese first (the site's default language), then English.

const section = (lang: Lang, abs: (p: string) => string) => {
  const t = copy[lang];
  const zh = lang === "zh";
  const svc = landings.services[lang];
  const sport = landings["sports-tech"][lang];
  const line = (name: string, path: string, note: string) => `- [${plain(name)}](${abs(path)}): ${plain(note)}`;
  const faq = (l: typeof svc) => l.faq.map((f) => `### ${plain(f.q)}\n\n${f.a}`).join("\n\n");
  const sep = zh ? "：" : ": ";
  return [
    zh ? "## 公司" : "## Company",
    "",
    zh
      ? `- 名稱：奇斯科技（QI SI TECHNOLOGY LIMITED，簡稱 QI SI）\n- 類型：台北的產品工作室，為客戶設計、開發並上線軟體，也開發自有產品\n- 地址：${t.address}\n- 信箱：${EMAIL}\n- 網站語言：繁體中文、英文`
      : `- Name: QI SI TECHNOLOGY LIMITED (奇斯科技, QI SI for short)\n- What: a product studio in Taipei that designs, builds and launches software for clients, and builds products of its own\n- Address: ${t.address}\n- Email: ${EMAIL}\n- Site languages: Traditional Chinese, English`,
    "",
    zh ? "## 主要頁面" : "## Main pages",
    "",
    line(zh ? "首頁" : "Home", t.path, t.meta.description),
    line(svc.meta.title, svc.path, svc.meta.description),
    line(sport.meta.title, sport.path, sport.meta.description),
    line(t.workIndex.meta.title, t.workIndex.path, t.workIndex.meta.description),
    "",
    zh ? "## 服務（軟體開發外包）" : "## Services (software development for clients)",
    "",
    ...svc.offers.map((o) => `- ${o.name}${sep}${o.body}`),
    "",
    zh ? "## 案例（已上線）" : "## Work (live)",
    "",
    ...workItems(lang).map((i) => line(`${i.name} ${i.nameAlt}`, i.path, `${i.kind}${sep}${i.lede}`)),
    "",
    zh ? "## 自有產品（研發中，尚未推出）" : "## Our own products (in the lab, not released)",
    "",
    ...labItems(lang).map((i) => line(`${i.name} ${i.nameAlt}`, i.path, `${i.kind}${zh ? "，" : ", "}${i.status}${sep}${i.lede}`)),
    "",
    zh ? "## 運動科技：做過、學到的事" : "## Sports tech: what we’ve built and learned",
    "",
    ...sport.offers.map((o) => `- ${o.name}${sep}${o.body}`),
    "",
    zh ? "## 常見問題：軟體外包" : "## FAQ: working with us",
    "",
    faq(svc),
    "",
    zh ? "## 常見問題：運動科技" : "## FAQ: sports tech",
    "",
    faq(sport),
  ].join("\n");
};

export const GET: APIRoute = ({ site }) => {
  const abs = (p: string) => new URL(p, site).href;
  const body = [
    "# 奇斯科技 QI SI TECHNOLOGY LIMITED",
    "",
    `> 奇斯科技（QI SI）是台北的產品工作室，接受委託開發 App、網站、SaaS 與內部系統，也打造自己的運動科技產品。QI SI is a product studio in Taipei, Taiwan: we design and build mobile apps, websites, SaaS and internal systems for clients, and sports tech of our own. Contact: ${EMAIL}`,
    "",
    section("zh", abs),
    "",
    "---",
    "",
    "# English",
    "",
    section("en", abs),
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
