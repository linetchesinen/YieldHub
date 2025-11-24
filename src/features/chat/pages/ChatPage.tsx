import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

import { Separator } from "@/components/ui/separator"
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"

import { ChatContainer } from "../components/ChatContainer"
import { ExpertsList } from "@/features/dashboard/components/ExpertList"

import { useDashboard } from "@/features/dashboard/context/DashboardContext"
import { useEffect, useState } from "react"
import { chatApi, fetchExperts } from "@/features/dashboard/services/dashboardApis"

import { useAuth } from "@/contexts/AuthContext"
import ExpertProfileView from "@/features/dashboard/components/ExpertProfileView"

export default function ChatPage() {
  const { user } = useAuth()
  const {
    activeSection,
    setActiveSection,
    selectedChatUser,
    setSelectedChatUser,
    selectedConversationId,
    setSelectedConversationId,
  } = useDashboard()

  const [experts, setExperts] = useState([])

  useEffect(() => {
    fetchExperts().then(setExperts)
  }, [])

  return (
    <SidebarInset className="bg-background text-foreground">
      {/* ---------------- HEADER ---------------- */}
      <header className="bg-background sticky top-0 flex shrink-0 items-center gap-2 border-b border-border p-4 z-10">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mr-2 data-[orientation=vertical]:h-4 border-border" />

        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem className="hidden md:block">
              <BreadcrumbLink href="#" className="text-text-secondary hover:text-foreground transition">
                Dashboard
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator className="hidden md:block text-text-secondary" />
            <BreadcrumbItem>
              <BreadcrumbPage className="text-foreground font-medium">
                {activeSection}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </header>

      {/* ---------------- PAGE CONTENT ---------------- */}
      <div className="flex flex-1 flex-col gap-4 p-4 bg-background">
        {activeSection === "chats" && selectedChatUser && (
          <ChatContainer conversationId={selectedConversationId} />
        )}

        {activeSection === "profile" && selectedChatUser && (
          <ExpertProfileView expert={selectedChatUser} />
        )}

        {activeSection === "experts" && user?.role !== "expert" && (
          <ExpertsList
            experts={experts}
            onSelect={(expert, action) => {
              if (action === "chat") {
                chatApi.getOrCreateConversation(expert.id).then((id) => {
                  setSelectedChatUser(expert)
                  setSelectedConversationId(id)
                  setActiveSection("chats")
                })
                return
              }

              if (action === "profile") {
                setActiveSection("profile")
                setSelectedChatUser(expert)
                return
              }
            }}
          />
        )}
      </div>
    </SidebarInset>
  )
}
