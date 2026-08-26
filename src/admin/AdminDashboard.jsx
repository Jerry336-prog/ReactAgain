import React from "react";
import { LayoutGrid, Users, Settings, FileBarChart } from "lucide-react";
import DashboardLayout from "../DashboardLayout";

const navItems = [
  { label: "Overview", to: "/admin", icon: LayoutGrid, end: true },
  { label: "All users", to: "/admin/users", icon: Users },
  { label: "Reports", to: "/admin/reports", icon: FileBarChart },
  { label: "Profile", to: "/admin/profile", icon: Settings },
];

// Dummy signed-in admin — replace with real auth context.
const currentAdmin = {
  name: "Chinedu Jeremiah",
  email: "admin@aurelia.app",
  initials: "CJ",
};

export default function AdminDashboard() {
  return (
    <DashboardLayout navItems={navItems} badge="Admin" user={currentAdmin} />
  );
}