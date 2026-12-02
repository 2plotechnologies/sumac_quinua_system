import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { AppLayout } from "@/components/app-layout";

export const Route = createFileRoute("/usuarios")({
  head: () => ({
    meta: [
      { title: "Usuarios — Sumac Quinua" },
      {
        name: "description",
        content: "Administra los usuarios y sus roles dentro del restaurante.",
      },
      { property: "og:title", content: "Usuarios — Sumac Quinua" },
      {
        property: "og:description",
        content: "Administra los usuarios y sus roles dentro del restaurante.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: UsuariosPage,
});

type Usuario = {
  id: string;
  nombre: string;
  email: string;
  rol: "Admin" | "Mesero" | "Caja";
  activo: boolean;
};

const initial: Usuario[] = [
  { id: "1", nombre: "María Fernández", email: "maria@sabor.pe", rol: "Admin", activo: true },
  { id: "2", nombre: "Carlos Quispe", email: "carlos@sabor.pe", rol: "Mesero", activo: true },
  { id: "3", nombre: "Lucía Ramos", email: "lucia@sabor.pe", rol: "Caja", activo: true },
  { id: "4", nombre: "Jorge Vidal", email: "jorge@sabor.pe", rol: "Mesero", activo: false },
];

function UsuariosPage() {
  const [users, setUsers] = useState(initial);
  const remove = (id: string) => setUsers((u) => u.filter((x) => x.id !== id));

  return (
    <AppLayout
      title="Usuarios"
      actions={
        <button
          type="button"
          className="bg-brand text-brand-foreground text-sm font-medium py-2 px-3 flex items-center gap-1.5 rounded-md hover:opacity-90"
        >
          <Plus className="size-4" /> Nuevo Usuario
        </button>
      }
    >
      <div className="bg-card rounded-lg ring-1 ring-black/5 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-surface border-b border-border text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-5 py-3 text-left font-medium">Usuario</th>
              <th className="px-5 py-3 text-left font-medium">Email</th>
              <th className="px-5 py-3 text-left font-medium">Rol</th>
              <th className="px-5 py-3 text-left font-medium">Estado</th>
              <th className="px-5 py-3 text-right font-medium">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {users.map((u) => (
              <tr key={u.id}>
                <td className="px-5 py-3 font-medium flex items-center gap-3">
                  <div className="size-8 rounded-full bg-brand-light text-brand grid place-items-center text-xs font-semibold">
                    {u.nombre
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)}
                  </div>
                  {u.nombre}
                </td>
                <td className="px-5 py-3 text-muted-foreground">{u.email}</td>
                <td className="px-5 py-3">
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-muted">
                    {u.rol}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <span
                    className={
                      "text-xs font-medium px-2 py-0.5 rounded-full " +
                      (u.activo ? "bg-success/15 text-success" : "bg-muted text-muted-foreground")
                    }
                  >
                    {u.activo ? "Activo" : "Inactivo"}
                  </span>
                </td>
                <td className="px-5 py-3 text-right">
                  <div className="inline-flex gap-1">
                    <button className="text-muted-foreground hover:text-foreground p-1.5 rounded hover:bg-muted">
                      <Pencil className="size-4" />
                    </button>
                    <button
                      onClick={() => remove(u.id)}
                      className="text-muted-foreground hover:text-destructive p-1.5 rounded hover:bg-muted"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppLayout>
  );
}
