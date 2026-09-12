"use client";

import {
  House,
  FolderKanban,
  GitBranch,
  CheckSquare,
  Settings,
} from "lucide-react";


import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const items = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: House,
  },
  {
    title: "Projects",
    url: "/projects",
    icon: FolderKanban,
  },
    {
    title: "Github",
    url: "/github",
    icon: GitBranch,
  },
  {
    title: "Tasks",
    url: "/tasks",
    icon: CheckSquare,
  },
  {
    title: "Settings",
    url: "/settings",
    icon: Settings,
  },
];

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarContent className="space-y-2 bg-[#0B1120] text-white">

        
        <div className="px-4 py-6">
          <h1 className="text-xl font-bold">
            DevSpace
          </h1>
        </div>

        
        <SidebarGroup>

          <SidebarGroupLabel className="space-y-3 text-white">
            Workspace
          </SidebarGroupLabel>

          <SidebarGroupContent>

            <SidebarMenu className="space-y-2">
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>

                  <SidebarMenuButton 
                  >
                    <a
                      href={item.url}
                      className="flex items-center gap-3"
                    >
                      <item.icon className="size-5" />

                      <span>
                        {item.title}
                      </span>
                    </a>
                  </SidebarMenuButton>

                </SidebarMenuItem>
              ))}
            </SidebarMenu>

          </SidebarGroupContent>

        </SidebarGroup>

      </SidebarContent>
    </Sidebar>
  );
}