"use client";
import { useEffect, useRef } from "react";
import { dismissAutoStops } from "@/app/actions/settings";
import { useToast } from "@/components/ui/ui-provider";

export function AutoStopNotice({ notices }: { notices: { id: number; message: string }[] }) {
  const shown = useRef(new Set<number>());
  const notify = useToast();
  useEffect(() => {
    const unread = notices.filter(notice => !shown.current.has(notice.id));
    if (!unread.length) return;
    unread.forEach(notice => shown.current.add(notice.id));
    notify(`طُلب الإيقاف التلقائي لـ ${unread.length} هاتف مع بقاء نحو 30 دقيقة من الساعات المقدّرة. ستحتفظ بها مساحات Codespaces الخاصة بك.`);
    void dismissAutoStops(unread.map(notice => notice.id)).catch(() => {
      // Keep the events unread so the next page load can show them again.
    });
  }, [notices, notify]);
  return null;
}
