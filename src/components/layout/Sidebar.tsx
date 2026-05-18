import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  Home,
  Users,
  Settings,
  BarChart3,
  FileText,
  LogOut,
  ChevronDown,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/stores/uiStore";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { motion, AnimatePresence } from "framer-motion";

export interface SidebarItem {
  id: string;
  label: string;
  href?: string;
  icon?: React.ReactNode;
  badge?: number | string;
  children?: SidebarItem[];
  disabled?: boolean;
  external?: boolean;
  onClick?: () => void;
}

interface SidebarProps {
  items?: SidebarItem[];
  className?: string;
  collapsible?: boolean;
  defaultCollapsed?: boolean;
  brand?: {
    name: string;
    logo?: React.ReactNode;
    href?: string;
  };
}

const defaultItems: SidebarItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/dashboard",
    icon: <Home className="h-4 w-4" />,
  },
  {
    id: "analytics",
    label: "Analytics",
    href: "/dashboard/analytics",
    icon: <BarChart3 className="h-4 w-4" />,
  },
  {
    id: "users",
    label: "Users",
    href: "/dashboard/users",
    icon: <Users className="h-4 w-4" />,
    badge: "12",
  },
  {
    id: "reports",
    label: "Reports",
    icon: <FileText className="h-4 w-4" />,
    children: [
      {
        id: "sales-report",
        label: "Sales Report",
        href: "/dashboard/reports/sales",
      },
      {
        id: "user-report",
        label: "User Report",
        href: "/dashboard/reports/users",
      },
      {
        id: "system-report",
        label: "System Report",
        href: "/dashboard/reports/system",
      },
    ],
  },
  {
    id: "settings",
    label: "Settings",
    href: "/dashboard/settings",
    icon: <Settings className="h-4 w-4" />,
  },
];

