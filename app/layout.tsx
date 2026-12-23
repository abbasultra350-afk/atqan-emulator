import type { Metadata, Viewport } from "next";
import { Tajawal } from "next/font/google";
import "./globals.css";
import { UIProvider } from "@/components/ui/ui-provider";
import { WebMcpLoader } from "@/components/webmcp/webmcp-loader";
import { DevServiceWorker } from "@/components/dev-service-worker";

// Atqan Labs Arabic edition: Tajawal for body and display, RTL throughout.
const body = Tajawal({ subsets: ["arabic", "latin"], weight: ["400", "500", "700"], variable: "--font-body", display: "swap" });
const display = Tajawal({ subsets: ["arabic", "latin"], weight: ["700", "800", "900"], variable: "--font-display", display: "swap" });
const themeScript = `(function(){try{var q=matchMedia("(prefers-color-scheme: dark)");function apply(){var p=localStorage.getItem("emuly-theme");document.documentElement.dataset.theme=p==="dark"?"dark":p==="system"&&q.matches?"dark":"light"}apply();q.addEventListener("change",apply);addEventListener("storage",apply)}catch(e){}})()`;

const TITLE = "محاكي إتقان — محاكي أندرويد سحابي من Atqan Labs";
const DESCRIPTION = "شغّل محاكي أندرويد في السحابة داخل حساب GitHub الخاص بك، بساعات Codespaces المضمّنة في خطتك — نحو 30 ساعة شهريًا على الخطة المجانية.";

/** Defaults for every page. A page that sets its own openGraph or twitter replaces these whole,
    so pages without them (home, self-host) still get a title, description and URL in link previews. */
export const metadata: Metadata = {
  applicationName: "محاكي إتقان",
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { type: "website", siteName: "Atqan Labs", locale: "ar_SA", url: "/", title: TITLE, description: DESCRIPTION },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning className={`${body.variable} ${display.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body><a className="skip-link" href="#main-content">تخطَّ إلى المحتوى</a><UIProvider>{children}</UIProvider><WebMcpLoader /><DevServiceWorker /></body>
    </html>
  );
}
