import { createFileRoute } from "@tanstack/react-router";
import { Search, Download } from "lucide-react";
import { AppLayout } from "@/components/app-layout";
import { initialPlatos, defaultMenuSelection } from "@/lib/menu-catalog";
import { MENU_UNIT_PRICE } from "@/lib/menu-pricing";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Resumen de Ventas — Sumac Quinua" },
      {
        name: "description",
        content: "Consulta las ventas, costos y márgenes de los menús del día.",
      },
      { property: "og:title", content: "Resumen de Ventas — Sumac Quinua" },
      {
        property: "og:description",
        content: "Consulta las ventas, costos y márgenes de los menús del día.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ResumenPage,
});

type Row = {
  plato: string;
  costo: number;
  venta: number;
  cantidad: number;
};

const reportCost = Object.values(defaultMenuSelection).reduce((sum, id) => {
  const dish = initialPlatos.find((item) => item.id === id);
  return sum + (dish?.insumos.reduce((dishSum, ingredient) => dishSum + ingredient.costo, 0) ?? 0);
}, 0);

const rows: Row[] = [
  { plato: "Menú del Día", costo: reportCost, venta: MENU_UNIT_PRICE, cantidad: 145 },
];

const fmt = (n: number) =>
  `S/ ${n.toLocaleString("es-PE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

function ResumenPage() {
  const enriched = rows.map((r) => ({
    ...r,
    margen: r.venta - r.costo,
    costoTotal: r.costo * r.cantidad,
    ventaTotal: r.venta * r.cantidad,
    margenTotal: (r.venta - r.costo) * r.cantidad,
  }));

  const totals = enriched.reduce(
    (acc, r) => ({
      cantidad: acc.cantidad + r.cantidad,
      costoTotal: acc.costoTotal + r.costoTotal,
      ventaTotal: acc.ventaTotal + r.ventaTotal,
      margenTotal: acc.margenTotal + r.margenTotal,
    }),
    { cantidad: 0, costoTotal: 0, ventaTotal: 0, margenTotal: 0 },
  );

  return (
    <AppLayout
      title="Resumen de Ventas"
      actions={
        <>
          <div className="flex items-center gap-2">
            <label className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              Desde
            </label>
            <input
              type="date"
              defaultValue="2026-06-01"
              className="text-sm border border-border rounded px-2 py-1 focus:ring-1 focus:ring-brand outline-none bg-surface"
            />
          </div>
          <div className="flex items-center gap-2">
            <label className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              Hasta
            </label>
            <input
              type="date"
              defaultValue="2026-06-22"
              className="text-sm border border-border rounded px-2 py-1 focus:ring-1 focus:ring-brand outline-none bg-surface"
            />
          </div>
          <button
            type="button"
            className="bg-brand text-brand-foreground text-sm font-medium py-2 px-3 flex items-center gap-1.5 rounded-md hover:opacity-90 transition-opacity"
          >
            <Search className="size-4" />
            Filtrar
          </button>
        </>
      }
    >
      <div className="grid grid-cols-3 gap-6 mb-8">
        <KPI label="Total Ventas" value={fmt(totals.ventaTotal)} />
        <KPI label="Margen Total" value={fmt(totals.margenTotal)} accent />
        <KPI label="Menús Vendidos" value={totals.cantidad.toString()} />
      </div>

      <div className="bg-card rounded-lg ring-1 ring-black/5 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="bg-surface border-b border-border">
                <th className="px-4 py-3 font-medium text-muted-foreground">Producto</th>
                <th className="px-4 py-3 font-medium text-muted-foreground text-right">
                  Costo Unit.
                </th>
                <th className="px-4 py-3 font-medium text-muted-foreground text-right">
                  Valor Venta
                </th>
                <th className="px-4 py-3 font-medium text-muted-foreground text-right">
                  Margen Cont.
                </th>
                <th className="px-4 py-3 font-medium text-muted-foreground text-center">Cant.</th>
                <th className="px-4 py-3 font-medium text-muted-foreground text-right">
                  Costo Total
                </th>
                <th className="px-4 py-3 font-medium text-muted-foreground text-right">
                  Total Venta
                </th>
                <th className="px-4 py-3 font-medium text-muted-foreground text-right">
                  Margen Total
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {enriched.map((r) => (
                <tr key={r.plato}>
                  <td className="px-4 py-3.5 font-medium">{r.plato}</td>
                  <td className="px-4 py-3.5 text-right text-muted-foreground">{fmt(r.costo)}</td>
                  <td className="px-4 py-3.5 text-right text-muted-foreground">{fmt(r.venta)}</td>
                  <td className="px-4 py-3.5 text-right text-success font-medium">
                    {fmt(r.margen)}
                  </td>
                  <td className="px-4 py-3.5 text-center text-muted-foreground">{r.cantidad}</td>
                  <td className="px-4 py-3.5 text-right text-muted-foreground">
                    {fmt(r.costoTotal)}
                  </td>
                  <td className="px-4 py-3.5 text-right font-medium">{fmt(r.ventaTotal)}</td>
                  <td className="px-4 py-3.5 text-right text-brand font-medium">
                    {fmt(r.margenTotal)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-surface border-t border-border">
              <tr className="font-semibold">
                <td className="px-4 py-4">TOTALES</td>
                <td colSpan={3} />
                <td className="px-4 py-4 text-center">{totals.cantidad}</td>
                <td className="px-4 py-4 text-right">{fmt(totals.costoTotal)}</td>
                <td className="px-4 py-4 text-right">{fmt(totals.ventaTotal)}</td>
                <td className="px-4 py-4 text-right text-brand">{fmt(totals.margenTotal)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      <div className="mt-8 flex justify-end">
        <button
          type="button"
          className="text-sm font-medium text-muted-foreground flex items-center gap-2 hover:text-foreground transition-colors py-2 px-4 rounded-md border border-border bg-card"
        >
          <Download className="size-4" />
          Descargar Reporte (PDF)
        </button>
      </div>
    </AppLayout>
  );
}

function KPI({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="bg-card p-5 rounded-lg ring-1 ring-black/5 shadow-[0_2px_4px_rgba(0,0,0,0.02)]">
      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
        {label}
      </p>
      <p className={`text-2xl font-semibold ${accent ? "text-brand" : ""}`}>{value}</p>
    </div>
  );
}
