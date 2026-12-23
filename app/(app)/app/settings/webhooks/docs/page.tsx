import Link from "next/link";
import s from "../../../../../../components/console.module.css";

const node = `import { createHmac, timingSafeEqual } from "node:crypto";
function verify(secret, rawBody, header) {
  const m = /^t=(\\d+),v1=([a-f0-9]{64})$/.exec(header ?? "");
  if (!m || Math.abs(Date.now() / 1000 - Number(m[1])) > 300) return false;
  const expected = createHmac("sha256", secret)
    .update(m[1] + ".").update(rawBody).digest();
  return timingSafeEqual(expected, Buffer.from(m[2], "hex"));
}
// rawBody is the original Buffer, before JSON parsing.
// verify(process.env.WEBHOOK_SECRET, rawBody, req.headers["emuly-signature"])
`;
const python = `import hashlib, hmac, re, time
def verify(secret, raw_body, header):
    m = re.fullmatch(r"t=(\\d+),v1=([a-f0-9]{64})", header or "")
    if not m or abs(time.time() - int(m[1])) > 300:
        return False
    message = m[1].encode() + b"." + raw_body
    expected = hmac.new(secret.encode(), message, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, m[2])
# raw_body is the original bytes, before JSON parsing.
# verify(os.environ["WEBHOOK_SECRET"], raw_body, headers["emuly-signature"])
`;

export default function WebhookDocs() {
  return <div className={s.webhookDocs}>
    <p><Link href="/app/settings/webhooks">عودة إلى Webhooks</Link></p>
    <h1>تسليمات Webhook</h1>
    <p>سجّل نقطة نهاية HTTPS في الإعدادات ← Webhooks. انسخ سرّ التوقيع عند ظهوره واحفظه في مكان خاص.</p>
    <p>كل حدث JSON يحتوي على <code>id</code> و<code>type</code> و<code>version: 1</code> و<code>created_at</code> و<code>data</code>.
      بيانات الهاتف تشمل فقط معرّفه واسم Codespace وحالته وآلته. ولا تشمل الحمولات بيانات الاعتماد أو روابط البث.</p>
    <p>الترويسات: <code>emuly-signature: t=&lt;unix&gt;,v1=&lt;hex HMAC-SHA256&gt;</code> و<code>emuly-event</code> و<code>emuly-delivery</code>.
      يغطي التوقيع الطابع الزمني ونقطة ونص الطلب الدقيق. لا تتحقق أبدًا من JSON أُعيد ترميزه.</p>
    <h2>التحقق في Node</h2><pre><code>{node}</code></pre>
    <h2>التحقق في Python</h2><pre><code>{python}</code></pre>
    <p>ارفض التواقيع الفاشلة والطوابع الزمنية خارج خمس دقائق. وبعد التحقق، امنع التكرار باستخدام <code>id</code> حدث JSON.
      تحتفظ إعادة الإرسال بمعرّف الحدث نفسه لكن بمعرّف تسليم جديد. عالج كل حدث مرة واحدة، ثم أعد استجابة 2xx.</p>
    <p>يرسل المُستطلِع الأحداث المنتظرة كل 60 ثانية. وتنتهي مهلة الطلب بعد 10 ثوانٍ، بما فيها بحث DNS.
      بعد الفشل الأول، تنتظر المحاولات دقيقة و5 دقائق و30 دقيقة وساعتين و6 ساعات. والفشل السادس نهائي.
      التسليم مرة واحدة على الأقل. وقد يؤدي تعطل بعد الاستلام إلى تسليم آخر.</p>
    <p>تُعطَّل نقاط النهاية بعد ثلاثة أيام من الفشل المتواصل. وتُظهر وحدة التحكم تنبيهًا. أصلح المستقبِل واختر «إعادة التفعيل».
      تدوير السرّ يستبدله فورًا، بما في ذلك للتسليمات المنتظرة.</p>
    <p>لا يُسمح إلا بعناوين HTTPS العامة. وكل إرسال يفحص جميع إجابات DNS ويثبّت عنوانًا تم التحقق منه.
      وتفشل عمليات إعادة التوجيه. ويعمل HTTP على localhost فقط عندما يستخدم EMULY_BASE_URL نفسه localhost.</p>
    <h2>API</h2>
    <p>تستخدم واجهة API جلسة محاكي إتقان الخاصة بك. ويجب أن تأتي تعديلات المتصفح من المصدر نفسه. ولا تُخزَّن الاستجابات مؤقتًا أبدًا.</p>
    <pre><code>{`GET /v1/webhooks
POST /v1/webhooks { "url": "https://example.com/hook", "events": "*" }
PATCH /v1/webhooks/{id} { "url": "https://example.com/new", "events": ["phone.stopped"], "enabled": true }
PATCH /v1/webhooks/{id} { "roll_secret": true }
DELETE /v1/webhooks/{id}
POST /v1/webhooks/{id}/test
GET /v1/webhooks/{id}/deliveries
POST /v1/webhooks/{id}/deliveries/{deliveryId}/resend`}</code></pre>
    <p>يُعيد الإنشاء والتدوير <code>secret</code> مرة واحدة. ولا تُعيد استجابات القائمة والتسليم الأسرار أبدًا.
      وينتظر الاختبار نقطة النهاية المختارة فقط، بغض النظر عن اختيارها للأحداث.</p>
  </div>;
}
