"use client";

import { useState, useTransition } from "react";
import { saveDisplayQuality } from "@/app/actions/settings";
import type { StreamQuality } from "@/lib/shared/display-settings";
import s from "@/components/console.module.css";

export function DisplaySettings({ initial }: { initial: StreamQuality }) {
  const [quality, setQuality] = useState(initial);
  const [pending, startTransition] = useTransition();
  const [status, setStatus] = useState("");
  return <div className={`${s.createForm} ${s.hoursForm}`}>
    <fieldset className={s.idleField} disabled={pending}>
      <legend>جودة البث</legend>
      <p className={s.settingHint}>ينطبق على كل هواتفك. ويتكيف الوضع التلقائي مع اتصالك.</p>
      <div className={s.idleChoices}>
        {([
          ["auto", "تلقائي", "موصى به · يتكيف مع اتصالك"],
          ["sharp", "حادّ", "معدل بت أعلى · تفاصيل أحدّ"],
          ["saver", "موفّر", "صورة أصغر · 15 إطارًا/ثانية · نطاق أقل"],
        ] as const).map(([value, label, detail]) => <label key={value} className={s.idleChip} title={detail}>
          <input type="radio" name="stream-quality" value={value} checked={quality === value}
            aria-label={`${label}: ${detail}`} onChange={() => {
              setStatus("جارٍ الحفظ…");
              startTransition(async () => {
                try {
                  const result = await saveDisplayQuality(value);
                  if (result.ok) setQuality(value);
                  setStatus(result.message);
                } catch { setStatus("تعذّر حفظ الإعدادات. حاول مجددًا."); }
              });
            }} /><span>{label}</span>
        </label>)}
      </div>
      <p className={s.settingHint}>{quality === "auto" ? "تلقائي · موصى به" : quality === "sharp" ? "حادّ · معدل بت أعلى" : "موفّر · صورة أصغر عند 15 إطارًا/ثانية"}</p>
    </fieldset>
    <p role="status" className={s.saveStatus}>{status === "Saved" ? "تم الحفظ" : status}</p>
  </div>;
}
