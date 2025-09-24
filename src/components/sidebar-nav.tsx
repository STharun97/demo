"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Building, Globe, LayoutGrid, BotMessageSquare, Rocket, UserCircle } from "lucide-react";

const mainNav = [
  { href: "/", label: "Dashboard", icon: LayoutGrid },
  { href: "/profile", label: "Profile", icon: UserCircle },
  { href: "/projects", label: "Projects", icon: Rocket },
  { href: "/map", label: "Global Map", icon: Globe },
  { href: "/mentor", label: "AI Mentor", icon: BotMessageSquare },
  { href: "/campus", label: "Campus Hubs", icon: Building },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col">
       <div className="flex items-center gap-2 p-4 border-b">
         <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <Rocket className="w-5 h-5 text-primary-foreground" />
         </div>
         <h1 className="text-xl font-bold text-foreground">Nexus Launchpad</h1>
      </div>
      <ScrollArea className="flex-1">
        <nav className="grid items-start gap-1 p-4 text-sm font-medium">
          {mainNav.map(({ href, label, icon: Icon }) => (
            <Button
              key={href}
              asChild
              variant={pathname === href ? "secondary" : "ghost"}
              className="justify-start"
            >
              <Link href={href}>
                <Icon className="mr-3 h-5 w-5" />
                {label}
              </Link>
            </Button>
          ))}
        </nav>
      </ScrollArea>
    </div>
  );
}
