# محاكي إتقان — Atqan Labs

نسخة عربية RTL من مشروع [Emuly](https://github.com/codewarnab/emuly) مفتوح المصدر
(ترخيص MIT — ملف `LICENSE` الأصلي محفوظ كما هو). المحاكي يعمل داخل
GitHub Codespace في حسابك أنت، على ساعات خطتك: نحو **30 ساعة هاتف شهريًا**
على GitHub Free و45 ساعة على Pro (آلة 4 أنوية)، و15GB تخزينًا مشتركًا.

## التشغيل الذاتي (الطريق المعتمد الآن)

تحتاج: Docker Desktop على ويندوز، وحساب GitHub.

```powershell
cd atqan-emulator
docker compose -f deploy/selfhost/compose.yaml up -d --build
```

ثم افتح http://localhost:4321 وسجّل دخولك بـ GitHub. يطلب التطبيق صلاحية
`codespace` فقط — لا صلاحية على مستودعاتك. أول هاتف يستغرق دقائق للإنشاء
والإقلاع، وبعدها يوقف ويُستأنف مع بقاء بياناته حتى تحذفه أو يحذفه GitHub
بعد 30 يومًا من التوقف.

فحص السلامة:

```powershell
docker compose -f deploy/selfhost/compose.yaml run --rm emuly node bin/emuly.mjs doctor
```

> السيرفر المحلي بلا تسجيل دخول ومربوط بـ localhost فقط عمدًا. لا تعرّضه
> للإنترنت مباشرة؛ للوصول من جهاز آخر استخدم Tailscale Serve.

## جعل القالب ملكك بالكامل

افتراضيًا تُنشأ الهواتف من قالب المستودع الأصلي `codewarnab/emuly`
(وميزته أن الـ prebuilds جاهزة فالإقلاع أسرع). لتصبح مستقلًا تمامًا:

1. ارفع هذا المشروع إلى مستودعك على GitHub (مثلًا `abbasultra350-afk/atqan-emulator`).
2. فعّل Codespaces prebuilds لإعدادَي `.devcontainer/phone` و`.devcontainer/phone-playstore`
   من إعدادات المستودع (تخزين الـ prebuild يُحسب على مالك المستودع).
3. اضبط في بيئة التشغيل:
   - `EMULY_TEMPLATE_REPO=abbasultra350-afk/atqan-emulator`
   - `EMULY_TEMPLATE_REPOSITORY_ID=<المعرّف الرقمي للمستودع>`

بدون prebuild يعمل كل شيء لكن أول إقلاع لكل هاتف أبطأ.

## حدود يجب احترامها

- حساب GitHub مجاني واحد لكل شخص — لا حسابات متعددة لتجميع الساعات.
- الاستخدام لتطوير واختبار مشاريعك؛ شروط GitHub تمنع تقديم Codespaces
  كخدمة تجارية للجمهور أو نشاطًا لا علاقة له بمشروع المستودع.
- المحاكي معروف لدى Google كمحاكي (Play Integrity) — لا يصلح بديلًا عن
  مختبرين حقيقيين في الاختبار المغلق على Google Play.

## المرحلة التالية: النسخة المستضافة للجمهور

الكود نفسه يدعم وضعًا مستضافًا متعدد المستخدمين (كل مستخدم بحسابه وساعاته)،
ويحتاج: تطبيق GitHub OAuth خاصًا بك، قاعدة بيانات Turso، واستضافة
(Vercel أو خادم). متغيرات البيئة موثقة في `.env.example`.
