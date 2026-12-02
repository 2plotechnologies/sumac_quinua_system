import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Minus, Plus, Receipt, X, PackageCheck, Trash2 } from "lucide-react";
import { AppLayout } from "@/components/app-layout";
import { Button } from "@/components/ui/button";
import {
  defaultMenuSelection,
  initialPlatos,
  menuCourses,
  type MenuCourse,
} from "@/lib/menu-catalog";
import {
  calculateMultiMenuSaleTotal,
  calculateSaleTotal,
  MENU_UNIT_PRICE,
  TAKEOUT_CONTAINER_UNIT_PRICE,
} from "@/lib/menu-pricing";

export const Route = createFileRoute("/ventas")({
  head: () => ({
    meta: [
      { title: "Ventas — Menú del Día | Sumac Quinua" },
      {
        name: "description",
        content: "Registra menús del día a S/10, agrega envases para llevar y emite tickets.",
      },
      { property: "og:title", content: "Ventas — Menú del Día | Sumac Quinua" },
      {
        property: "og:description",
        content: "Registra menús del día a S/10, agrega envases para llevar y emite tickets.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: VentasPage,
});

const mesas = [
  { id: "1", numero: 1, desc: "Ventana" },
  { id: "2", numero: 2, desc: "Ventana" },
  { id: "3", numero: 3, desc: "Centro" },
  { id: "4", numero: 4, desc: "Centro" },
  { id: "5", numero: 5, desc: "Terraza" },
  { id: "6", numero: 6, desc: "Terraza" },
  { id: "7", numero: 7, desc: "Barra" },
];

const fmt = (n: number) =>
  `S/ ${n.toLocaleString("es-PE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

type MenuLine = {
  id: string;
  selection: Record<MenuCourse, string>;
  quantity: number;
  containerCount: number;
};

function VentasPage() {
  const [mesaId, setMesaId] = useState("3");
  const [menuLines, setMenuLines] = useState<MenuLine[]>([
    {
      id: "menu-1",
      selection: { ...defaultMenuSelection },
      quantity: 2,
      containerCount: 1,
    },
  ]);
  const [showTicket, setShowTicket] = useState(false);

  const menuSummaries = useMemo(
    () =>
      menuLines.map((line, index) => {
        const dishes = menuCourses.map((course) => ({
          course,
          dish: initialPlatos.find((plato) => plato.id === line.selection[course]),
        }));
        const unitCost = dishes.reduce(
          (sum, item) =>
            sum + (item.dish?.insumos.reduce((dishSum, ingredient) => dishSum + ingredient.costo, 0) ?? 0),
          0,
        );
        return { line, index, dishes, unitCost };
      }),
    [menuLines],
  );
  const menuCount = menuLines.reduce((sum, line) => sum + line.quantity, 0);
  const containerCount = menuLines.reduce((sum, line) => sum + line.containerCount, 0);
  const menuCost = menuSummaries.reduce(
    (sum, summary) => sum + summary.unitCost * summary.line.quantity,
    0,
  );
  const total = calculateMultiMenuSaleTotal(
    menuLines.map((line) => ({ menuCount: line.quantity, containerCount: line.containerCount })),
  );
  const mesa = mesas.find((m) => m.id === mesaId);

  const updateMenuLine = (id: string, update: (line: MenuLine) => MenuLine) => {
    setMenuLines((current) => current.map((line) => (line.id === id ? update(line) : line)));
  };

  const addMenuLine = () => {
    setMenuLines((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        selection: { ...defaultMenuSelection },
        quantity: 1,
        containerCount: 0,
      },
    ]);
  };

  return (
    <AppLayout
      title="Registrar Venta"
      actions={
        <div className="flex items-center gap-2">
          <label className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            Mesa
          </label>
          <select
            value={mesaId}
            onChange={(e) => setMesaId(e.target.value)}
            className="text-sm border border-border rounded-md px-3 py-1.5 bg-surface focus:ring-1 focus:ring-brand outline-none"
          >
            {mesas.map((m) => (
              <option key={m.id} value={m.id}>
                Mesa {m.numero} — {m.desc}
              </option>
            ))}
          </select>
        </div>
      }
    >
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="space-y-4 xl:col-span-8">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border pb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Menú del día
              </p>
              <h2 className="mt-1 text-xl font-semibold">Sopa, segundo, bebida y postre</h2>
            </div>
            <div className="text-right">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Precio fijo</p>
              <p className="text-2xl font-semibold text-brand">{fmt(MENU_UNIT_PRICE)}</p>
            </div>
          </div>

          {menuSummaries.map(({ line, index }) => (
            <section key={line.id} className="overflow-hidden bg-card ring-1 ring-border">
              <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Combinación {index + 1}
                  </p>
                  <p className="mt-0.5 text-sm font-medium">Un menú incluye los cuatro componentes</p>
                </div>
                {menuLines.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={`Eliminar combinación ${index + 1}`}
                    onClick={() => setMenuLines((current) => current.filter((item) => item.id !== line.id))}
                  >
                    <Trash2 />
                  </Button>
                )}
              </div>

              <div className="grid grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                {menuCourses.map((course) => {
                  const dishes = initialPlatos.filter((plato) => plato.categoria === course);
                  return (
                    <label key={course} className="flex min-w-0 flex-col gap-2 px-5 py-3">
                      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        {course}
                      </span>
                      <select
                        value={line.selection[course]}
                        onChange={(event) =>
                          updateMenuLine(line.id, (current) => ({
                            ...current,
                            selection: { ...current.selection, [course]: event.target.value },
                          }))
                        }
                        className="w-full min-w-0 rounded-md border border-border bg-surface px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-brand"
                      >
                        {dishes.map((dish) => (
                          <option key={dish.id} value={dish.id}>
                            {dish.nombre}
                          </option>
                        ))}
                      </select>
                    </label>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 divide-y divide-border border-t border-border sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                <div className="flex items-center justify-between gap-3 px-5 py-4">
                  <div>
                    <p className="text-sm font-medium">Cantidad de menús</p>
                    <p className="text-xs text-muted-foreground">{fmt(MENU_UNIT_PRICE)} por menú</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      aria-label={`Disminuir menús de combinación ${index + 1}`}
                      disabled={line.quantity === 0}
                      onClick={() =>
                        updateMenuLine(line.id, (current) => {
                          const quantity = Math.max(0, current.quantity - 1);
                          return {
                            ...current,
                            quantity,
                            containerCount: Math.min(current.containerCount, quantity),
                          };
                        })
                      }
                    >
                      <Minus />
                    </Button>
                    <span className="w-7 text-center text-lg font-semibold tabular-nums">
                      {line.quantity}
                    </span>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      aria-label={`Aumentar menús de combinación ${index + 1}`}
                      onClick={() =>
                        updateMenuLine(line.id, (current) => ({ ...current, quantity: current.quantity + 1 }))
                      }
                    >
                      <Plus />
                    </Button>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-3 px-5 py-4">
                  <div className="flex items-start gap-2">
                    <PackageCheck className="mt-0.5 size-4 text-brand" />
                    <div>
                      <p className="text-sm font-medium">Envases para llevar</p>
                      <p className="text-xs text-muted-foreground">
                        {fmt(TAKEOUT_CONTAINER_UNIT_PRICE)} por envase · máximo uno por menú
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      aria-label={`Disminuir envases de combinación ${index + 1}`}
                      disabled={line.containerCount === 0}
                      onClick={() =>
                        updateMenuLine(line.id, (current) => ({
                          ...current,
                          containerCount: Math.max(0, current.containerCount - 1),
                        }))
                      }
                    >
                      <Minus />
                    </Button>
                    <span className="w-7 text-center text-lg font-semibold tabular-nums">
                      {line.containerCount}
                    </span>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      aria-label={`Aumentar envases de combinación ${index + 1}`}
                      disabled={line.containerCount >= line.quantity}
                      onClick={() =>
                        updateMenuLine(line.id, (current) => ({
                          ...current,
                          containerCount: Math.min(current.quantity, current.containerCount + 1),
                        }))
                      }
                    >
                      <Plus />
                    </Button>
                  </div>
                </div>
              </div>
            </section>
          ))}

          <Button type="button" variant="outline" className="w-full" onClick={addMenuLine}>
            <Plus /> Agregar otra combinación
          </Button>

          <div className="flex items-center justify-between border-t border-border pt-4 text-sm">
            <span className="text-muted-foreground">Costo estimado de todos los menús</span>
            <span className="font-medium">{fmt(menuCost)}</span>
          </div>
        </div>

        <div className="xl:col-span-4">
          <div className="bg-card ring-1 ring-border sticky top-0">
            <div className="px-5 py-4 border-b border-border">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Comanda actual
              </p>
              <p className="text-sm font-semibold mt-0.5">
                Mesa {mesa?.numero} · {mesa?.desc}
              </p>
            </div>
              <div className="space-y-4 p-5">
                {menuSummaries.map(({ line, index, dishes }) => (
                  <div key={line.id} className="border-b border-border pb-3 last:border-b-0 last:pb-0">
                    <div className="flex items-start justify-between gap-3 text-sm">
                      <div>
                        <p className="font-medium">Combinación {index + 1}</p>
                        <p className="text-xs text-muted-foreground">
                          {line.quantity} × {fmt(MENU_UNIT_PRICE)}
                        </p>
                      </div>
                      <span className="font-semibold">{fmt(line.quantity * MENU_UNIT_PRICE)}</span>
                    </div>
                    <div className="mt-2 space-y-1">
                      {dishes.map(({ course, dish }) => (
                        <p key={course} className="text-xs text-muted-foreground">
                          {course}: {dish?.nombre ?? "—"}
                        </p>
                      ))}
                    </div>
                    {line.containerCount > 0 && (
                      <p className="mt-2 text-xs text-muted-foreground">
                        {line.containerCount} envase(s) · {fmt(line.containerCount * TAKEOUT_CONTAINER_UNIT_PRICE)}
                      </p>
                    )}
                  </div>
                ))}
            </div>
            <div className="px-5 py-4 border-t border-border space-y-1">
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Menús</span>
                <span>{fmt(menuCount * MENU_UNIT_PRICE)}</span>
              </div>
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Envases</span>
                <span>{fmt(containerCount * TAKEOUT_CONTAINER_UNIT_PRICE)}</span>
              </div>
              <div className="flex justify-between text-base font-semibold">
                <span>Total</span>
                <span className="text-brand">{fmt(total)}</span>
              </div>
            </div>
            <div className="p-5 pt-0">
              <Button
                type="button"
                disabled={menuCount === 0}
                onClick={() => setShowTicket(true)}
                className="w-full"
              >
                <Receipt /> Generar Ticket
              </Button>
            </div>
          </div>
        </div>
      </div>

      {showTicket && (
        <div className="fixed inset-0 flex items-center justify-center bg-foreground/40 p-4 z-50">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ticket-title"
            className="bg-card shadow-xl max-w-sm w-full overflow-hidden"
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-border">
              <h3 id="ticket-title" className="text-sm font-semibold">
                Ticket de Pago
              </h3>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Cerrar ticket"
                onClick={() => setShowTicket(false)}
              >
                <X className="size-4" />
              </Button>
            </div>
            <div className="p-6 font-mono text-xs">
              <div className="text-center mb-4">
                <p className="font-semibold text-sm">SUMAC QUINUA</p>
                <p className="text-muted-foreground">Av. Principal 123 — Lima</p>
                <p className="text-muted-foreground">{new Date().toLocaleString("es-PE")}</p>
              </div>
              <div className="border-t border-dashed border-border pt-3 mb-3">
                <p>
                  Mesa {mesa?.numero} — {mesa?.desc}
                </p>
              </div>
                {menuSummaries.map(({ line, index, dishes }) => (
                  <div key={line.id} className="border-t border-dashed border-border pt-3">
                    <div className="mb-1 flex justify-between gap-2 font-semibold">
                      <span>Combinación {index + 1} · {line.quantity} × {fmt(MENU_UNIT_PRICE)}</span>
                      <span>{fmt(line.quantity * MENU_UNIT_PRICE)}</span>
                    </div>
                    {dishes.map(({ course, dish }) => (
                      <p key={course} className="text-muted-foreground">
                        {course}: {dish?.nombre ?? "—"}
                      </p>
                    ))}
                    {line.containerCount > 0 && (
                      <p className="mt-2 flex justify-between gap-2 text-muted-foreground">
                        <span>{line.containerCount} envase(s) para llevar</span>
                        <span>{fmt(line.containerCount * TAKEOUT_CONTAINER_UNIT_PRICE)}</span>
                      </p>
                    )}
                  </div>
                ))}
              <div className="border-t border-dashed border-border mt-3 pt-3 flex justify-between font-semibold text-sm">
                <span>TOTAL</span>
                <span>{fmt(total)}</span>
              </div>
              <p className="text-center text-muted-foreground mt-6">¡Gracias por su visita!</p>
            </div>
            <div className="px-5 py-3 border-t border-border flex gap-2">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => setShowTicket(false)}
              >
                Cerrar
              </Button>
              <Button type="button" className="flex-1" onClick={() => window.print()}>
                Imprimir
              </Button>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
