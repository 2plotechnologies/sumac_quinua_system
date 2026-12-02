import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Plus, Trash2, Pencil } from "lucide-react";
import { AppLayout } from "@/components/app-layout";
import { Button } from "@/components/ui/button";
import { initialPlatos, type Insumo, type Plato } from "@/lib/menu-catalog";
import { MENU_UNIT_PRICE } from "@/lib/menu-pricing";

export const Route = createFileRoute("/platos")({
  head: () => ({
    meta: [
      { title: "Platos y Recetas — Sumac Quinua" },
      {
        name: "description",
        content: "Administra las recetas, insumos y costos unitarios del menú del día.",
      },
      { property: "og:title", content: "Platos y Recetas — Sumac Quinua" },
      {
        property: "og:description",
        content: "Administra las recetas, insumos y costos unitarios del menú del día.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PlatosPage,
});

const fmt = (n: number) =>
  `S/ ${n.toLocaleString("es-PE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

function PlatosPage() {
  const [platos, setPlatos] = useState(initialPlatos);
  const [selectedId, setSelectedId] = useState(platos[0].id);
  const selected = platos.find((p) => p.id === selectedId) ?? platos[0];

  const costoUnitario = useMemo(
    () => selected.insumos.reduce((s, i) => s + i.costo, 0),
    [selected],
  );

  const updateInsumo = (id: string, patch: Partial<Insumo>) => {
    setPlatos((prev) =>
      prev.map((p) =>
        p.id === selected.id
          ? { ...p, insumos: p.insumos.map((i) => (i.id === id ? { ...i, ...patch } : i)) }
          : p,
      ),
    );
  };

  const addInsumo = () => {
    setPlatos((prev) =>
      prev.map((p) =>
        p.id === selected.id
          ? {
              ...p,
              insumos: [
                ...p.insumos,
                {
                  id: crypto.randomUUID(),
                  nombre: "Nuevo insumo",
                  cantidad: 0,
                  unidad: "g",
                  costo: 0,
                },
              ],
            }
          : p,
      ),
    );
  };

  const removeInsumo = (id: string) => {
    setPlatos((prev) =>
      prev.map((p) =>
        p.id === selected.id ? { ...p, insumos: p.insumos.filter((i) => i.id !== id) } : p,
      ),
    );
  };

  return (
    <AppLayout
      title="Platos y Recetas"
      actions={
        <Button type="button" className="gap-1.5">
          <Plus /> Nuevo Plato
        </Button>
      }
    >
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-4">
          <div className="bg-card rounded-lg ring-1 ring-black/5 overflow-hidden">
            <div className="px-4 py-3 border-b border-border bg-surface text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Menú ({platos.length})
            </div>
            <ul className="divide-y divide-border">
              {platos.map((p) => {
                const cu = p.insumos.reduce((s, i) => s + i.costo, 0);
                const active = p.id === selectedId;
                return (
                  <li key={p.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(p.id)}
                      className={
                        "w-full text-left px-4 py-3 flex items-center justify-between transition-colors " +
                        (active ? "bg-brand-light" : "hover:bg-muted")
                      }
                    >
                      <div>
                        <p className={"text-sm font-medium " + (active ? "text-brand" : "")}>
                          {p.nombre}
                        </p>
                        <p className="text-xs text-muted-foreground">{p.categoria}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{fmt(cu)}</p>
                        <p className="text-[11px] text-muted-foreground">costo unitario</p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="col-span-8 space-y-6">
          <div className="bg-card rounded-lg ring-1 ring-black/5 p-6">
            <div className="flex items-start justify-between mb-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1">
                  Plato
                </p>
                <h2 className="text-xl font-semibold">{selected.nombre}</h2>
                <p className="text-sm text-muted-foreground">{selected.categoria}</p>
              </div>
              <div className="flex gap-2">
                <Button type="button" variant="outline" size="sm">
                  <Pencil /> Editar
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-md border border-border p-4 bg-surface">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1">
                  Costo Unitario (auto)
                </p>
                <p className="text-2xl font-semibold">{fmt(costoUnitario)}</p>
              </div>
              <div className="rounded-md border border-brand/30 p-4 bg-brand-light">
                <p className="text-xs font-medium uppercase tracking-wider text-brand mb-1">
                  Precio fijo del menú
                </p>
                <p className="text-2xl font-semibold text-brand">{fmt(MENU_UNIT_PRICE)}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Incluye sopa, segundo, bebida y postre
                </p>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-lg ring-1 ring-black/5 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
              <h3 className="text-sm font-semibold">Receta — Insumos</h3>
              <Button type="button" variant="outline" size="sm" onClick={addInsumo}>
                <Plus /> Agregar insumo
              </Button>
            </div>
            <table className="w-full text-sm">
              <thead className="bg-surface text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-4 py-2 text-left font-medium">Insumo</th>
                  <th className="px-4 py-2 text-right font-medium">Cantidad</th>
                  <th className="px-4 py-2 text-left font-medium">Unidad</th>
                  <th className="px-4 py-2 text-right font-medium">Costo (S/)</th>
                  <th className="px-4 py-2" />
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {selected.insumos.map((i) => (
                  <tr key={i.id}>
                    <td className="px-4 py-2">
                      <input
                        value={i.nombre}
                        onChange={(e) => updateInsumo(i.id, { nombre: e.target.value })}
                        className="w-full bg-transparent outline-none focus:bg-surface rounded px-2 py-1"
                      />
                    </td>
                    <td className="px-4 py-2 text-right">
                      <input
                        type="number"
                        value={i.cantidad}
                        onChange={(e) =>
                          updateInsumo(i.id, { cantidad: parseFloat(e.target.value) || 0 })
                        }
                        className="w-24 bg-transparent text-right outline-none focus:bg-surface rounded px-2 py-1"
                      />
                    </td>
                    <td className="px-4 py-2">
                      <input
                        value={i.unidad}
                        onChange={(e) => updateInsumo(i.id, { unidad: e.target.value })}
                        className="w-20 bg-transparent outline-none focus:bg-surface rounded px-2 py-1"
                      />
                    </td>
                    <td className="px-4 py-2 text-right">
                      <input
                        type="number"
                        step="0.01"
                        value={i.costo}
                        onChange={(e) =>
                          updateInsumo(i.id, { costo: parseFloat(e.target.value) || 0 })
                        }
                        className="w-24 bg-transparent text-right outline-none focus:bg-surface rounded px-2 py-1"
                      />
                    </td>
                    <td className="px-4 py-2 text-right">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label={`Eliminar ${i.nombre}`}
                        onClick={() => removeInsumo(i.id)}
                      >
                        <Trash2 />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-surface border-t border-border font-semibold">
                <tr>
                  <td className="px-4 py-3" colSpan={3}>
                    Costo unitario calculado
                  </td>
                  <td className="px-4 py-3 text-right text-brand">{fmt(costoUnitario)}</td>
                  <td />
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
