import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ThemeToggle } from "@/components/shell/theme-toggle";
import { Brand } from "@/components/shell/topbar";
import s from "./article-page.module.css";

export function GuideNav({ index = false, showStart = true }: { index?: boolean; showStart?: boolean }) {
  return <nav className={s.nav} aria-label="الرئيسية">
    <Brand />
    <div>
      {!index && <Link href="/faq">الأسئلة الشائعة</Link>}
      <ThemeToggle />
      {showStart && <Link className={s.start} href="/">ابدأ هاتفًا ضمن ساعات خطتك <ArrowUpRight size={16} /></Link>}
    </div>
  </nav>;
}
