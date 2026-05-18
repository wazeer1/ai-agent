import { Outlet } from "react-router-dom";
import { useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { useUIStore } from "@/stores/uiStore";
import { cn } from "@/lib/utils";

interface DashboardLayoutProps {
  className?: string;
}

export const DashboardLayout = ({ className }: DashboardLayoutProps) => {
  const sidebarOpen = useUIStore((state) => state.sidebarOpen);
  const setSidebarOpen = useUIStore((state) => state.setSidebarOpen);
  const setIsMobile = useUIStore((state) => state.setIsMobile);

  // Handle mobile detection and sidebar behavior
  useEffect(() => {
    const checkMobile = () => {
      const isMobile = window.innerWidth < 768;
      setIsMobile(isMobile);

      // Auto-close sidebar on mobile when switching from desktop
      if (isMobile && sidebarOpen) {
        setSidebarOpen(false);
      }
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, [setIsMobile, sidebarOpen, setSidebarOpen]);

  return (
    <div className={cn("flex h-screen w-full overflow-hidden bg-background", className)}>
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Top Navbar */}
        <Navbar
          brand={{ name: "Dashboard", href: "/dashboard" }}
          items={[
            { label: "Overview", href: "/dashboard" },
            { label: "Analytics", href: "/dashboard/analytics" },
            { label: "Users", href: "/dashboard/users" },
            { label: "Settings", href: "/dashboard/settings" },
          ]}
        />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 scroll-smooth">
          <div className="max-w-7xl mx-auto space-y-6">
            <Outlet />
          </div>

          {/* Footer - Inside scrollable area */}
          <footer className="mt-8 border-t border-border pt-6 pb-4">
             <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
               <p>&copy; 2025 React Boilerplate. All rights reserved.</p>
               <div className="flex items-center space-x-4">
                 <a href="/privacy" className="hover:text-foreground transition-colors">Privacy</a>
                 <a href="/terms" className="hover:text-foreground transition-colors">Terms</a>
                 <a href="/support" className="hover:text-foreground transition-colors">Support</a>
               </div>
             </div>
          </footer>
        </main>
      </div>
    </div>
  );
};
