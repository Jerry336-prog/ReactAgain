import React from "react";
import { LayoutGrid, User, Settings, Bell } from "lucide-react";
import DashboardLayout from "../DashboardLayout";

const navItems = [
  { label: "Overview", to: "/dashboard", icon: LayoutGrid, end: true },
  { label: "Notifications", to: "/dashboard/notifications", icon: Bell },
  { label: "Account", to: "/dashboard/account", icon: User },
  { label: "Profile", to: "/dashboard/profile", icon: Settings },
];

// Dummy signed-in user — replace with real auth context.
const currentUser = {
  name: "Amara Okafor",
  email: "amara@example.com",
  initials: "AO",
};

export default function UserDashboard() {
  return (
    <DashboardLayout navItems={navItems} badge="User" user={currentUser} />
  );
}