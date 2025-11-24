import { useAuth } from "@/contexts/AuthContext"
import ChatPage from "@/features/chat/pages/ChatPage"
import { DashboardLayout } from "../layouts/DashboardLayout"


function Dashboard() {
  const {user} = useAuth()
  return (
 <DashboardLayout>
      <ChatPage />
  </DashboardLayout>
  )
}

export default Dashboard