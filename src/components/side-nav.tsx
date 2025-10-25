'use client';

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Users,
  ShoppingCart,
  FileText,
  Headset,
  Package2,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Separator } from './ui/separator';
import { useUser } from '@/firebase';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/clients', icon: Users, label: 'Clients' },
  { href: '/ecommerce', icon: ShoppingCart, label: 'E-commerce' },
  { href: '/invoicing', icon: FileText, label: 'Invoicing' },
  { href: '/support', icon: Headset, label: 'Support' },
];

export function SideNav() {
  const pathname = usePathname();
  const { user } = useUser();

  const getInitials = (name: string | null | undefined) => {
    if (!name) return "JD";
    const names = name.split(' ');
    if (names.length > 1) {
      return names[0].charAt(0) + names[names.length - 1].charAt(0);
    }
    return name.charAt(0);
  }

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
            <Package2 className="h-6 w-6 text-primary" />
            <span className="text-lg font-semibold">ServiceSphere</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(item.href)}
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
      <Separator className="my-2"/>
      <SidebarFooter>
         <div className="flex items-center gap-3 p-2">
            <Avatar>
                <AvatarImage src={user?.photoURL ?? "https://picsum.photos/seed/1/40/40"} alt="User Avatar" data-ai-hint="user avatar"/>
                <AvatarFallback>{getInitials(user?.displayName)}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
                <span className="font-semibold text-sm">{user?.displayName ?? 'John Doe'}</span>
                <span className="text-xs text-muted-foreground">{user?.email ?? 'john.doe@example.com'}</span>
            </div>
         </div>
      </SidebarFooter>
    </Sidebar>
  );
}
