import s from "@/components/marketing/hero-phone.module.css";

const APPS = ["الاستوديو", "الرسائل", "الصور", "التقويم", "الملفات", "الساعة", "الملاحظات", "الإعدادات"];
const LOG = [["نقر", "الاستوديو"], ["كتابة", "qa@test.dev"], ["نقر", "تسجيل الدخول"], ["لقطة شاشة", "حُفظت"], ["تحقق", '"تم تسجيل الدخول"']];

/** Decorative Android test run. All motion shares one 12-second CSS timeline. */
export function HeroPhone() {
  return <div className={s.stage} role="img" aria-label="وكيل ذكاء اصطناعي يفتح الاستوديو على هاتف Pixel 8 سحابي، ويكتب qa@test.dev، ويسجّل الدخول، ويحفظ لقطة شاشة، ويتحقق من ظهور «تم تسجيل الدخول»، ثم يعود إلى الشاشة الرئيسية.">
    <div className={s.phone} aria-hidden="true">
      <span className={s.btnPower} /><span className={s.btnVol} />
      <div className={s.screen}>
        <div className={s.status}><span>9:41</span><span className={s.icons}>
          <svg viewBox="0 0 16 12"><path d="M1 3.5Q8-2 15 3.5M3.5 6Q8 2.5 12.5 6M6 8.5Q8 7 10 8.5" /><circle cx="8" cy="11" r=".7" /></svg>
          <svg viewBox="0 0 12 12"><path d="M1 11V9M4 11V6M7 11V3M10 11V1" /></svg>
          <span className={s.battery} />
        </span></div>
        <div className={`${s.view} ${s.home}`}>
          <div className={s.glance}><span>السبت، 7 نوفمبر</span><b>افسح مكانًا<br />للمزيد قليلًا.</b><small><i />18° · غائم جزئيًا</small></div>
          <div className={s.grid}>{APPS.map((name, i) => <div key={name} className={s.appIcon}><span className={`${s.icon} ${s[`icon${i}`]}`}><i /></span><small>{name}</small></div>)}</div>
          <div className={s.dock}>{["الهاتف", "الرسائل", "المتصفح", "الكاميرا"].map((name, i) => <span key={name} className={`${s.icon} ${s[`dock${i}`]}`}><i /></span>)}</div>
          <div className={s.search}><span className={s.searchGlyph} /><span>ابحث في هاتفك</span><i className={s.mic} /></div>
        </div>
        <div className={`${s.view} ${s.app}`}>
          <div className={s.appBar}><span className={s.back}>‹</span><span>الاستوديو</span><span className={s.menu}>⋮</span></div>
          <div className={s.intro}><span className={s.studioMark}>✦</span><h3>مرحبًا بعودتك</h3><p>مساحتك لصنع الأشياء.</p></div>
          <div className={`${s.field} ${s.email}`}><small>البريد الإلكتروني</small><span className={s.typed}>qa@test.dev</span><span className={s.caret} /></div>
          <div className={`${s.field} ${s.password}`}><small>كلمة المرور</small><span className={s.dots}>••••••••</span><span className={s.eye} /></div>
          <span className={s.forgot}>نسيت كلمة المرور؟</span>
          <span className={s.cta}><span className={s.ctaLabel}>تسجيل الدخول <span>←</span></span><span className={s.spinner} /></span>
          <span className={s.secure}><i />مساحة عملك متصلة بأمان</span>
        </div>
        <div className={`${s.view} ${s.done}`}>
          <div className={s.appBar}><span className={s.miniMark}>✦</span><span>الاستوديو</span><span className={s.avatar}>Q</span></div>
          <div className={s.success}><span className={s.check}><svg viewBox="0 0 32 32"><path d="m8 16 5 5 11-11" /></svg></span><h3>تم تسجيل الدخول</h3><p>سعيد برؤيتك يا Alex.</p></div>
          <div className={s.workspace}><span>مساحة عملك</span><b>تقدّم صغير كل يوم.</b><div className={s.projectArt}><i /><i /><i /></div><div className={s.projectMeta}><b>أفكار نهاية الأسبوع</b><small>عُدّل الآن <span>↗</span></small></div></div>
          <div className={s.activity}><span>✓</span><div><b>كل شيء محدّث</b><small>حُفظت كل التغييرات في مساحتك</small></div></div>
        </div>
        <div className={s.flash} />
        <div className={s.shot}><div className={s.shotPreview}><span>✦ الاستوديو</span><b>✓</b><strong>تم تسجيل الدخول</strong><i /><i /></div><small>حُفظت لقطة الشاشة</small></div>
        <div className={s.navbar} /><div className={s.glare} /><span className={s.camera}><i /></span>
        <div className={s.cursor}>
          <span className={s.ripple} />
          <svg width="18" height="22" viewBox="0 0 18 22"><path d="M1 1l15 9.5-6.6 1.4 3.9 7.6-3 1.5-3.9-7.6L1 18z" /></svg>
          <span className={s.tag}>وكيل</span>
        </div>
      </div>
    </div>
    <div className={s.agentPanel} aria-hidden="true">
      <span className={s.liveDot} /><b className={s.agentName}>وكيل</b>
      <ol className={s.log}>{LOG.map(([verb, arg], i) => <li key={i} className={s[`l${i + 1}`]}><span className={s.stepStatus} /><b>{verb}</b><span>{arg}</span></li>)}</ol>
      <span className={s.count}><span className={s.running}>جارٍ التشغيل</span><span className={s.complete}>نجح</span></span>
      <span className={s.progress} />
    </div>
  </div>;
}
