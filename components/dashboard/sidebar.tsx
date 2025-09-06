"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import type { Session } from "next-auth";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  BarChart3,
  Settings,
  Store,
  Heart,
  CreditCard,
  UserCheck,
  TrendingUp,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const getNavigationItems = () => {
    const role = (session?.user as Session["user"])?.role;

    if (role === "ADMIN") {
      return [
        {
          title: "Overview",
          href: "/admin",
          icon: LayoutDashboard,
        },
        {
          title: "Users",
          href: "/admin/users",
          icon: Users,
        },
        {
          title: "Products",
          href: "/admin/products",
          icon: Package,
        },
        {
          title: "Orders",
          href: "/admin/orders",
          icon: ShoppingCart,
        },
        {
          title: "Analytics",
          href: "/admin/analytics",
          icon: BarChart3,
        },
        {
          title: "Settings",
          href: "/admin/settings",
          icon: Settings,
        },
      ];
    }

    if (role === "SELLER") {
      return [
        {
          title: "Dashboard",
          href: "/seller",
          icon: LayoutDashboard,
        },
        {
          title: "My Products",
          href: "/seller/products",
          icon: Package,
        },
        {
          title: "Orders",
          href: "/seller/orders",
          icon: ShoppingCart,
        },
        {
          title: "Analytics",
          href: "/seller/analytics",
          icon: TrendingUp,
        },
        {
          title: "Store Settings",
          href: "/seller/store",
          icon: Store,
        },
        {
          title: "Profile",
          href: "/seller/profile",
          icon: Settings,
        },
      ];
    }

    // Default buyer dashboard
    return [
      {
        title: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
      },
      {
        title: "My Orders",
        href: "/dashboard/orders",
        icon: ShoppingCart,
      },
      {
        title: "Wishlist",
        href: "/dashboard/wishlist",
        icon: Heart,
      },
      {
        title: "Payment Methods",
        href: "/dashboard/payments",
        icon: CreditCard,
      },
      {
        title: "Profile",
        href: "/dashboard/profile",
        icon: UserCheck,
      },
    ];
  };

  const navigationItems = getNavigationItems();

  return (
    <div
      className={cn(
        "flex flex-col h-full bg-sidebar border-r border-sidebar-border",
        className
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
        <Link href="/" className="flex items-center space-x-2">
          <Store className="h-6 w-6 text-sidebar-primary" />
          {!isCollapsed && (
            <span className="font-bold text-sidebar-foreground">
              JejakRempah
            </span>
          )}
        </Link>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="h-8 w-8 text-sidebar-foreground hover:bg-sidebar-accent"
        >
          {isCollapsed ? (
            <Menu className="h-4 w-4" />
          ) : (
            <X className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="space-y-2">
          {navigationItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <Button
                  variant={isActive ? "default" : "ghost"}
                  className={cn(
                    "w-full justify-start gap-3 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                    isActive &&
                      "bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90",
                    isCollapsed && "px-2"
                  )}
                >
                  <item.icon className="h-4 w-4 shrink-0" />
                  {!isCollapsed && <span>{item.title}</span>}
                </Button>
              </Link>
            );
          })}
        </nav>
      </ScrollArea>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-sidebar-accent flex items-center justify-center">
            <span className="text-sm font-medium text-sidebar-accent-foreground">
              {session?.user?.name?.charAt(0) || "U"}
            </span>
          </div>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-sidebar-foreground truncate">
                {session?.user?.name}
              </p>
              <p className="text-xs text-sidebar-foreground/60 capitalize">
                {(session?.user as Session["user"])?.role?.toLowerCase()}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
