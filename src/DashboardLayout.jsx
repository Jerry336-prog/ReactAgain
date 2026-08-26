import React, { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { LogOut, Menu, X } from "lucide-react";

/**
 * Shared dashboard shell: fixed left sidebar + top bar + <Outlet /> on the right.
 * Used by both AdminDashboard and UserDashboard so the two stay visually identical
 * apart from their nav items and badge.
 *
 * navItems: [{ label, to, icon: LucideIcon, end?: boolean }]
 */
export default function DashboardLayout({ navItems, badge, user }) {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    // Dummy logout — clear real auth/session here.
    navigate("/login");
  };

  const SidebarContent = () => (
    <>
      <div className="h-14 flex items-center gap-2 px-5 border-b border-neutral-200">
        <div className="h-7 w-7 rounded-md bg-neutral-900 flex items-center justify-center shrink-0">
          <span className="text-white text-xs font-semibold">A</span>
        </div>
        <span className="text-sm font-medium tracking-tight text-neutral-900">
          Aurelia
        </span>
        {badge && (
          <span className="ml-auto text-[10px] font-medium tracking-wide uppercase text-teal-700 bg-teal-50 px-1.5 py-0.5 rounded">
            {badge}
          </span>
        )}
      </div>

      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {navItems.map(({ label, to, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition border-l-2 ${
                isActive
                  ? "border-teal-700 bg-teal-50 text-teal-800 font-medium"
                  : "border-transparent text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
              }`
            }
          >
            <Icon size={16} strokeWidth={2} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-neutral-200 p-3">
        <div className="flex items-center gap-2.5 px-2 py-2">
          <div className="h-8 w-8 rounded-full bg-neutral-200 flex items-center justify-center text-xs font-medium text-neutral-700 shrink-0">
            {user?.initials ?? "U"}
          </div>
          <div className="min-w-0">
            <p className="text-sm text-neutral-900 truncate">{user?.name ?? "User"}</p>
            <p className="text-xs text-neutral-500 truncate">{user?.email ?? ""}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="w-full mt-1 flex items-center gap-2 px-3 py-2 rounded-md text-sm text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 transition"
        >
          <LogOut size={16} />
          Log out
        </button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-neutral-50 flex">
      {/* Desktop sidebar */}
      <aside className="hidden md:flex md:w-60 md:flex-col fixed inset-y-0 left-0 bg-white border-r border-neutral-200">
        <SidebarContent />
      </aside>

      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-40 flex">
          <div
            className="fixed inset-0 bg-neutral-900/30"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-50 w-60 bg-white border-r border-neutral-200 flex flex-col">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main column */}
      <div className="flex-1 md:pl-60 flex flex-col min-w-0">
        <header className="h-14 border-b border-neutral-200 bg-white flex items-center px-4 md:px-8 sticky top-0 z-30">
          <button
            className="md:hidden mr-3 text-neutral-500"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <p className="text-sm text-neutral-500">
            {badge ? `${badge} Dashboard` : "Dashboard"}
          </p>
        </header>

        <main className="flex-1 px-4 md:px-8 py-6 md:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}