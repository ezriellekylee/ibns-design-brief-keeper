import { Link } from "@tanstack/react-router";
import { ShieldX } from "lucide-react";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { useSession } from "@/store";
import { canSee, isViewOnly, type Module, type StaffRole } from "@/auth/rbac";

export function useStaffRole(): StaffRole {
  return useSession((s) => s.staffRole) ?? "support";
}

export function Forbidden() {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col items-center gap-3 py-16 text-center">
      <ShieldX className="size-12 text-brand-700" />
      <h1 className="h1">403</h1>
      <p className="text-ink-600">{t("admin.forbidden")}</p>
      <Link to="/admin" className="btn-primary">{t("admin.backToDashboard")}</Link>
    </div>
  );
}

/** Route-level RBAC guard: "No Access" modules render a bilingual 403. */
export function Guard({ module, children }: { module: Module; children: ReactNode }) {
  const role = useStaffRole();
  return canSee(role, module) ? <>{children}</> : <Forbidden />;
}

export function PageHeader({ title, module, actions }: { title: string; module?: Module; actions?: ReactNode }) {
  const { t } = useTranslation();
  const role = useStaffRole();
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="font-display text-2xl font-extrabold md:text-3xl">{title}</h1>
        {module && isViewOnly(role, module) && <span className="rounded-sm bg-info/10 px-2 py-0.5 text-xs font-bold text-info">{t("admin.readOnly")}</span>}
      </div>
      {actions}
    </div>
  );
}

export interface Col<T> { key: string; label: string; cell: (row: T) => ReactNode; className?: string }
/** Desktop/tablet table (scrolls horizontally on tablet) → stacked cards on mobile. */
export function DataTable<T>({ rows, cols, rowKey, empty }: { rows: T[]; cols: Col<T>[]; rowKey: (r: T) => string; empty: string }) {
  if (!rows.length) return <p className="card-flat p-8 text-center text-ink-600">{empty}</p>;
  return (
    <>
      <div className="hidden overflow-x-auto rounded border border-ink-200 md:block">
        <table className="w-full min-w-[720px] text-sm">
          <thead className="bg-ink-50 text-start"><tr>{cols.map((c) => <th key={c.key} scope="col" className={`px-3 py-2 text-start font-bold text-ink-700 ${c.className ?? ""}`}>{c.label}</th>)}</tr></thead>
          <tbody className="divide-y divide-ink-200">{rows.map((r) => <tr key={rowKey(r)} className="align-top hover:bg-ink-50">{cols.map((c) => <td key={c.key} className={`px-3 py-2 ${c.className ?? ""}`}>{c.cell(r)}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <ul className="space-y-2 md:hidden">
        {rows.map((r) => (
          <li key={rowKey(r)} className="card-flat space-y-1.5 p-3 text-sm">
            {cols.map((c) => <div key={c.key} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-2"><span className="text-xs font-bold text-ink-500">{c.label}</span><div className="min-w-0">{c.cell(r)}</div></div>)}
          </li>
        ))}
      </ul>
    </>
  );
}

export function Tabs<K extends string>({ tabs, value, onChange }: { tabs: { key: K; label: string }[]; value: K; onChange: (k: K) => void }) {
  return (
    <div role="tablist" className="no-scrollbar mb-4 flex overflow-x-auto border-b border-ink-200"
      onKeyDown={(e) => {
        // Arrow keys move between tabs (mirrored in RTL), Home/End jump to the ends.
        const idx = tabs.findIndex((x) => x.key === value);
        const rtl = document.documentElement.dir === "rtl";
        const step = e.key === "ArrowRight" ? (rtl ? -1 : 1) : e.key === "ArrowLeft" ? (rtl ? 1 : -1) : 0;
        const nextIdx = e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : step ? (idx + step + tabs.length) % tabs.length : -1;
        const next = tabs[nextIdx];
        if (!next) return;
        e.preventDefault();
        const list = e.currentTarget;
        onChange(next.key);
        requestAnimationFrame(() => list.querySelector<HTMLElement>('[aria-selected="true"]')?.focus());
      }}>
      {tabs.map((tb) => (
        <button key={tb.key} role="tab" aria-selected={value === tb.key} tabIndex={value === tb.key ? 0 : -1} onClick={() => onChange(tb.key)} className={`relative min-h-11 whitespace-nowrap px-4 font-semibold ${value === tb.key ? "text-brand-700" : "text-ink-600"}`}>
          {tb.label}{value === tb.key && <span className="absolute inset-x-2 bottom-0 h-[3px] -skew-x-[14deg] bg-brand-gradient" />}
        </button>
      ))}
    </div>
  );
}

export function MoneyInput({ id, value, onChange, readOnly }: { id: string; value: number; onChange: (n: number) => void; readOnly?: boolean }) {
  return (
    <div className="flex items-center rounded border border-ink-300 bg-white" dir="ltr">
      <span className="px-2 text-sm font-semibold text-ink-600">OMR</span>
      <input id={id} type="number" step="0.001" min={0} value={value} readOnly={readOnly} onChange={(e) => onChange(Number(e.target.value))} className="min-h-11 w-full min-w-0 bg-transparent px-2 outline-hidden read-only:bg-ink-50" />
    </div>
  );
}
