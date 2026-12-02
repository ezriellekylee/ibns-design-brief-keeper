import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useCatalog, useOrders } from "@/store";
import { Guard, PageHeader, DataTable } from "@/components/admin/ui";
import { Price } from "@/components/shop/Price";
import { bestSellers } from "@/lib/selectors";
import { formatNumber } from "@/lib/format";
import { useLang } from "@/hooks/use-shop";
import type { Product } from "@/types";

export const Route = createFileRoute("/admin/analytics")({ component: () => <Guard module="analytics"><Analytics /></Guard> });

function Analytics() {
  const { t } = useTranslation();
  const lang = useLang();
  const orders = useOrders((s) => s.orders);
  const products = useCatalog((s) => s.products);
  const [days, setDays] = useState(30);
  const data = useMemo(() => {
    const since = Date.now() - days * 86400000;
    const inRange = orders.filter((o) => new Date(o.createdAt).getTime() >= since && o.status !== "cancelled");
    const units = inRange.reduce((s, o) => s + o.lines.reduce((a, l) => a + l.qty, 0), 0);
    const revenue = inRange.filter((o) => o.status !== "refunded").reduce((s, o) => s + o.total, 0);
    const byDay = new Map<string, number>();
    for (let i = days - 1; i >= 0; i--) byDay.set(new Date(Date.now() - i * 86400000).toISOString().slice(0, 10), 0);
    for (const o of inRange) { const k = o.createdAt.slice(0, 10); if (byDay.has(k)) byDay.set(k, (byDay.get(k) ?? 0) + 1); }
    return { count: inRange.length, units, revenue, aov: inRange.length ? revenue / inRange.length : 0, series: [...byDay].map(([d, n]) => ({ d: d.slice(5), n })) };
  }, [orders, days]);
  const ranked = bestSellers(products);
  const ageDays = (p: Product) => Math.max(1, (Date.now() - new Date(p.createdAt).getTime()) / 86400000);
  const Tile = ({ k, children }: { k: string; children: React.ReactNode }) => <div className="card-flat p-4"><p className="text-sm text-ink-600">{k}</p><p className="font-display text-2xl font-extrabold">{children}</p></div>;
  return (
    <div className="space-y-6">
      <PageHeader title={t("admin.analytics")} module="analytics" actions={
        <label className="flex items-center gap-2 text-sm"><span>{t("analytics.range")}</span><select className="field w-auto" value={days} onChange={(e) => setDays(Number(e.target.value))}>{[7, 30, 90, 365].map((d) => <option key={d} value={d}>{t("analytics.lastDays", { n: d })}</option>)}</select></label>
      } />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Tile k={t("analytics.orders")}>{formatNumber(data.count, lang)}</Tile>
        <Tile k={t("analytics.units")}>{formatNumber(data.units, lang)}</Tile>
        <Tile k={t("analytics.revenue")}><Price amount={data.revenue} /></Tile>
        <Tile k={t("analytics.aov")}><Price amount={data.aov} /></Tile>
      </div>
      <section className="card-flat p-4">
        <h2 className="mb-3 font-bold">{t("analytics.volume")}</h2>
        <div className="h-64" dir="ltr">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data.series}><CartesianGrid stroke="var(--color-ink-200)" /><XAxis dataKey="d" fontSize={11} /><YAxis allowDecimals={false} fontSize={11} /><Tooltip /><Line type="monotone" dataKey="n" name={t("analytics.orders")} stroke="var(--color-brand-500)" strokeWidth={2} dot={false} /></LineChart>
          </ResponsiveContainer>
        </div>
      </section>
      <section>
        <h2 className="mb-3 font-bold">{t("analytics.ranking")}</h2>
        <DataTable<Product> rows={ranked} rowKey={(p) => p.id} empty={t("admin.empty")} cols={[
          { key: "r", label: "#", cell: (p) => ranked.indexOf(p) + 1 <= 10 ? <span className="badge-rank"><span>#{ranked.indexOf(p) + 1}</span></span> : ranked.indexOf(p) + 1 },
          { key: "n", label: t("admin.name"), cell: (p) => p.name[lang] },
          { key: "u", label: t("analytics.units"), cell: (p) => formatNumber(p.unitsSold, lang) },
          { key: "v", label: t("analytics.velocity"), cell: (p) => formatNumber(Number((p.unitsSold / ageDays(p)).toFixed(2)), lang) },
          { key: "ra", label: t("reviews.rating"), cell: (p) => `${p.ratingAvg} (${p.ratingCount})` },
        ]} />
      </section>
    </div>
  );
}
