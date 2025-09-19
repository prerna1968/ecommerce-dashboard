import { Outlet } from "react-router-dom"
import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { Header } from "@/components/layout/header"
import { ActivityFeed } from "@/components/dashboard/activity-feed"

export function AppLayout() {
  return (
    <SidebarProvider defaultOpen={true}>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        <div className="flex-1 flex flex-col">
          <Header />
          <div className="flex-1 flex">
            <main className="flex-1 overflow-auto">
              <Outlet />
            </main>
            <aside className="w-80 border-l border-border p-6 bg-background hidden xl:block">
              <ActivityFeed />
            </aside>
          </div>
        </div>
      </div>
    </SidebarProvider>
  )
}