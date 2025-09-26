import type { ReactNode } from 'react';
import { AppProvider } from '@/contexts/app-provider';
import {
  SidebarProvider,
  Sidebar,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/app-sidebar';
import { Button } from '@/components/ui/button';
import { Bell } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <AppProvider>
      <SidebarProvider>
        <div className="w-full bg-background text-foreground">
          <Sidebar collapsible="icon">
            <AppSidebar />
          </Sidebar>
          <div className="flex flex-col md:pl-[var(--sidebar-width-icon)] group-data-[state=expanded]/sidebar-wrapper:md:pl-[var(--sidebar-width)] transition-[padding-left] duration-200 min-h-screen">
            <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
              <div className="md:hidden">
                <SidebarTrigger />
              </div>
              <div className="flex-1" />
              <Button variant="ghost" size="icon" className="rounded-full">
                <Bell className="h-5 w-5" />
                <span className="sr-only">Notifications</span>
              </Button>
              <Avatar className="h-9 w-9">
                <AvatarImage src="https://picsum.photos/seed/1/40/40" alt="User" data-ai-hint="person avatar" />
                <AvatarFallback>MJ</AvatarFallback>
              </Avatar>
            </header>
            <main className="flex-1 p-4 md:p-6 lg:p-8 max-h-[calc(100vh-4rem)] overflow-y-auto">{children}</main>
          </div>
        </div>
      </SidebarProvider>
    </AppProvider>
  );
}
