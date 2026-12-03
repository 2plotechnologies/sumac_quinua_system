import { Link, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";
import {
  BookOpen,
  LayoutGrid,
  ReceiptText,
  BarChart3,
  Users,
  UserCircle,
  LogOut,
} from "lucide-react";

import { useAuth } from "@/lib/auth-context";

const navItems = [
  { to: "/platos", label: "Platos y Recetas", icon: BookOpen },
  { to: "/mesas", label: "Mesas", icon: LayoutGrid },
  { to: "/ventas", label: "Ventas", icon: ReceiptText },
  { to: "/", label: "Resumen de Ventas", icon: BarChart3 },
] as const;

const secondaryItems = [
  { to: "/usuarios", label: "Usuarios", icon: Users },
  { to: "/perfil", label: "Perfil", icon: UserCircle },
] as const;

export function AppLayout({
  title,
  actions,
  children,
}: {
  title: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { user, logout, isLoggingOut } = useAuth();

  return (
    <div className="flex min-h-screen flex-col bg-surface text-foreground md:flex-row">
      <aside className="flex w-full shrink-0 flex-col border-b border-border bg-card md:min-h-screen md:w-64 md:border-b-0 md:border-r">
        <div className="p-3 md:p-6">
          <div className="mb-3 flex items-center justify-between md:mb-8">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex size-8 items-center justify-center rounded-md bg-brand">
                <div className="size-4 rounded-sm border-2 border-white/40" />
              </div>
              <span className="font-semibold tracking-tight">Sumac Quinua</span>
            </Link>

            <button
              type="button"
              onClick={() => void logout()}
              disabled={isLoggingOut}
              className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-destructive disabled:opacity-50 md:hidden"
            >
              <LogOut className="size-3.5" />
              {isLoggingOut ? "Saliendo..." : "Salir"}
            </button>
          </div>

          <nav className="flex items-center gap-1 overflow-x-auto pb-1 md:block md:space-y-1 md:overflow-visible md:pb-0">
            {navItems.map((item) => {
              const active = pathname === item.to;
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={
                    active
                      ? "flex shrink-0 items-center gap-3 whitespace-nowrap rounded-md bg-brand-light px-3 py-2 text-sm font-medium text-brand md:w-full"
                      : "flex shrink-0 items-center gap-3 whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted md:w-full"
                  }
                >
                  <Icon className="size-4 shrink-0" />
                  {item.label}
                </Link>
              );
            })}

            <div className="ml-1 flex shrink-0 items-center border-l border-border pl-1 md:ml-0 md:mt-4 md:block md:border-l-0 md:border-t md:pl-0 md:pt-4">
              {secondaryItems.map((item) => {
                const active = pathname === item.to;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={
                      active
                        ? "flex shrink-0 items-center gap-3 whitespace-nowrap rounded-md bg-brand-light px-3 py-2 text-sm font-medium text-brand md:w-full"
                        : "flex shrink-0 items-center gap-3 whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted md:w-full"
                    }
                  >
                    <Icon className="size-4 shrink-0" />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </nav>
        </div>

        <div className="mt-auto hidden space-y-2 border-t border-border p-4 md:block">
          {user ? (
            <div className="px-3 py-1">
              <p className="truncate text-sm font-medium text-foreground">{user.name}</p>
              <p className="truncate text-xs capitalize text-muted-foreground">{user.role}</p>
            </div>
          ) : null}

          <button
            type="button"
            onClick={() => void logout()}
            disabled={isLoggingOut}
            className="flex w-full cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-destructive disabled:cursor-not-allowed disabled:opacity-50"
          >
            <LogOut className="size-4" />
            {isLoggingOut ? "Cerrando sesión..." : "Cerrar Sesión"}
          </button>
        </div>
      </aside>

      <main className="flex min-w-0 flex-1 flex-col">
        <header className="flex min-h-16 shrink-0 flex-wrap items-center justify-between gap-2 border-b border-border bg-card px-4 py-2 md:h-16 md:flex-nowrap md:px-8 md:py-0">
          <h1 className="text-base font-semibold tracking-tight md:text-lg">{title}</h1>
          <div className="flex items-center gap-3">{actions}</div>
        </header>
        <div className="min-w-0 flex-1 overflow-y-auto p-4 md:p-8">{children}</div>
      </main>
    </div>
  );
}
