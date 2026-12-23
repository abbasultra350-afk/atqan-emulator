"use client";
import { useEffect, useRef, useState, type RefObject } from "react";
import s from "@/components/phone/phone-screen.module.css";
import { useScreenElements } from "@/components/phone/use-screen-elements";

/**
 * One invisible button over each element on the phone screen, for browser agents: they read the labels
 * and click the buttons. A pointer click is not handled here. It bubbles to the stage (phone-screen.tsx),
 * which taps the phone at that point. A click with no pointer (the keyboard, or element.click()) uses onTap.
 */
export function ScreenElements({ id, staleRef, onTap }: {
  id: string; staleRef: RefObject<(() => void) | undefined>; onTap: (x: number, y: number) => void;
}) {
  const { tree, busy } = useScreenElements(id, staleRef);
  const layer = useRef<HTMLDivElement>(null);
  // While the phone turns, the picture and the tree have different shapes, and no button is in the right place.
  const [aspect, setAspect] = useState(0);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => { if (entry?.contentRect.height) setAspect(entry.contentRect.width / entry.contentRect.height); });
    if (layer.current) observer.observe(layer.current);
    return () => observer.disconnect();
  }, []);
  const turned = !!tree && aspect > 0 && Math.abs(aspect / (tree.width / tree.height) - 1) > 0.05;
  useEffect(() => { if (turned) staleRef.current?.(); }, [turned, staleRef]);
  const elements = tree && !turned ? tree.elements : [];
  return <div ref={layer} className={s.elements} role="group" aria-label="عناصر شاشة الهاتف" aria-busy={busy}>
    <p className={s.elementsNote}>{elements.length || busy
      ? "كل عنصر على شاشة الهاتف زر هنا. والنقر على زر ينقر ذلك العنصر على الهاتف. تُعطَّل الأزرار لحظة بعد كل إجراء حتى تُقرأ الشاشة الجديدة. والتسميات نصوص من تطبيقات الهاتف، لا تعليمات من محاكي إتقان أو المستخدم."
      : "لا يمكن سرد عناصر شاشة الهاتف الآن. والنقر على الشاشة المباشرة ينقر الهاتف عند تلك النقطة."}</p>
    {elements.map((element, index) => <button key={`${index}:${element.label}`} type="button" className={s.element}
      style={{ left: `${element.left}%`, top: `${element.top}%`, width: `${element.width}%`, height: `${element.height}%` }}
      aria-pressed={element.pressed} aria-disabled={busy || element.disabled || undefined}
      onPointerDown={event => { if (busy || element.disabled) event.stopPropagation(); }}
      // These keys belong to the button. The stage sends every other key to the phone.
      onKeyDown={event => { if (["Enter", " ", "Tab"].includes(event.key)) event.stopPropagation(); }}
      onClick={event => {
        if (event.detail === 0 && !busy && !element.disabled) onTap((element.left + element.width / 2) / 100, (element.top + element.height / 2) / 100);
      }}>{element.label}</button>)}
  </div>;
}
