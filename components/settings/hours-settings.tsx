"use client";
import { PLANS } from "@/lib/shared/plans";
import { useEffect, useRef, useState } from "react";
import { IDLE_MAX, IDLE_MIN, IDLE_PRESETS, idleLabel, validIdle } from "@/lib/shared/idle";
import { useSettingsControls } from "@/components/settings/settings-provider";
import { InfoTip } from "@/components/ui/info-tip";
import s from "@/components/console.module.css";

export function HoursSettings() {
  const controls = useSettingsControls();
  const [customIdle, setCustomIdle] = useState(false);
  if (!controls) return null;
  const { values, pending, save } = controls;
  const idleCustom = customIdle || !(IDLE_PRESETS as readonly number[]).includes(values.idle);
  const planCustom = values.plan === "custom";
  return <div className={`${s.createForm} ${s.hoursForm}`}>
    <fieldset className={s.idleField} disabled={pending}>
      <legend>إيقاف الخمول للهواتف الجديدة</legend>
      <div className={s.idleChoices} role="radiogroup" aria-label="إيقاف الخمول للهواتف الجديدة">
        {IDLE_PRESETS.map(minutes => <label key={minutes} className={s.idleChip}>
          <input type="radio" name="idle" checked={!idleCustom && values.idle === minutes}
            onChange={() => { setCustomIdle(false); save("idle", minutes); }} /><span>{idleLabel(minutes)}</span>
        </label>)}
        <label className={s.idleChip}><input type="radio" name="idle" checked={idleCustom} onChange={() => setCustomIdle(true)} /><span>مخصص</span></label>
      </div>
      {idleCustom && <NumberSetting label="دقائق الخمول" value={values.idle} min={IDLE_MIN} max={IDLE_MAX}
        valid={validIdle} save={value => save("idle", value)} disabled={pending} suffix="minutes" />}
    </fieldset>
    <label className={s.settingToggle}>
      <span><b>إيقاف الهواتف قبل نفاد الساعات <InfoTip label="ما يفعله الإيقاف التلقائي">
        عندما تنخفض ساعاتك المقدّرة إلى نحو 30 دقيقة، يوقف محاكي إتقان هواتفك العاملة.
        الإيقاف يحتفظ بكل هاتف وتطبيقاته. ويتوقف GitHub عن الاحتساب، فلا تدفع بعد ساعاتك المجانية.
        أيقظ الهاتف مجددًا عند تجدّد ساعاتك أو بعد إضافة المزيد.
      </InfoTip></b><small>عند بقاء نحو 30 دقيقة.</small></span>
      <input type="checkbox" role="switch" className={s.switch} checked={values.autoStop} disabled={pending}
        onChange={event => save("autoStop", event.target.checked)} />
    </label>
    <label className={s.settingToggle}>
      <span><b>الاحتفاظ بالهواتف المتوقفة <InfoTip label="كيف يعمل الاحتفاظ">
        يحذف GitHub مساحة Codespace بعد بقائها متوقفة مدة، 30 يومًا افتراضيًا.
        وقبل ذلك بيوم، يشغّل محاكي إتقان الهاتف نحو 3 دقائق ثم يوقفه مجددًا. وهذا يعيد ضبط العدّاد.
        كل إيقاظ يستهلك قليلًا من ساعاتك.
      </InfoTip></b><small>يمنع GitHub من حذف الهواتف غير المستخدمة.</small></span>
      <input type="checkbox" role="switch" className={s.switch} checked={values.autoKeep} disabled={pending}
        onChange={event => save("autoKeep", event.target.checked)} />
    </label>
    <fieldset className={s.idleField} disabled={pending}>
      <legend>خطة GitHub لديك</legend>
      <div className={s.idleChoices} role="radiogroup" aria-label="خطة GitHub لديك">
        {([["free", `Free · ${PLANS.free.coreHours}`], ["pro", `Pro · ${PLANS.pro.coreHours}`], ["custom", "مخصص"]] as const).map(([value, label]) =>
          <label key={value} className={s.idleChip}>
            <input type="radio" name="plan" checked={value === "custom" ? planCustom : !planCustom && values.plan === value}
              onChange={() => {
                save("plan", value === "custom" ? values.allowance : value);
              }} /><span>{label}</span>
          </label>)}
      </div>
      {planCustom ? <NumberSetting label="ساعة-نواة شهريًا" value={values.allowance} min={0} disabled={pending}
        valid={value => Number.isFinite(value) && value >= 0} save={value => save("plan", value)} suffix="ساعة-نواة / شهر" />
        : <small className={s.settingHint}>ساعة-نواة شهريًا. هاتف بأربع أنوية يستهلك 4 كل ساعة.</small>}
    </fieldset>
  </div>;
}

function NumberSetting({ label, value, min, max, valid, save, disabled, suffix }: {
  label: string; value: number; min: number; max?: number; valid: (value: number) => boolean;
  save: (value: number) => void; disabled: boolean; suffix: string;
}) {
  const [draft, setDraft] = useState(String(value));
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => { setDraft(String(value)); }, [value, disabled]);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  function schedule(text: string) {
    if (timer.current) clearTimeout(timer.current);
    if (!text.trim() || !valid(Number(text)) || Number(text) === value) return;
    timer.current = setTimeout(() => save(Number(text)), 500);
  }
  return <label className={s.idleCustom}>
    <input type="number" aria-label={label} min={min} max={max} step={max ? 1 : "any"} value={draft}
      disabled={disabled} onChange={event => {
        if (timer.current) clearTimeout(timer.current);
        setDraft(event.target.value);
      }} onBlur={() => schedule(draft)}
      onKeyDown={event => { if (event.key === "Enter") { event.preventDefault(); schedule(draft); } }} />
    <span>{suffix}</span>
  </label>;
}
