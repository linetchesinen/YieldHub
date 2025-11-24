
import { Sidebar } from "lucide-react";
import { DashboardProvider } from "../context/DashboardContext";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/features/chat/components/app-sidebar";


export function DashboardLayout({children}: {children: React.ReactNode}) {
  return (
    <DashboardProvider>
         <SidebarProvider
                style={
                {
                    "--sidebar-width": "350px",
                } as React.CSSProperties
                }
            >
            <AppSidebar />
            {children}
        </SidebarProvider>
        
    </DashboardProvider>
  )
}
