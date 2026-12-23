import s from "@/components/console.module.css";

export function Stage() {
  return (
    <div className={s.stage}>
      <span className={s.lab}>شاشة مثال</span>
      <div className={s.phone}>
        <div className={s.notch} />
        <div className={s.phoneScr}>
          <div className={s.sb}>
            <span>9:41</span>
            <span>5G ▮▮▮</span>
          </div>
          <div className={s.clk}>
            <div className={s.clkT}>9:41</div>
          </div>
          <div className={s.grid4}>
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
      </div>
      <div className={s.controls}>
        <button className={s.ctl} disabled title="عناصر التحكم في الشاشة غير متاحة بعد" aria-describedby="screen-controls-note" aria-label="الرئيسية">⌂</button>
        <button className={s.ctl} disabled title="عناصر التحكم في الشاشة غير متاحة بعد" aria-describedby="screen-controls-note" aria-label="رجوع">←</button>
        <button className={s.ctl} disabled title="عناصر التحكم في الشاشة غير متاحة بعد" aria-describedby="screen-controls-note" aria-label="تدوير">⟳</button>
        <button className={s.ctl} disabled title="عناصر التحكم في الشاشة غير متاحة بعد" aria-describedby="screen-controls-note" aria-label="حفظ لقطة الشاشة">⤓</button>
      </div>
      <div className={s.takeover} id="screen-controls-note">
        عناصر التحكم في الشاشة غير متاحة بعد.
      </div>
    </div>
  );
}
