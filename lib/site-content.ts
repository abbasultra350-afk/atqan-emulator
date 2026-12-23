/** Public text for the landing page, its Markdown copy, llms.txt and the JSON-LD.
    One source, so the HTML page and the Markdown that AI agents read never differ. */

export const SITE_NAME = "محاكي إتقان";
export const SITE_TITLE = "محاكي إتقان — محاكي أندرويد سحابي من Atqan Labs";
export const SITE_DESCRIPTION =
  "شغّل محاكي أندرويد في السحابة داخل حساب GitHub الخاص بك، بساعات Codespaces المضمّنة في خطتك — نحو 30 ساعة شهريًا على الخطة المجانية.";
export const REPO_URL = "https://github.com/codewarnab/emuly";

/** `date` is when the answer was last updated, as YYYY-MM-DD.
    `article` is a full page for the question. On /faq the question opens that page instead of the short answer. */
export type Faq = { q: string; a: string; date: string; article?: string; link?: { href: string; text: string };
  /** Extra guide links, shown only in the home page answer. Keeps the home page short but lets search engines reach the guides. */
  also?: { href: string; text: string }[] };

export const FAQS: Faq[] = [
  { q: "كيف أشغّل محاكي أندرويد في السحابة مجانًا؟", date: "2026-12-23", article: "/run-android-emulator-in-the-cloud-free", link: { href: "/run-android-emulator-in-the-cloud-free", text: "اقرأ دليل السحابة المجانية" }, also: [{ href: "/android-emulator-for-low-ram-laptop", text: "لابتوبات قليلة الرام" }, { href: "/android-emulator-without-vt-x", text: "أجهزة بلا VT-x" }, { href: "/android-emulator-in-github-codespaces", text: "إعداد Codespaces" }, { href: "/android-mcp-for-ai-agents", text: "Android MCP" }], a: "سجّل دخولك بـ GitHub مرة واحدة، فيُنشأ المحاكي داخل Codespace في حسابك أنت، على الساعات المجانية المضمّنة في خطتك، وتتحكم به من المتصفح أو بـ adb وscrcpy." },
  { q: "هل محاكي إتقان مجاني؟ وماذا يحدث عند نفاد ساعاتي؟", date: "2026-12-23", article: "/pricing", a: "التطبيق مجاني ولا يحتاج بطاقة. الهواتف تستهلك ساعات Codespaces في خطتك: نحو 30 ساعة شهريًا على GitHub Free و45 على Pro، وتتشاركها كل Codespaces حسابك. عند نفادها يوقف GitHub الـ Codespaces حتى الشهر التالي ما لم تضع حد إنفاق.", link: { href: "/pricing", text: "الأسعار والحدود" } },
  { q: "هل أستطيع استضافته بنفسي؟", date: "2026-12-23", article: "/self-host", a: "نعم. حاوية Docker واحدة تشغّل التطبيق كاملًا على جهازك، بحساب GitHub الخاص بك، والهواتف تبقى في Codespaces حسابك.", link: { href: "/self-host", text: "كيف يعمل التشغيل الذاتي" } },
  { q: "ما صلاحيات GitHub التي يطلبها؟", date: "2026-12-23", link: { href: "/privacy", text: "ما الذي يحتفظ به التطبيق" }, a: "صلاحية codespace فقط، لإدارة الـ Codespaces في حسابك: إنشاء هاتفك وتشغيله وإيقافه. لا يطلب أي صلاحية على مستودعاتك، ويحتفظ بالرمز مشفّرًا." },
  { q: "هل يصلح بديلًا عن مختبرين حقيقيين على Google Play؟", date: "2026-12-23", a: "لا. المحاكي معروف لدى Google كمحاكي عبر Play Integrity وبصمة الجهاز، وشرط الاختبار المغلق 12 مختبرًا حقيقيًا مشتركين 14 يومًا. المحاكي لاختبار تطبيقك أنت، لا لاستيفاء شرط المتجر." },
];

/** Short facts near the top of each public page and its Markdown copy. Agents copy this block. */
export const KEY_FACTS: [string, string][] = [
  ["السعر", "مجاني ضمن ساعات Codespaces في خطتك"],
  ["الوقت المجاني", "نحو 30 ساعة شهريًا على GitHub Free، و45 على GitHub Pro"],
  ["المنصة", "محاكي Android 16 بتسريع عتادي (KVM). لا iOS"],
  ["التثبيت", "لا شيء على جهازك. لا Android SDK"],
  ["التحكم", "المتصفح، HTTP API، CLI، adb وscrcpy"],
  ["الوكلاء", "Claude Code وCodex وCursor وGitHub Copilot وأي وكيل يرسل طلبات HTTP"],
  ["المصدر", "مفتوح المصدر بترخيص MIT"],
];
/** The same facts in a few words each, for the one-line summary on HTML pages. */
export const SHORT_FACTS = ["مجاني ضمن خطتك", "نحو 30 ساعة شهريًا", "Android 16", "بلا تثبيت", "HTTP API للوكلاء", "مفتوح المصدر"];
export const factsMarkdown = () => KEY_FACTS.map(([k, v]) => `- **${k}:** ${v}`).join("\n");

