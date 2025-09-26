'use client';

import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard,
  FileText,
  ListTodo,
  Settings,
  BrainCircuit,
  Bot,
  Bell,
} from 'lucide-react';

const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/notes', label: 'Notes', icon: FileText },
  { href: '/planner', label: 'Planner', icon: ListTodo },
  { href: '/study', label: 'Study Mode', icon: BrainCircuit },
  { href: '/reminders', label: 'Reminders', icon: Bell },
  { href: '/pink-ai', label: 'PinkAI', icon: Bot },
];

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

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader className="pt-4">
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
                <PinkNotesLogo />
                <span className="text-xl font-semibold group-data-[collapsible=icon]:hidden">
                PinkNotes
                </span>
            </div>
            <div className="hidden md:block">
                <SidebarTrigger />
            </div>
        </div>
        <p className="text-xs text-muted-foreground mt-0 ml-10 group-data-[collapsible=icon]:hidden">
            Study.Share.Shine
        </p>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Settings">
              <Link href="#">
                <Settings />
                <span>Settings</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
}
