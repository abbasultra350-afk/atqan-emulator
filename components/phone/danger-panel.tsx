"use client";
import { useActionState, useEffect, useState } from "react";
import { mutatePhone } from "@/app/actions/phones";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/ui-provider";
import s from "@/components/console.module.css";

export function DangerPanel({ phoneName }: { phoneName: string }) {
  const [result, action, pending] = useActionState(mutatePhone, { message: "" });
  const [open, setOpen] = useState(false);
  const notify = useToast();
  useEffect(() => { if (result.message) notify(result.message); }, [result, notify]);
  return <section className={s.danger} aria-labelledby="delete-heading">
    <div className={s.dangerRow}>
      <div>
        <h2 id="delete-heading" className={s.dangerH}>حذف الهاتف</h2>
        <p className={s.dangerP}>يمسح Codespace والتطبيقات واللقطة. لا يمكن التراجع عن هذا.</p>
      </div>
      {!open && <Button variant="danger" tiny onClick={() => setOpen(true)}>حذف…</Button>}
    </div>
    {open && <form action={action} className={s.dangerForm}>
      <input type="hidden" name="operation" value="delete" />
      <input type="hidden" name="phoneId" value={phoneName} />
      <input type="hidden" name="confirmation" value={phoneName} />
      <span className={s.dangerP}>حذف هذا الهاتف نهائيًا؟</span>
      <Button variant="ghost" tiny type="button" autoFocus onClick={() => setOpen(false)}>إلغاء</Button>
      <Button variant="danger" tiny disabled={pending}>{pending ? "جارٍ الحذف…" : "نعم، احذف"}</Button>
    </form>}
  </section>;
}