export const Sidebar = ({
  items = defaultItems,
  className,
  collapsible = true,
  defaultCollapsed = false,
  brand = { name: "React Boilerplate", href: "/dashboard" },
}: SidebarProps) => {
  const location = useLocation();
  const { logout } = useAuth();
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  const [isMobile, setIsMobile] = useState(false);

  const sidebarOpen = useUIStore((state) => state.sidebarOpen);
  const setSidebarOpen = useUIStore((state) => state.setSidebarOpen);

  // Detect mobile screen
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth < 768) {
        setCollapsed(true);
      }
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Auto-expand parent items for active routes
  useEffect(() => {
    const findActiveParent = (
      items: SidebarItem[],
      currentPath: string
    ): string | null => {
      for (const item of items) {
        if (item.children) {
          const hasActiveChild = item.children.some(
            (child) => child.href === currentPath
          );
          if (hasActiveChild) return item.id;

          const nestedParent = findActiveParent(item.children, currentPath);
          if (nestedParent) return item.id;
        }
      }
      return null;
    };

    const activeParent = findActiveParent(items, location.pathname);
    if (activeParent && !collapsed) {
      setExpandedItems((prev) => new Set([...prev, activeParent]));
    }
  }, [location.pathname, items, collapsed]);

  const toggleExpand = (itemId: string) => {
    if (collapsed) return;

    setExpandedItems((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(itemId)) {
        newSet.delete(itemId);
      } else {
        newSet.add(itemId);
      }
      return newSet;
    });
  };

  const isItemActive = (item: SidebarItem): boolean => {
    if (item.href) {
      return (
        location.pathname === item.href ||
        location.pathname.startsWith(item.href + "/")
      );
    }
    if (item.children) {
      return item.children.some((child) => isItemActive(child));
    }
    return false;
  };

  const handleItemClick = (item: SidebarItem) => {
    if (item.onClick) {
      item.onClick();
    }

    // Close sidebar on mobile when navigating
    if (isMobile && item.href) {
      setSidebarOpen(false);
    }
  };

  const SidebarItem = ({
    item,
    depth = 0,
  }: {
    item: SidebarItem;
    depth?: number;
  }) => {
    const isActive = isItemActive(item);
    const isExpanded = expandedItems.has(item.id);
    const hasChildren = item.children && item.children.length > 0;
    const showChildren = hasChildren && isExpanded && !collapsed;

    const itemContent = (
      <div
        className={cn(
          "flex items-center w-full px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 group",
          depth > 0 && "ml-4 pl-2",
          isActive
            ? "bg-primary text-primary-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground hover:bg-accent",
          item.disabled && "opacity-50 cursor-not-allowed",
          collapsed && "justify-center px-2"
        )}
        onClick={() => {
          if (hasChildren) {
            toggleExpand(item.id);
          }
          handleItemClick(item);
        }}
      >
        {/* Icon */}
        {item.icon && (
          <span className={cn("flex-shrink-0", !collapsed && "mr-3")}>
            {item.icon}
          </span>
        )}

        {/* Label */}
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.15 }}
              className="flex-1 truncate"
            >
              {item.label}
            </motion.span>
          )}
        </AnimatePresence>

        {/* Badge */}
        {!collapsed && item.badge && (
          <span className="ml-auto bg-muted text-muted-foreground text-xs px-1.5 py-0.5 rounded-full">
            {item.badge}
          </span>
        )}

        {/* Expand indicator */}
        {!collapsed && hasChildren && (
          <ChevronDown
            className={cn(
              "h-4 w-4 ml-1 transition-transform",
              isExpanded && "rotate-180"
            )}
          />
        )}
      </div>
    );

    return (
      <div className="w-full">
        {item.href ? (
          <Link
            to={item.href}
            className={cn(
              "block w-full",
              item.disabled && "pointer-events-none"
            )}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noopener noreferrer" : undefined}
          >
            {itemContent}
          </Link>
        ) : (
          <button
            type="button"
            className={cn("w-full", item.disabled && "cursor-not-allowed")}
            disabled={item.disabled}
          >
            {itemContent}
          </button>
        )}

        {/* Children */}
        <AnimatePresence>
          {showChildren && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="space-y-1 mt-1">
                {item.children!.map((child) => (
                  <SidebarItem key={child.id} item={child} depth={depth + 1} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  // Mobile overlay
  const MobileOverlay = () => (
    <AnimatePresence>
      {isMobile && sidebarOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </AnimatePresence>
  );

  const sidebarWidth = collapsed ? "w-16" : "w-64";

  return (
    <>
      <MobileOverlay />

      <motion.aside
        initial={false}
        animate={{
          width: sidebarWidth,
          x: isMobile && !sidebarOpen ? -256 : 0,
        }}
        transition={{ duration: 0.2, ease: "easeInOut" }}
        className={cn(
          "fixed inset-y-0 left-0 z-50 h-full bg-card border-r border-border flex flex-col shadow-lg transition-all duration-300",
          "md:relative md:translate-x-0", // Reset transform on desktop to avoid conflicts
          className
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <Link
                  to={brand.href || "/dashboard"}
                  className="flex items-center gap-2 font-bold text-lg hover:opacity-80 transition-opacity"
                >
                  {brand.logo || <Zap className="h-6 w-6 text-primary" />}
                  <span className="truncate">{brand.name}</span>
                </Link>
              </motion.div>
            )}
          </AnimatePresence>

          {collapsible && !isMobile && (
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="p-1.5 rounded-md hover:bg-accent transition-colors"
            >
              {collapsed ? (
                <ChevronRight className="h-4 w-4" />
              ) : (
                <ChevronLeft className="h-4 w-4" />
              )}
            </button>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          {items.map((item) => (
            <SidebarItem key={item.id} item={item} />
          ))}
        </nav>

        {/* Footer */}
        <div className="border-t border-border p-4">
          <button
            onClick={logout}
            className={cn(
              "flex items-center w-full px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent transition-colors",
              collapsed && "justify-center px-2"
            )}
          >
            <LogOut className={cn("h-4 w-4", !collapsed && "mr-3")} />
            <AnimatePresence>
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  Sign Out
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </motion.aside>
    </>
  );
};
