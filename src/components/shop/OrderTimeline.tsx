import { useTranslation } from "react-i18next";
import { CheckCircle2, Circle, Truck } from "lucide-react";
import { useLang } from "@/hooks/use-shop";
import { formatDate } from "@/lib/format";
import type { Order } from "@/types";

export function OrderTimeline({ order }: { order: Order }) {
  const { t } = useTranslation();
  const lang = useLang();
  return (
    <ol className="space-y-3" aria-label={t("order.timeline")}>
      {order.timeline.map((e, i) => (
        <li key={i} className="flex gap-3">
          {e.status === "trackingUpdate" ? <Truck className="mt-0.5 size-5 shrink-0 text-info" /> : i === order.timeline.length - 1 ? <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" /> : <Circle className="mt-0.5 size-5 shrink-0 text-ink-400" />}
          <div>
            <p className="font-semibold">{t(`order.${e.status}`)}</p>
            <p className="text-xs text-ink-500">{formatDate(e.at, lang, true)}</p>
            {e.status === "trackingUpdate" && e.note && <p className="text-sm text-ink-600">{t("order.trackingUpdateNote", { status: t(`order.${e.note.split(" · ")[0]}`) })}{e.note.includes(" · ") && <> · <bdi dir="ltr">{e.note.split(" · ")[1]}</bdi></>}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

export function StatusBadge({ status }: { status: Order["status"] }) {
  const { t } = useTranslation();
  const cls = { placed: "bg-warning/10 text-warning", packed: "bg-info/10 text-info", shipped: "bg-info/10 text-info", delivered: "bg-success/10 text-success", cancelled: "bg-ink-100 text-ink-700", refunded: "bg-brand-50 text-brand-700" }[status];
  return <span className={`inline-flex rounded-sm px-2 py-0.5 text-xs font-bold ${cls}`}>{t(`order.${status}`)}</span>;
}
