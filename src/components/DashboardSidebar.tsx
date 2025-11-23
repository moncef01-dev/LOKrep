"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LayoutDashboard, Car, Calendar, FileText, BarChart3, Settings } from "lucide-react";

const sidebarItems = [
    { icon: LayoutDashboard, label: "Overview", href: "/agency/dashboard" },
    { icon: Car, label: "My Cars", href: "/agency/dashboard/cars" },
    { icon: Calendar, label: "Bookings", href: "/agency/dashboard/bookings" },
    { icon: FileText, label: "Contracts", href: "/agency/dashboard/contracts" },
    { icon: BarChart3, label: "Analytics", href: "/agency/dashboard/analytics" },
    { icon: Settings, label: "Settings", href: "/agency/dashboard/settings" },
];

export default function DashboardSidebar() {
    const pathname = usePathname();

    return (
        <div className="w-64 bg-white border-r border-gray-200 min-h-screen p-4 hidden md:block">
            <div className="mb-8">
                <h2 className="text-xl font-bold text-blue-900 px-4">Agency Portal</h2>
            </div>
            <nav className="space-y-1">
                {sidebarItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center px-4 py-2 text-sm font-medium rounded-md transition-colors",
                                isActive
                                    ? "bg-blue-50 text-blue-700"
                                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                            )}
                        >
                            <item.icon className={cn("mr-3 h-5 w-5", isActive ? "text-blue-500" : "text-gray-400")} />
                            {item.label}
                        </Link>
                    );
                })}
            </nav>
        </div>
    );
}
