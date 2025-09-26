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

const PinkNotesLogo = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 28 28"
      className="w-8 h-8"
    >
      <path
        fill="#FFFFFF"
        d="M14 21.35L12.55 20.03C7.4 15.36 4 12.28 4 8.5C4 5.42 6.42 3 9.5 3C11.24 3 12.91 3.81 14 5.09C15.09 3.81 16.76 3 18.5 3C21.58 3 24 5.42 24 8.5C24 12.28 20.6 15.36 15.45 20.04L14 21.35Z"
      />
      <path
        fill="hsl(var(--primary))"
        d="M10 19.35L8.55 18.03C3.4 13.36 0 10.28 0 6.5C0 3.42 2.42 1 5.5 1C7.24 1 8.91 1.81 10 3.09C11.09 1.81 12.76 1 14.5 1C17.58 1 20 3.42 20 6.5C20 10.28 16.6 13.36 11.45 18.04L10 19.35Z"
      />
    </svg>
  );

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <AppProvider>
      <SidebarProvider>
        <div className="w-full bg-background text-foreground">
          <Sidebar>
            <AppSidebar />
          </Sidebar>
          <div className="flex flex-col h-screen md:pl-[var(--sidebar-width-icon)] transition-[padding-left] duration-200">
            <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between border-b bg-transparent px-4 backdrop-blur-sm md:px-6">
              <div className="flex items-center gap-2">
                 {/* This div is intentionally left empty to balance the header */}
              </div>
              <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2">
                 <PinkNotesLogo />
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
