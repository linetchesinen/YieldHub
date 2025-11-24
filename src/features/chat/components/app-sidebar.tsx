import { Bot, Inbox, GraduationCap, Trash2, Users } from "lucide-react"
import { NavUser } from "@/features/chat/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import logo from "@/assets/logo.svg"
import { useDashboard } from "@/features/dashboard/context/DashboardContext"
import { RightSidebarContent } from "./RightSidebarContent"
import { useAuth } from "@/contexts/AuthContext"

const navMain = [
  { title: "Chats", icon: Inbox },
  { title: "Experts", icon: Users },
  { title: "AI Assistant", icon: Bot },
  { title: "Resources", icon: GraduationCap },
  { title: "Trash", icon: Trash2 },
]

export function AppSidebar(props) {
  const { activeSection, setActiveSection } = useDashboard()
  const { setOpen } = useSidebar()
  const { user } = useAuth()

  return (
    <Sidebar
      collapsible="icon"
      className="overflow-hidden *:data-[sidebar=sidebar]:flex-row bg-sidebar text-sidebar-foreground border-border"
      {...props}
    >
      {/* LEFT SIDEBAR — ICON MENU */}
      <Sidebar
        collapsible="none"
        className="w-[calc(var(--sidebar-width-icon)+1px)]! border-r bg-sidebar text-sidebar-foreground"
      >
        <SidebarHeader className="border-b">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                size="lg"
                asChild
                className="hover:bg-sidebar-accent hover:text-sidebar-foreground transition-colors"
              >
                <a href="#">
                  <img src={logo} alt="" className="h-8 w-8" />
                  <div className="grid flex-1 text-left text-sm">
                    <span className="truncate font-medium text-foreground">
                      Yield Hub
                    </span>
                    <span className="truncate text-xs text-text-secondary">
                      Grow Smarter
                    </span>
                  </div>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent className="px-1.5 md:px-0">
              <SidebarMenu>
                {navMain.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      isActive={activeSection === item.title.toLowerCase()}
                      onClick={() => {
                        setActiveSection(item.title.toLowerCase())
                        setOpen(true)
                      }}
                      tooltip={{ children: item.title, hidden: false }}
                      className="
                        px-2.5 md:px-2
                        transition-colors
                        hover:bg-sidebar-accent
                        hover:text-foreground
                        data-[active=true]:bg-primary/10
                        data-[active=true]:text-primary
                      "
                    >
                      <item.icon className="h-5 w-5" />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter className="border-t">
          <NavUser user={user} />
        </SidebarFooter>
      </Sidebar>

      {/* RIGHT SIDEBAR — CONTEXTUAL CONTENT */}
      <Sidebar
        collapsible="none"
        className="hidden flex-1 md:flex bg-background text-foreground border-l border-border"
      >
        <SidebarHeader className="gap-3.5 border-b border-border p-4">
          <div className="text-base font-medium capitalize text-foreground">
            {activeSection}
          </div>
        </SidebarHeader>

        <SidebarContent className="text-foreground">
          <RightSidebarContent activeSection={activeSection} />
        </SidebarContent>
      </Sidebar>
    </Sidebar>
  )
}
