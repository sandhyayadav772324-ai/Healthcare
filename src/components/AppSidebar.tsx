import {
  LayoutDashboard, Activity, FileText, Salad, Stethoscope, Link2,
  AlertTriangle, Smile, BarChart3, Wind, MessageCircle, User, LogOut,
  Pill, Brain, Heart
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent,
  SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem,
  SidebarFooter, useSidebar,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";

const mainItems = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Disease Prediction", url: "/prediction", icon: Heart },
  { title: "Medical Reports", url: "/reports", icon: FileText },
  { title: "Prescriptions", url: "/prescriptions", icon: Pill },
  { title: "Lifestyle & Diet", url: "/lifestyle", icon: Salad },
  { title: "Doctor Referral", url: "/doctors", icon: Stethoscope },
];

const healthItems = [
  { title: "Mental Health", url: "/mental-health", icon: Brain },
  { title: "Mood Tracker", url: "/mood-tracker", icon: Smile },
  { title: "Stress Analysis", url: "/stress-analysis", icon: BarChart3 },
  { title: "Meditation", url: "/meditation", icon: Wind },
];

const toolsItems = [
  { title: "Drug Checker", url: "/drug-checker", icon: Pill },
  { title: "Allergy Detection", url: "/allergy-detection", icon: AlertTriangle },
  { title: "AI Chatbot", url: "/chatbot", icon: MessageCircle },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    navigate('/login');
  };

  return (
    <Sidebar collapsible="icon" className="border-r border-border bg-card">
      <SidebarContent>
        <div className={`px-4 py-6 ${collapsed ? 'px-2 py-4' : ''}`}>
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center flex-shrink-0 shadow-lg">
              <Heart className="h-5 w-5 text-white" />
            </div>
            {!collapsed && (
              <div>
                <h1 className="font-bold text-base bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
                  Health AI
                </h1>
              </div>
            )}
          </div>
        </div>

        <SidebarGroup>
          <SidebarGroupLabel className={collapsed ? 'text-xs' : ''}>Main</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end
                      className="hover:bg-accent transition-colors"
                      activeClassName="bg-blue-100 text-blue-700 font-semibold dark:bg-blue-900 dark:text-blue-200"
                    >
                      <item.icon className="h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className={collapsed ? 'text-xs' : ''}>Mental Health</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {healthItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end
                      className="hover:bg-accent transition-colors"
                      activeClassName="bg-emerald-100 text-emerald-700 font-semibold dark:bg-emerald-900 dark:text-emerald-200"
                    >
                      <item.icon className="h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className={collapsed ? 'text-xs' : ''}>Tools</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {toolsItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end
                      className="hover:bg-accent transition-colors"
                      activeClassName="bg-amber-100 text-amber-700 font-semibold dark:bg-amber-900 dark:text-amber-200"
                    >
                      <item.icon className="h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <NavLink
                to="/profile"
                end
                className="hover:bg-accent transition-colors"
                activeClassName="bg-accent text-accent-foreground font-semibold"
              >
                <User className="h-4 w-4" />
                {!collapsed && <span>Profile</span>}
              </NavLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-start"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4" />
              {!collapsed && <span>Logout</span>}
            </Button>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
