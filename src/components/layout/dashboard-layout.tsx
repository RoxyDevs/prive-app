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
  LogIn,
  LogOut,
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
import { useAuth } from "@/firebase";
import { signOut } from "firebase/auth";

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
  const auth = useAuth();
  const { user, loading } = useAuth();

  const handleSignOut = async () => {
    if (auth) {
      await signOut(auth);
    }
  };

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
          {!loading && user ? (
             <div className="flex items-center gap-3 p-2 rounded-lg transition-colors hover:bg-sidebar-accent">
               <Avatar>
                 <AvatarImage
                   src={user.photoURL || creatorAvatar?.imageUrl}
                 />
                 <AvatarFallback>{user.displayName?.charAt(0) || 'U'}</AvatarFallback>
               </Avatar>
               <div className="overflow-hidden flex-1">
                 <p className="font-semibold truncate">{user.displayName || 'Anonymous'}</p>
                 <p className="text-xs text-muted-foreground truncate">
                   {user.email}
                 </p>
               </div>
                <Button variant="ghost" size="icon" onClick={handleSignOut} className="shrink-0">
                  <LogOut />
                </Button>
             </div>
          ) : (
            <Link href="/login">
              <Button className="w-full">
                <LogIn className="mr-2" />
                Login
              </Button>
            </Link>
          )}
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  );
}