/** GET /faq.md: every question and answer. */
export function faqPageMarkdown(base: string) {
  const b = base.replace(/\/$/, "");
  return `# الأسئلة الشائعة — محاكي إتقان

${FAQ_DESCRIPTION}

${factsMarkdown()}

${FAQS.map(f => `## ${f.q}\n\n${f.a}${f.link ? ` [${f.link.text}](${b}${f.link.href}.md).` : ""}`).join("\n\n")}

## Links

- Start a free phone: ${b}
- Free cloud Android emulator for AI agents: ${b}/free-cloud-android-emulator-for-ai-agents.md
- Compare free cloud emulators: ${b}/compare.md
`;
}

/** How many questions the landing page shows. The rest live on /faq. */
export const LANDING_FAQ_COUNT = 5;
export const FAQ_TITLE = "الأسئلة الشائعة — محاكي إتقان من Atqan Labs";
export const FAQ_DESCRIPTION = "إجابات عن محاكي إتقان: التكلفة والحدود والسرعة وصلاحيات GitHub والوكلاء والتشغيل الذاتي.";
/** A stable anchor id for a question, such as "is-it-really-free". */
export const faqId = (q: string) => q.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const trim = (base: string) => base.replace(/\/$/, "");
const faqMarkdown = (base: string) =>
  FAQS.map(f => `### ${f.q}\n\n${f.a}${f.link ? ` [${f.link.text}](${trim(base)}${f.link.href}.md).` : ""}`).join("\n\n");

/** The landing page as Markdown: GET /index.md, or GET / with Accept: text/markdown. */
// TODO(skills.sh): switch this install line to `npx skills add codewarnab/emuly` so installs count toward the skills.sh listing (needs a careful update; the URL install also drives skill updates).
export function homeMarkdown(base: string) {
  const b = trim(base);
  return `# Run an Android emulator in the cloud. Free.

${SITE_DESCRIPTION}

${factsMarkdown()}

Emuly runs a real Android emulator in your own GitHub Codespace, with KVM hardware acceleration. It uses the hours your GitHub plan already includes, so there is nothing to pay. Use the phone in the browser, with adb and scrcpy, or let an AI coding agent drive it over the HTTP API.

## Get started

Paste the setup prompt into any coding agent: ${b}/agent.md

Or install the agent skill: \`npx skills add ${b}\`

Works with Claude Code, Codex, Cursor, Gemini CLI, GitHub Copilot, Windsurf, Cline, Roo Code, OpenCode, Devin, Zed, Kiro and other agents.

## The essentials

- **Free**: uses your Codespaces hours. No card.
- **Safe to stop**: keeps its data until you delete it, or GitHub does after 30 stopped days.
- **Your way**: use it in the browser, or with adb and scrcpy.

## Questions

${faqMarkdown(b)}

## Links

- Free cloud Android emulator for AI agents: ${b}/free-cloud-android-emulator-for-ai-agents.md
- All questions: ${b}/faq.md
- Self-host: ${b}/self-host.md
- Compare free cloud Android emulators: ${b}/compare.md
- Source code: ${REPO_URL}
`;
}

export const SELF_HOST_TITLE = "التشغيل الذاتي لمحاكي إتقان: Docker وحساب GitHub الخاص بك";
export const SELF_HOST_DESCRIPTION = "شغّل محاكي إتقان على جهازك بحاوية Docker واحدة. الهواتف تعمل في Codespaces حسابك، وأنت تسجّل دخولك بـ GitHub فقط.";
/** The direct answer under the steps. AI engines quote this line. */
export const SELF_HOST_ANSWER = "مجاني ومفتوح المصدر. تحتاج Docker (أو Node 26) وحساب GitHub. الهواتف تعمل في Codespaces حسابك، والسيرفر يستمع على localhost فقط.";
export const SELF_HOST_STEPS: [string, string][] = [
  ["أنت", "شغّل Docker Compose"],
  ["النظام", "يبني الحاوية ويشغّل السيرفر"],
  ["أنت", "سجّل دخولك بـ GitHub"],
  ["النظام", "الهواتف جاهزة"],
];
export const SELF_HOST_FAQS: [string, string][] = [
  ["هل التشغيل الذاتي مجاني؟", "نعم. مفتوح المصدر بترخيص MIT، والهواتف تستهلك ساعات Codespaces في خطتك: نحو 30 ساعة شهريًا على GitHub Free."],
  ["ماذا أحتاج؟", "Docker أو Podman مع Compose. وبدون Docker تحتاج Node 26 وpnpm وأداة gh بإصدار 2.103 أو أحدث، وحساب GitHub."],
  ["أين تعمل الهواتف؟", "في Codespaces حسابك أنت. جهازك يشغّل سيرفر محاكي إتقان فقط (حاوية واحدة، المنفذ 4321)."],
  ["هل يستطيع غيري الوصول إلى سيرفري؟", "لا. المنفذ مفتوح على 127.0.0.1 فقط لأن واجهة التشغيل الذاتي بلا تسجيل دخول. للوصول من جهاز آخر ضع Tailscale Serve أمامه."],
  ["كيف أتحقق أنه يعمل؟", "شغّل أمر الفحص doctor؛ يتحقق من gh والرمز وصلاحية codespace ومجلد البيانات."],
  ["هل يُحفظ رمز GitHub الخاص بي؟", "لا يحفظه التطبيق؛ أداة gh داخل الحاوية تحتفظ به، ويُطلب منها عند كل طلب، وبصلاحية codespace فقط."],
];

export function selfHostMarkdown(base: string, setupPrompt: string) {
  return `# ${SELF_HOST_TITLE}

${SELF_HOST_ANSWER}

${SELF_HOST_STEPS.map(([who, what], i) => `${i + 1}. ${who}: ${what}.`).join("\n")}

## Setup prompt

Paste this into your coding agent:

\`\`\`text
${setupPrompt}
\`\`\`

## Manual setup with Docker

From \`deploy/selfhost/\` in ${REPO_URL}:

\`\`\`sh
docker compose build
docker compose run --rm emuly gh auth login -h github.com -s codespace
docker compose up -d
docker compose run --rm emuly node bin/emuly.mjs doctor
\`\`\`

Then open http://localhost:4321. Full guide, with the no-Docker option and backups: ${REPO_URL}/blob/main/docs/SELF-HOST.md

## FAQ

${SELF_HOST_FAQS.map(([q, a]) => `### ${q}\n\n${a}`).join("\n\n")}

Back to home: ${trim(base)}/index.md
`;
}

/** GET /llms.txt, in the llmstxt.org format. */
export function llmsTxt(base: string, skillUrl: string, guides: { path: string; title: string; description: string }[]) {
  const b = trim(base);
  const guideLines = guides.map(g => `- [${g.title}](${b}${g.path}.md): ${g.description}`).join("\n");
  return `# ${SITE_NAME}

> ${SITE_DESCRIPTION}

Emuly gives you and your AI agents a free Android emulator in the cloud. Each phone runs in the user's own GitHub Codespace with KVM acceleration. Agents control it over an HTTP API: screenshots, UI tree, taps, text, APK installs, adb and screen recording.

Sign-in for agents is the device sign-in (RFC 8628). The user approves each agent; no password or GitHub token reaches the agent.

1. \`POST ${b}/v1/agent/device\` returns \`device_code\`, \`user_code\`, \`verification_uri_complete\` and \`interval\`.
2. Send the user the full \`verification_uri_complete\` link (${b}/link?code=...), not just the code. The user opens it and approves. That page lists what the key can and cannot do.
3. \`POST ${b}/v1/agent/device/token\` with \`{"device_code": "..."}\`, every \`interval\` seconds, returns \`key\` once the user approves.
4. Each API call sends the key as \`Authorization: Bearer <key>\`. A key lasts 90 days. A 401 means the key is missing or no longer valid: sign in again.

A key can delete a phone that failed to start (its create failed, so it has no codespace) without approval. Deleting any other phone needs the user's approval through \`POST ${b}/v1/phones/<id>/delete-requests\`, unless the user turned on **Let agents delete phones without asking** in Settings › Agents.

Agents that can only use a browser get a code at ${b}/device/start, and the user approves it at ${b}/link. On the phone page, that browser gets a button for each element on the phone screen. A click on the button taps the element.

## Docs

- [Home](${b}/index.md): what Emuly is, and common questions
- [Agent sign-in and setup](${b}/agent.md): how an agent gets a key, as a prompt to paste into a coding agent
- [Agent playbook](${skillUrl}): how an agent starts, drives and stops phones over the API
${guideLines}
- [FAQ](${b}/faq.md): every question about cost, limits, GitHub permissions and agents
- [Self-host](${b}/self-host.md): run Emuly on your own machine with Docker
- [Free Android emulators online, compared](${b}/compare.md): Emuly vs Revyl, Ramus, Phonebox, Appetize, BrowserStack, Genymotion Cloud and others

## Optional

- [Full docs in one file](${b}/llms-full.txt)
- [Source code](${REPO_URL})
`;
}

const faqPage = (faqs: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

/** JSON-LD for /faq: every question, because the page shows every answer. */
export const faqJsonLd = () => faqPage(FAQS);

export function jsonLd(base: string) {
  const b = trim(base);
  return [
    // Tells Google the site's name, so results show "Emuly" rather than "emuly.xyz".
    { "@context": "https://schema.org", "@type": "WebSite", name: SITE_NAME, alternateName: ["emuly.xyz", "Emuly cloud Android emulator"], url: `${b}/` },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: SITE_NAME,
      url: b,
      description: SITE_DESCRIPTION,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web, Android",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      image: `${b}/opengraph-image.png`,
      isAccessibleForFree: true,
      license: "https://opensource.org/licenses/MIT",
      author: { "@type": "Person", name: "codewarnab", url: "https://github.com/codewarnab" },
      sameAs: [REPO_URL],
    },
    // Structured data must match visible text, so list only the questions the landing page shows.
    faqPage(FAQS.slice(0, LANDING_FAQ_COUNT)),
  ];
}
