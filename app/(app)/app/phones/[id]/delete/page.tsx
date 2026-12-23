import { Suspense } from "react";
import { requireUser } from "../../../../../../lib/auth/auth";
import { asyncDb } from "../../../../../../lib/data/async-db";
import { getPhoneDeleteRequestByToken, type PhoneDeleteRequest } from "../../../../../../lib/data/phone-deletions";
import { runnerApps } from "../../../../../../lib/phone/phone-runner";
import { findPhone, type Phone } from "../../../../../../lib/phone/phones";
import { DeleteRequestView } from "@/components/phone/delete-request-view";
import { KeyboardTools } from "@/components/shell/keyboard-tools";
import { Topbar } from "@/components/shell/topbar";
import { DeletePhoneArt } from "@/components/phone/delete-phone-art";
import s from "@/components/link/link.module.css";

export const metadata = { title: "حذف الهاتف — محاكي إتقان" };

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ request?: string | string[] }>;
};

export default function DeletePhonePage(props: Props) {
  return <Suspense fallback={<main className={s.page} aria-label="جارٍ تحميل طلب الحذف" />}>
    <DeletePhoneContent {...props} />
  </Suspense>;
}

async function DeletePhoneContent({ params, searchParams }: Props) {
  const user = await requireUser();
  const { id } = await params;
  const { request: raw } = await searchParams;
  const rawToken = Array.isArray(raw) ? raw[0] : raw;
  const request = rawToken ? await getPhoneDeleteRequestByToken(asyncDb(), rawToken, user.id) : null;
  const phone = request ? await findPhone(user.id, request.phoneId) : undefined;
  const apps = phone ? await installedCount(user.id, phone) : null;
  return (
    <>
      <KeyboardTools />
      <Topbar breadcrumb={phone ? ["الهواتف", phone.name] : ["الهواتف"]}>{null}</Topbar>
      <main className={s.page} id="main-content" tabIndex={-1}>
        <section className={s.text} aria-labelledby="delete-title">
          {user.authKind === "agent"
            ? <State eyebrow="المتصفح فقط" title="افتح هذا الرابط في متصفح" state="denied"
                message="لا تستطيع مفاتيح الوكيل الموافقة على حذف هاتف. اطلب من المستخدم فتح الرابط." />
            : <DeleteState request={request} token={rawToken} phone={phone} apps={apps} />}
        </section>
        <div className={s.device}><DeletePhoneArt name={phone?.name ?? "هاتفك"} /></div>
      </main>
    </>
  );
}

async function installedCount(userId: number, phone: Phone) {
  if (phone.state !== "running" || phone.android_state !== "ready") return null;
  try {
    const response = await runnerApps(userId, phone.id, "/apps", { method: "GET" });
    if (!response.ok) return null;
    const value: unknown = await response.json();
    const apps = value && typeof value === "object" ? (value as Record<string, unknown>).apps : undefined;
    return Array.isArray(apps) ? apps.length : null;
  } catch { return null; }
}

function State({ eyebrow, title, message, state }: { eyebrow: string; title: string; message: string; state: string }) {
  return <>
    <p className={s.eyebrow} data-state={state}>{eyebrow}</p>
    <h1 id="delete-title" className={s.title}>{title}</h1>
    <p className={s.sub}>{message}</p>
  </>;
}

function DeleteState({ request, token, phone, apps }: {
  request: PhoneDeleteRequest | null; token?: string; phone?: Phone; apps: number | null;
}) {
  if (!request) {
    return <State eyebrow="رابط الحذف" title="هذا الرابط غير صالح" state="expired"
      message="اطلب من وكيلك رابط حذف جديدًا." />;
  }
  if (request.status === "done" || (request.status === "pending" && !phone)) {
    return <State eyebrow="تم الحذف" title="حُذف الهاتف" state="deleted"
      message="اختفى Codespace وبياناته. سيرى وكيلك النتيجة عند فحصه التالي." />;
  }
  if (request.status === "denied") {
    return <State eyebrow="تم الاحتفاظ" title="تم الاحتفاظ بالهاتف" state="kept"
      message={`لم يُحذف ${phone?.name ?? "هذا الهاتف"}.`} />;
  }
  if (request.status === "expired") {
    return <State eyebrow="منتهٍ" title="انتهت صلاحية هذا الطلب" state="expired"
      message="روابط الحذف صالحة 10 دقائق. اطلب من وكيلك رابطًا جديدًا." />;
  }
  if (request.status === "approved") {
    return <State eyebrow="جارٍ الحذف" title="الحذف قيد التنفيذ" state="deleted"
      message="جارٍ إزالة الهاتف. حدّث الصفحة بعد لحظة." />;
  }
  if (!phone || !token) {
    return <State eyebrow="رابط الحذف" title="هذا الرابط غير صالح" state="expired"
      message="اطلب من وكيلك رابط حذف جديدًا." />;
  }
  return <DeleteRequestView token={token} name={phone.name} state={phone.state} apps={apps} />;
}
