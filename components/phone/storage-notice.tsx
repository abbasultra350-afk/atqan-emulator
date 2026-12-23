import Link from "next/link";
import s from "../console.module.css";

import type { StorageState } from "@/lib/phone/storage-state";

/** The low-storage notice above the phone tabs. */
export function StorageNotice({ state, phoneId }: { state: Exclude<StorageState, { kind: "none" }>; phoneId: string }) {
  const old = state.kind === "old";
  return <div role="status" className={s.syncNotice}>
    <svg className={s.syncIcon} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2.5" y="7.5" width="19" height="9" rx="2.5" /><rect x="5" y="10" width="11" height="4" rx="1" fill="currentColor" stroke="none" />
    </svg>
    <span className={s.syncText}>
      {old ? `تبقّى ${state.freeGb} GB فقط: صورة Codespace أقدم` : `التخزين شبه ممتلئ: ${state.freeGb} GB حرة`}
      <small>{old
        ? "الهواتف الجديدة تستخدم صورة أخف مع نحو 20 GB حرة."
        : "احذف التطبيقات أو الملفات التي لا تحتاجها."}</small>
    </span>
    {old
      ? <Link className={s.syncAction} href="/app">إنشاء هاتف جديد</Link>
      : <Link className={s.syncAction} href={`/app/phones/${encodeURIComponent(phoneId)}?tab=apps`}>فتح التطبيقات</Link>}
  </div>;
}
