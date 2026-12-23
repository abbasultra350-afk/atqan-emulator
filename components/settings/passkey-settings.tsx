"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Cloud, Fingerprint, KeyRound, Laptop, LockKeyhole, Plus, ScanFace, ShieldCheck, Smartphone, type LucideIcon } from "lucide-react";
import type { PasskeySummary } from "@/lib/auth/passkeys";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/ui-provider";
import { removePasskey } from "@/app/actions/passkeys";
import { addPasskey, addPasskeyMessage, cancelled, signalAccepted } from "@/components/auth/passkey-client";
import s from "@/components/console.module.css";

const DATE = new Intl.DateTimeFormat(undefined, { dateStyle: "medium" });
const when = (value: string) => DATE.format(new Date(value));

/** One glyph and tint for each common passkey provider. */
const METHODS: Record<string, { icon: LucideIcon; tint: string }> = {
  "Windows Hello": { icon: ScanFace, tint: "#0a66c2" },
  "iCloud Keychain": { icon: Cloud, tint: "#5b6472" },
  "Google Password Manager": { icon: KeyRound, tint: "#1a73e8" },
  "Chrome on Mac": { icon: Laptop, tint: "#5b6472" },
  "1Password": { icon: LockKeyhole, tint: "#0572ec" },
  Bitwarden: { icon: ShieldCheck, tint: "#175ddc" },
  Dashlane: { icon: ShieldCheck, tint: "#0e353d" },
  NordPass: { icon: LockKeyhole, tint: "#2b6a5b" },
  "Samsung Pass": { icon: Fingerprint, tint: "#1428a0" },
};
const method = (name: string) => METHODS[name] ?? { icon: Smartphone, tint: "#5b6472" };

export function PasskeySettings({ passkeys }: { passkeys: PasskeySummary[] }) {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const notify = useToast();
  const router = useRouter();

  async function run(task: () => Promise<void>) {
    setPending(true); setMessage("");
    try { await task(); router.refresh(); }
    finally { setPending(false); }
  }
  const add = () => void run(async () => {
    try { await addPasskey(); notify("تم حفظ مفتاح المرور"); }
    catch (error) { if (!cancelled(error)) setMessage(addPasskeyMessage(error)); }
  });
  return <div className={s.passkeys}>
    <div className={s.passkeysHead}>
      <p>سجّل الدخول بوجهك أو بصمتك أو هاتفك.</p>
      {passkeys.length > 0 && <button type="button" className={s.passkeyAdd} disabled={pending} onClick={add}><Plus size={14} aria-hidden="true" />إضافة</button>}
    </div>
    {passkeys.length === 0 ? <div className={s.passkeysEmpty}>
      <KeyRound size={20} aria-hidden="true" />
      <p>لا مفاتيح مرور بعد.</p>
      <Button tiny disabled={pending} onClick={add}>إضافة مفتاح مرور</Button>
    </div> : <ul className={s.passkeyList}>
      {passkeys.map(passkey => { const { icon: Icon, tint } = method(passkey.name); return <li key={passkey.id}>
        <span className={s.passkeyIcon} style={{ "--tint": tint } as React.CSSProperties}><Icon size={16} strokeWidth={1.75} aria-hidden="true" /></span>
        <div>
          <strong>{passkey.name}</strong>
          <small>أُضيف {when(passkey.createdAt)} · {passkey.lastUsedAt ? `آخر استخدام ${when(passkey.lastUsedAt)}` : "لم يُستخدم بعد"}</small>
        </div>
        <button type="button" className={s.passkeyRemove} disabled={pending} onClick={() => {
          if (!window.confirm(`Remove ${passkey.name}? You cannot sign in with it after this.`)) return;
          void run(async () => {
            try {
              const result = await removePasskey(passkey.id);
              if (!result.ok) { setMessage(result.message ?? ""); return; }
              notify("أُزيل مفتاح المرور");
              void signalAccepted(result.userHandle, result.accepted);
            } catch {
              setMessage("لم يُزَل مفتاح المرور. تحقق من اتصالك وحاول مجددًا.");
            }
          });
        }}>إزالة</button>
      </li>; })}
    </ul>}
    {message && <p className={s.webhookError} role="alert">{message}</p>}
  </div>;
}
