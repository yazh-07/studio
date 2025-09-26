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
          <div className="flex flex-col h-screen group-data-[state=expanded]/sidebar-wrapper:md:pl-[var(--sidebar-width)] md:pl-[var(--sidebar-width-icon)] transition-[padding-left] duration-200">
            <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between border-b bg-transparent px-4 backdrop-blur-sm md:px-6">
              <div className="flex items-center gap-2">
                <div className="md:hidden">
                  <SidebarTrigger className="text-foreground" />
                </div>
              </div>
              <div className="absolute left-1/2 -translate-x-1/2">
                <span className="text-xl font-semibold text-primary">PinkNotes</span>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="rounded-full text-foreground hover:bg-accent hover:text-accent-foreground">
                  <Bell className="h-5 w-5" />
                  <span className="sr-only">Notifications</span>
                </Button>
                <Avatar className="h-9 w-9">
                  <AvatarImage src="https://picsum.photos/seed/1/40/40" alt="User" data-ai-hint="person avatar" />
                  <AvatarFallback>MJ</AvatarFallback>
                </Avatar>
              </div>
            </header>
            <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">{children}</main>
          </div>
        </div>
      </SidebarProvider>
    </AppProvider>
  );
}
