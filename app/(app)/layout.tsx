import { ConsoleLoading } from "@/components/ui/console-loading";
import Link from "next/link";
import { Suspense } from "react";
import { requireUser } from "../../lib/auth/auth";
import s from "../../components/console.module.css";
import { asyncDb } from "../../lib/data/async-db";
import { unreadAutoStops } from "../../lib/shared/hours";
import { AutoStopNotice } from "@/components/shell/auto-stop-notice";
import { webhookControl } from "../../lib/webhooks/webhook-control";
import { signIdentity, userJotConfig } from "../../lib/feedback/userjot";
import { UserJotWidget } from "@/components/shell/userjot-widget";
import { UpdateEdge } from "@/components/shell/update-edge";
import { hasOutdatedAgent } from "../../lib/data/agents";
import { latestVersions } from "../../lib/client-outdated";
import { UPDATE_PROMPT } from "../../lib/update-prompt";
import { CHANGELOG } from "../../lib/changelog";
import { optionalRead } from "../../lib/optional-read";

/** Console shell wrapper + mobile tabbar (board 05).
    Topbars are rendered per page (dashboard nav vs phone breadcrumb). */
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<ConsoleLoading />}><AuthenticatedShell>{children}</AuthenticatedShell></Suspense>;
}

async function AuthenticatedShell({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  // Banners only: a failed read hides its banner, and the page still loads.
  const [hooks = [], autoStops = [], outdated = false] = await Promise.all([
    optionalRead("webhooks", webhookControl().list(user.id)),
    optionalRead("auto-stop notices", unreadAutoStops(asyncDb(), user.id)),
    optionalRead("outdated agent", hasOutdatedAgent(asyncDb(), user.id, latestVersions())),
  ]);
  const userJot = userJotConfig();
  const disabledWebhooks = hooks.filter(hook => !hook.enabled && hook.failing_since);
  return (
    <div className={s.app}>
      <AutoStopNotice notices={autoStops} />
      {disabledWebhooks.length > 0 && <aside className={s.hoursBanner} role="status">
        {disabledWebhooks.length} من نقاط Webhook معطّلة بعد 3 أيام من الفشل المتواصل.{" "}
        <Link href="/app/settings/webhooks">مراجعة Webhooks</Link>
      </aside>}
      {children}
      {outdated && <UpdateEdge prompt={UPDATE_PROMPT} title="وكيلك قديم الإصدار"
        sub={`يستخدم مهارة أو أداة CLI قديمة من محاكي إتقان. حدّث إلى الإصدار v${CHANGELOG[0]?.version ?? ""}.`} />}
      {userJot && <UserJotWidget projectId={userJot.projectId} token={signIdentity(user, userJot)} />}
      <nav className={s.tabbar} aria-label="وحدة التحكم">
        <Link href="/app" className={s.tabOn}>الهواتف</Link>
        
        <Link href="/app#usage">الاستخدام</Link>
        <Link href="/app/settings/hours">الساعات</Link>
      </nav>
    </div>
  );
}
