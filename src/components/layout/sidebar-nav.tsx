'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  CalendarCheck,
  GanttChartSquare,
  Users,
  ShieldCheck,
  LifeBuoy,
  Settings,
  BotMessageSquare,
  BadgePercent,
  Cpu,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { user } from '@/lib/data';

const mainNav = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Events', href: '/events', icon: CalendarCheck },
  { name: 'IoT', href: '/iot', icon: Cpu },
  { name: 'Crowd Monitoring', href: '/crowd-monitoring', icon: GanttChartSquare },
];

const adminNav = [
  { name: 'Users', href: '/admin/users', icon: Users },
  { name: 'Organizers', href: '/admin/organizers', icon: BadgePercent },
  { name: 'System', href: '/admin', icon: ShieldCheck },
];

export function SidebarNav() {
  const pathname = usePathname();
  const userAvatar = PlaceHolderImages.find((img) => img.id === user.avatar);

  const isActive = (href: string) => pathname === href;

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-3 p-2">
          <BotMessageSquare className="size-8 text-primary" />
          <div className="flex flex-col">
            <p className="font-headline text-lg font-semibold">FlowGateX</p>
            <p className="text-xs text-muted-foreground">Event Management</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarMenu>
        <SidebarGroup>
          {mainNav.map((item) => (
            <SidebarMenuItem key={item.name}>
              <Link href={item.href} passHref>
                <SidebarMenuButton
                  as="a"
                  isActive={isActive(item.href)}
                  tooltip={item.name}
                >
                  <item.icon />
                  <span>{item.name}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarGroup>
        
        <SidebarGroup>
          <SidebarGroupLabel>Admin</SidebarGroupLabel>
          {adminNav.map((item) => (
            <SidebarMenuItem key={item.name}>
              <Link href={item.href} passHref>
                <SidebarMenuButton
                  as="a"
                  isActive={isActive(item.href)}
                  tooltip={item.name}
                >
                  <item.icon />
                  <span>{item.name}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarGroup>

      </SidebarMenu>

      <SidebarFooter>
        <SidebarGroup>
            <SidebarMenuItem>
                <SidebarMenuButton tooltip="Support">
                    <LifeBuoy />
                    <span>Support</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton tooltip="Settings">
                    <Settings />
                    <span>Settings</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <div className="flex items-center gap-3 rounded-lg p-2 bg-muted/30">
                    <Avatar className="h-10 w-10 border-2 border-primary">
                        <AvatarImage src={userAvatar?.imageUrl} alt={user.name} data-ai-hint={userAvatar?.imageHint} />
                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col truncate">
                        <span className="font-semibold text-sm truncate">{user.name}</span>
                        <span className="text-xs text-muted-foreground truncate">{user.email}</span>
                    </div>
                </div>
            </SidebarMenuItem>
        </SidebarGroup>
      </SidebarFooter>
    </>
  );
}
