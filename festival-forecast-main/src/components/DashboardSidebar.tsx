import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Upload, Brain, TrendingUp, FileText, BarChart3, MessageSquare, Settings, Menu, X, Sprout, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface SidebarItem {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  path: string;
  badge?: string;
  description?: string;
}

const sidebarItems: SidebarItem[] = [
  {
    title: "Dashboard",
    icon: Home,
    path: "/dashboard",
    description: "Overview & insights"
  },
  {
    title: "Upload Data",
    icon: Upload,
    path: "/dashboard/upload",
    badge: "New",
    description: "Import datasets"
  },
  {
    title: "Train Model",
    icon: Brain,
    path: "/dashboard/train",
    description: "ML training"
  },
  {
    title: "Forecast Results",
    icon: TrendingUp,
    path: "/dashboard/forecast",
    badge: "Live",
    description: "Predictions"
  },
  {
    title: "Reports",
    icon: FileText,
    path: "/dashboard/reports",
    description: "Download reports"
  },
  {
    title: "Analytics",
    icon: BarChart3,
    path: "/dashboard/analytics",
    description: "Deep analysis"
  },
  {
    title: "Contact Us",
    icon: MessageSquare,
    path: "/dashboard/contact",
    description: "Get support"
  },
  {
    title: "Settings",
    icon: Settings,
    path: "/dashboard/settings",
    description: "Preferences"
  }
];

interface DashboardSidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

const DashboardSidebar = ({ isOpen, onToggle }: DashboardSidebarProps) => {
  const location = useLocation();

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}
      <aside className={cn(
        "fixed left-0 top-0 z-50 h-screen w-72 bg-gradient-to-b from-slate-50 to-white border-r border-slate-200 transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:z-0 shadow-xl",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex h-full flex-col">
          {/* Main Branding - Top */}
          <div className="p-6 border-b border-slate-200 bg-gradient-to-r from-blue-600 to-purple-600">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
                <Sprout className="h-8 w-8 text-white" />
              </div>
              <div className="flex-1">
                <h1 className="text-2xl font-bold text-white">AgriCast</h1>
                <p className="text-sm text-white/80">Tamil Nadu</p>
              </div>
              <Button variant="ghost" size="icon" onClick={onToggle} className="lg:hidden text-white hover:bg-white/20">
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4">
            <div className="space-y-2">
              {sidebarItems.map((item, index) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={cn(
                      "group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 hover:bg-slate-100",
                      isActive 
                        ? "bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 border border-blue-200 shadow-sm" 
                        : "text-slate-600 hover:text-slate-900"
                    )}
                    onClick={() => {
                      if (window.innerWidth < 1024) {
                        onToggle();
                      }
                    }}
                  >
                    <div className={cn(
                      "p-2 rounded-lg transition-colors",
                      isActive 
                        ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white" 
                        : "bg-slate-100 text-slate-600 group-hover:bg-slate-200"
                    )}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{item.title}</span>
                        {item.badge && (
                          <Badge 
                            variant={item.badge === "Live" ? "default" : "secondary"} 
                            className="text-xs px-2 py-0.5"
                          >
                            {item.badge}
                          </Badge>
                        )}
                      </div>
                      {item.description && (
                        <p className="text-xs text-slate-500 mt-0.5">{item.description}</p>
                      )}
                    </div>
                  </NavLink>
                );
              })}
            </div>
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-slate-200">
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs font-medium text-slate-700">System Status</span>
              </div>
              <p className="text-xs text-slate-600">All systems operational</p>
              <p className="text-xs text-slate-500 mt-1">Last updated: 2 mins ago</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default DashboardSidebar;
