import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { LogOut } from "lucide-react";
import { AppLayout } from "@/components/app-layout";
import { useAuth } from "@/lib/auth-context";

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

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "SQ";
  return parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function PerfilPage() {
  const { user, logout, isLoggingOut } = useAuth();
  const [form, setForm] = useState({
    nombre: user?.name ?? "",
    email: user?.email ?? "",
    telefono: "",
    password: "",
  });

  useEffect(() => {
    if (!user) return;
    setForm((prev) => ({
      ...prev,
      nombre: user.name,
      email: user.email,
    }));
  }, [user]);

  const roleLabel = user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : "Usuario";

  return (
    <AppLayout title="Mi Perfil">
      <div className="max-w-2xl space-y-6">
        <div className="bg-card rounded-lg ring-1 ring-black/5 p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="size-16 rounded-full bg-brand-light text-brand grid place-items-center text-xl font-semibold">
              {getInitials(form.nombre)}
            </div>
            <div>
              <h2 className="text-lg font-semibold">{form.nombre || "Usuario"}</h2>
              <p className="text-sm text-muted-foreground">{roleLabel}</p>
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
          <button
            type="button"
            onClick={() => void logout()}
            disabled={isLoggingOut}
            className="text-sm py-2 px-4 rounded-md border border-destructive/30 text-destructive hover:bg-destructive/5 font-medium flex items-center gap-1.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <LogOut className="size-4" /> {isLoggingOut ? "Cerrando sesión..." : "Cerrar Sesión"}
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
