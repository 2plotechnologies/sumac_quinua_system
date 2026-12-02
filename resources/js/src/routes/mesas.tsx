import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { AppLayout } from "@/components/app-layout";

export const Route = createFileRoute("/mesas")({
  head: () => ({
    meta: [
      { title: "Gestión de Mesas — Sumac Quinua" },
      {
        name: "description",
        content: "Organiza las mesas, ubicaciones y disponibilidad del restaurante.",
      },
      { property: "og:title", content: "Gestión de Mesas — Sumac Quinua" },
      {
        property: "og:description",
        content: "Organiza las mesas, ubicaciones y disponibilidad del restaurante.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: MesasPage,
});

type Mesa = { id: string; numero: number; descripcion?: string; estado: "libre" | "ocupada" };

const initial: Mesa[] = [
  { id: "1", numero: 1, descripcion: "Ventana principal", estado: "ocupada" },
  { id: "2", numero: 2, descripcion: "Ventana principal", estado: "libre" },
  { id: "3", numero: 3, descripcion: "Centro del salón", estado: "ocupada" },
  { id: "4", numero: 4, descripcion: "Centro del salón", estado: "libre" },
  { id: "5", numero: 5, descripcion: "Terraza exterior", estado: "libre" },
  { id: "6", numero: 6, descripcion: "Terraza exterior", estado: "ocupada" },
  { id: "7", numero: 7, descripcion: "Barra", estado: "libre" },
  { id: "8", numero: 8, descripcion: "Privado / Familiar", estado: "libre" },
];

function MesasPage() {
  const [mesas, setMesas] = useState(initial);
  const [draft, setDraft] = useState({ numero: "", descripcion: "" });

  const add = () => {
    const n = parseInt(draft.numero, 10);
    if (!n) return;
    setMesas((m) => [
      ...m,
      {
        id: crypto.randomUUID(),
        numero: n,
        descripcion: draft.descripcion || undefined,
        estado: "libre",
      },
    ]);
    setDraft({ numero: "", descripcion: "" });
  };

  const remove = (id: string) => setMesas((m) => m.filter((x) => x.id !== id));

  return (
    <AppLayout title="Gestión de Mesas">
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-8">
          <div className="grid grid-cols-4 gap-4">
            {mesas.map((m) => (
              <div
                key={m.id}
                className="aspect-square bg-card rounded-lg ring-1 ring-black/5 p-4 flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <span
                    className={
                      "text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full " +
                      (m.estado === "ocupada"
                        ? "bg-brand-light text-brand"
                        : "bg-muted text-muted-foreground")
                    }
                  >
                    {m.estado}
                  </span>
                  <div className="flex gap-1">
                    <button className="text-muted-foreground hover:text-foreground p-1">
                      <Pencil className="size-3.5" />
                    </button>
                    <button
                      onClick={() => remove(m.id)}
                      className="text-muted-foreground hover:text-destructive p-1"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </div>
                <div>
                  <p className="text-4xl font-semibold tracking-tight">{m.numero}</p>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                    {m.descripcion ?? "—"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-4">
          <div className="bg-card rounded-lg ring-1 ring-black/5 p-6 sticky top-0">
            <h3 className="text-sm font-semibold mb-1">Agregar Mesa</h3>
            <p className="text-xs text-muted-foreground mb-4">
              Define el número y una descripción opcional.
            </p>
            <div className="space-y-3">
              <div>
                <label className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground block mb-1">
                  Número
                </label>
                <input
                  type="number"
                  value={draft.numero}
                  onChange={(e) => setDraft({ ...draft, numero: e.target.value })}
                  placeholder="Ej. 9"
                  className="w-full text-sm border border-border rounded-md px-3 py-2 bg-surface focus:ring-1 focus:ring-brand outline-none"
                />
              </div>
              <div>
                <label className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground block mb-1">
                  Descripción (opcional)
                </label>
                <input
                  value={draft.descripcion}
                  onChange={(e) => setDraft({ ...draft, descripcion: e.target.value })}
                  placeholder="Ej. Terraza exterior"
                  className="w-full text-sm border border-border rounded-md px-3 py-2 bg-surface focus:ring-1 focus:ring-brand outline-none"
                />
              </div>
              <button
                type="button"
                onClick={add}
                className="w-full bg-brand text-brand-foreground text-sm font-medium py-2 px-3 flex items-center justify-center gap-1.5 rounded-md hover:opacity-90"
              >
                <Plus className="size-4" /> Crear mesa
              </button>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
