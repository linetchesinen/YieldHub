import { SidebarContent, SidebarGroup, SidebarGroupContent } from "@/components/ui/sidebar"
import { useDashboard } from "@/features/dashboard/context/DashboardContext"

export function RightSidebarContent() {
  const {
    activeSection,
    chatHistory,
    setSelectedExpert,
    setActiveSection,
    setSelectedConversationId,
    setSelectedChatExpert,
    setSelectedChatUser
  } = useDashboard()

  return (
    <SidebarContent className="p-4 bg-card text-foreground">

      {/* ---------------- CHAT SECTION ---------------- */}
      {activeSection === "chats" && (
        <SidebarGroup>
          <SidebarGroupContent>
            <div className="text-sm font-medium mb-2 text-foreground">Recent Chats</div>

            <div className="space-y-3">
              {chatHistory.map((chat) => (
                <div
                  key={chat.id}
                  className="p-3 border border-border rounded-md hover:bg-sidebar-accent hover:text-sidebar-accent-foreground cursor-pointer transition"
                  onClick={() => {
                    setSelectedConversationId(chat.conversationId)
                    setSelectedChatUser(chat)
                    setActiveSection("chats")
                  }}
                >
                  <div className="font-semibold text-foreground">{chat.name}</div>
                  <div className="text-xs text-text-secondary">
                    Last message at {new Date(chat.lastMessageAt).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </SidebarGroupContent>
        </SidebarGroup>
      )}

      {activeSection === "experts" && (
        <SidebarGroup>
          <SidebarGroupContent>
            <div className="text-sm font-medium mb-2 text-foreground">Expertise Categories</div>

            <div className="flex flex-col gap-2">
              {["Poultry Health", "Nutrition", "Diseases", "Breeding", "Biosecurity"].map(
                (cat) => (
                  <button
                    key={cat}
                    className="p-2 rounded-md bg-sidebar-accent text-sidebar-accent-foreground hover:bg-primary hover:text-primary-foreground transition text-left"
                  >
                    {cat}
                  </button>
                )
              )}
            </div>
          </SidebarGroupContent>
        </SidebarGroup>
      )}

      {activeSection === "resources" && (
        <SidebarGroup>
          <SidebarGroupContent>
            <div className="text-sm font-medium mb-2 text-foreground">Resource Categories</div>

            <div className="flex flex-col gap-2">
              {["Diseases", "Feeds", "Housing", "Treatment Guides", "Vaccination"].map(
                (cat) => (
                  <button
                    key={cat}
                    className="p-2 rounded-md bg-sidebar-accent text-sidebar-accent-foreground hover:bg-primary hover:text-primary-foreground transition text-left"
                  >
                    {cat}
                  </button>
                )
              )}
            </div>
          </SidebarGroupContent>
        </SidebarGroup>
      )}

      {activeSection === "ai assistant" && (
        <SidebarGroup>
          <SidebarGroupContent>
            <div className="text-sm font-medium mb-2 text-foreground">Quick Actions</div>

            <div className="flex flex-col gap-2">
              {["Diagnose My Flock", "Ask a Farm Question", "Improve Productivity"].map((action) => (
                <button
                  key={action}
                  className="p-2 rounded-md bg-sidebar-accent text-sidebar-accent-foreground hover:bg-primary hover:text-primary-foreground transition text-left"
                >
                  {action}
                </button>
              ))}
            </div>
          </SidebarGroupContent>
        </SidebarGroup>
      )}

    </SidebarContent>
  )
}
