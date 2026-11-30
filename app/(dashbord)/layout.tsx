
"use client";
import { useEffect } from "react";
import type { ReactNode } from "react";
import { AppSidebar } from "@/components/layout/AppSlidebar";
import {
  SidebarProvider,
  SidebarInset,
} from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useThemeStore } from "@/storee/themeStore";

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const theme = useThemeStore((state) => state.theme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return (
    <TooltipProvider>
      <SidebarProvider defaultOpen={true}>
        <AppSidebar />

        <SidebarInset className="min-w-0 bg-background text-foreground">
          {children}
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}


