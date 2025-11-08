"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChartHorizontalBig,
  Gem,
  LayoutGrid,
  MessageCircle,
  Settings,
  ShieldCheck,
  UserCircle,
  Users,
  Wallet,
} from "lucide-react";

import { cn } from "@/lib/utils";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Logo } from "../logo";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";

const menuItems = [
  { href: "/", label: "Feed", icon: LayoutGrid },
  { href: "/messages", label: "Messages", icon: MessageCircle },
  { href: "/insights", label: "AI Insights", icon: BarChartHorizontalBig },
  { href: "/communities", label: "Communities", icon: Users },
  { href: "/profile", label: "Profile", icon: UserCircle },
];

const secondaryMenuItems = [
  { href: "/monetization", label: "Monetization", icon: Wallet },
  { href: "/settings", label: "Settings", icon: Settings },
];

const creatorAvatar = PlaceHolderImages.find(
  (img) => img.id === "creator-avatar-1"
);

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Logo />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {menuItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href}>
                  <SidebarMenuButton
                    isActive={pathname === item.href}
                    tooltip={item.label}
                  >
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
          
          <Separator className="my-4" />

          <SidebarMenu>
            {secondaryMenuItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href}>
                  <SidebarMenuButton
                    isActive={pathname === item.href}
                    tooltip={item.label}
                  >
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
             <SidebarMenuItem>
                <Link href="#">
                  <SidebarMenuButton tooltip="Premium">
                    <Gem className="text-primary"/>
                    <span>Premium</span>
                  </SidebarMenuButton>
                </Link>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <Link href="#">
                  <SidebarMenuButton tooltip="Verification">
                    <ShieldCheck className="text-blue-400" />
                    <span>Get Verified</span>
                  </SidebarMenuButton>
                </Link>
            </SidebarMenuItem>
          </SidebarMenu>

        </SidebarContent>
        <SidebarFooter>
          <div className="flex items-center gap-3 p-2 rounded-lg transition-colors hover:bg-sidebar-accent">
            <Avatar>
              <AvatarImage
                src={creatorAvatar?.imageUrl}
                data-ai-hint={creatorAvatar?.imageHint}
              />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <div className="overflow-hidden">
              <p className="font-semibold truncate">Jessica Doe</p>
              <p className="text-xs text-muted-foreground truncate">
                @jessica_doe
              </p>
            </div>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  );
}
