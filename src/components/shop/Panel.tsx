import * as D from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import { useLang } from "@/hooks/use-shop";

type Side = "start" | "end" | "bottom";
/** Drawer / bottom sheet with focus trap + Esc (Radix). Start/end follow reading direction. */
export function Panel({ open, onOpenChange, side, title, children, className, width = "w-[86vw] max-w-sm", footer }: {
  open: boolean; onOpenChange: (o: boolean) => void; side: Side; title: string; children: ReactNode; className?: string; width?: string; footer?: ReactNode;
}) {
  const { t } = useTranslation();
  const lang = useLang();
  const physical = side === "bottom" ? "bottom" : (side === "start") === (lang === "ar") ? "right" : "left";
  const pos = {
    bottom: "inset-x-0 bottom-0 max-h-[92dvh] rounded-t-lg animate-slide-up shadow-sheet",
    left: `inset-y-0 left-0 h-full ${width} data-[state=open]:animate-in data-[state=open]:slide-in-from-left`,
    right: `inset-y-0 right-0 h-full ${width} data-[state=open]:animate-in data-[state=open]:slide-in-from-right`,
  }[physical];
  return (
    <D.Root open={open} onOpenChange={onOpenChange}>
      <D.Portal>
        <D.Overlay className="fixed inset-0 z-50 bg-ink-900/40 data-[state=open]:animate-fade-in" />
        <D.Content dir={lang === "ar" ? "rtl" : "ltr"} aria-describedby={undefined} className={cn("fixed z-50 flex flex-col bg-white outline-hidden", pos, className)}>
          <div className="flex min-h-14 items-center justify-between gap-2 border-b border-ink-200 px-4">
            <D.Title className="font-display text-lg font-extrabold">{title}</D.Title>
            <D.Close className="btn-ghost" aria-label={t("common.close")}><X className="size-5" /></D.Close>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
          {footer && <div className="border-t border-ink-200 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">{footer}</div>}
        </D.Content>
      </D.Portal>
    </D.Root>
  );
}
