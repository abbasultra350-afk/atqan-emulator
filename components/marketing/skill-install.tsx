"use client";
import { useEffect, useState } from "react";
import { Dialog } from "@/components/ui/dialog";
import { CopyButton } from "@/components/ui/copy-button";
import { SKILL_AGENTS, skillInstallPrompt } from "../../lib/skill-install-prompt";
import s from "./skill-install.module.css";

/** A quiet link next to the hero note. It opens a dialog (a bottom drawer on phones) with a prompt
    that installs the skill only. A short, animated chat shows what happens after the paste. */
const logo = (f: string) => `/agents/${f.includes(".") ? f : `${f}.svg`}`;
// The chat replays with a different agent each time, so it is clear the prompt is not for one agent only.
const SHOWN = ["Claude Code", "Codex", "Grok Build (formerly Cursor)", "Antigravity", "GitHub Copilot"].map(n => SKILL_AGENTS.find(a => a.name === n)!);
const CYCLE_MS = 7000;

function Logo({ agent, size }: { agent: (typeof SKILL_AGENTS)[number]; size: number }) {
  return <>
    <img src={logo(agent.light)} alt="" className={s.onLight} width={size} height={size} />
    <img src={logo(agent.dark)} alt="" className={s.onDark} width={size} height={size} />
  </>;
}

export function SkillInstall({ base }: { base?: string }) {
  const [open, setOpen] = useState(false);
  // The self-host landing page is partially prerendered, so the base prop can carry the
  // build-time URL when EMULY_BASE_URL is set at runtime. The dialog only opens from a
  // click, so the copy resolves from the origin actually being browsed. Hosted keeps
  // the server prop (undefined -> the hosted default) unchanged.
  const selfHost = process.env.EMULY_SELF_HOST === "1";
  const promptBase = selfHost && typeof window !== "undefined" ? window.location.origin : base;
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!open || !auto) return;
    const t = setInterval(() => setI(n => (n + 1) % SHOWN.length), CYCLE_MS);
    return () => clearInterval(t);
  }, [open, auto]);
  const agent = SHOWN[i];

  return <>
    <button type="button" className={s.link} onClick={() => setOpen(true)}>المهارة فقط؟</button>
    {open && <Dialog title="تثبيت مهارة محاكي إتقان" close={() => setOpen(false)} className={s.sheet} drawer>
      <div className={s.body}>

        <figure className={s.window} aria-label="ما يحدث بعد لصق الأمر">
          <figcaption className={s.bar}>
            <span className={s.dots} aria-hidden="true"><i /><i /><i /></span>
            <span className={s.tabs} role="tablist" aria-label="الوكيل">
              {SHOWN.map((a, n) => <button key={a.name} type="button" role="tab" aria-selected={n === i} aria-label={a.name} title={a.name}
                className={s.tab} data-on={n === i || undefined} onClick={() => { setI(n); setAuto(false); }}>
                <Logo agent={a} size={14} />
                {n === i && <span>{a.name}</span>}
              </button>)}
            </span>
            <span className={s.barSide}>+{SKILL_AGENTS.length - SHOWN.length} أخرى</span>
          </figcaption>

          <div className={s.chat} key={agent.name}>
            <div className={`${s.msg} ${s.me}`}>
              <div className={s.bubble}>
                <span className={s.pasted}>أمر ملصوق</span>
                ثبّت مهارة <b>emuly-playbook</b> لمحاكي إتقان…
              </div>
            </div>

            <div className={`${s.msg} ${s.agent} ${s.m2}`}>
              <span className={s.typing} aria-hidden="true"><i /><i /><i /></span>
              <div className={s.bubble}>
                وجدت <code>{agent.path}</code>. أثبّت <b>emuly-playbook</b> هناك؟
              </div>
            </div>

            <div className={`${s.msg} ${s.me} ${s.m3}`}>
              <div className={s.bubble}>نعم</div>
            </div>

            <div className={`${s.msg} ${s.agent} ${s.m4}`}>
              <span className={s.typing} aria-hidden="true"><i /><i /><i /></span>
              <div className={`${s.bubble} ${s.ok}`}>
                <span className={s.check} aria-hidden="true">
                  <svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m3.5 8.5 3 3 6-7" /></svg>
                </span>
                ثُبّتت المهارة. اطلب مني تشغيل هاتف.
              </div>
            </div>
          </div>
        </figure>

        <div className={s.foot}>
          <CopyButton text={skillInstallPrompt(promptBase)} label="انسخ أمر التثبيت" toast="نُسخ أمر التثبيت. الصقه في وكيل البرمجة لديك" className={s.copyBtn} />
          <span className={s.fine}>يعمل مع {SKILL_AGENTS.length} وكيل برمجة، لا هؤلاء فقط</span>
        </div>
      </div>
    </Dialog>}
  </>;
}
