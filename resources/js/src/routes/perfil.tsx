import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { LogOut } from "lucide-react";
import { AppLayout } from "@/components/app-layout";

export const Route = createFileRoute("/perfil")({
  head: () => ({
    meta: [
      { title: "Mi Perfil — Sumac Quinua" },
      { name: "description", content: "Revisa y actualiza los datos del perfil de usuario." },
      { property: "og:title", content: "Mi Perfil — Sumac Quinua" },
      {
        property: "og:description",
        content: "Revisa y actualiza los datos del perfil de usuario.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PerfilPage,
});

function PerfilPage() {
  const [form, setForm] = useState({
    nombre: "María Fernández",
    email: "maria@sabor.pe",
    telefono: "+51 999 888 777",
    password: "",
  });

  return (
    <AppLayout title="Mi Perfil">
      <div className="max-w-2xl space-y-6">
        <div className="bg-card rounded-lg ring-1 ring-black/5 p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="size-16 rounded-full bg-brand-light text-brand grid place-items-center text-xl font-semibold">
              MF
            </div>
            <div>
              <h2 className="text-lg font-semibold">{form.nombre}</h2>
              <p className="text-sm text-muted-foreground">Administradora</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Field
              label="Nombre completo"
              value={form.nombre}
              onChange={(v) => setForm({ ...form, nombre: v })}
            />
            <Field
              label="Email"
              value={form.email}
              onChange={(v) => setForm({ ...form, email: v })}
              type="email"
            />
            <Field
              label="Teléfono"
              value={form.telefono}
              onChange={(v) => setForm({ ...form, telefono: v })}
            />
            <Field
              label="Nueva contraseña"
              value={form.password}
              onChange={(v) => setForm({ ...form, password: v })}
              type="password"
              placeholder="Dejar vacío para no cambiar"
            />
          </div>

          <div className="mt-6 flex justify-end gap-2">
            <button className="text-sm py-2 px-4 rounded-md border border-border hover:bg-muted">
              Cancelar
            </button>
            <button className="text-sm py-2 px-4 rounded-md bg-brand text-brand-foreground font-medium hover:opacity-90">
              Guardar cambios
            </button>
          </div>
        </div>

        <div className="bg-card rounded-lg ring-1 ring-black/5 p-6 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold">Cerrar sesión</h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Finaliza tu sesión actual en este dispositivo.
            </p>
          </div>
          <button className="text-sm py-2 px-4 rounded-md border border-destructive/30 text-destructive hover:bg-destructive/5 font-medium flex items-center gap-1.5">
            <LogOut className="size-4" /> Cerrar Sesión
          </button>
        </div>
      </div>
    </AppLayout>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground block mb-1">
        {label}
      </label>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full text-sm border border-border rounded-md px-3 py-2 bg-surface focus:ring-1 focus:ring-brand outline-none"
      />
    </div>
  );
}
