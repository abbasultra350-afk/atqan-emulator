import { CopyButton } from "@/components/ui/copy-button";
import { NewPhone } from "@/components/phone/phone-mutations";
import { AGENT_PROMPT } from "@/lib/agent-prompt-text";
import type { Usage } from "@/lib/data/usage";
import s from "@/components/console.module.css";

/** First visit: two clear ways to get a phone. */
export function EmptyPhones({ usage }: { usage: Usage }) {
  return <section className={s.emptyPhones} aria-labelledby="empty-title">
    <div className={s.emptyPhonesArt} aria-hidden="true"><i /><i /><i /></div>
    <h2 id="empty-title">احصل على هاتفك الأول</h2>
    <p>هاتف Android في حساب GitHub الخاص بك. جاهز خلال نحو 5 دقائق.</p>
    <div className={s.emptyActions}>
      <NewPhone usage={usage} />
      <span className={s.emptyOr}>أو دع وكيلك يقوم بذلك</span>
      <CopyButton text={AGENT_PROMPT} label="نسخ الأمر" prepareSetupPrompt />
    </div>
  </section>;
}
