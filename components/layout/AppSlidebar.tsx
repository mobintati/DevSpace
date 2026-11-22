
"use client";

import {
  House,
  FolderKanban,
  GitBranch,
  CheckSquare,
  Settings,
  BriefcaseBusiness,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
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
    title: "Portfolio",
    url: "/portfolio",
    icon: BriefcaseBusiness,
  },
];

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarContent className="space-y-2  bg-sidebar text-sidebar-foreground">


        <div className="flex items-center space-x-1 px-4 py-6">
          <img width={25} src="/devspace.png" alt="DevSpace logo" />

          <h1 className="text-xl font-bold">
            DevSpace
          </h1>
        </div>

        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-2 pt-10">

              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton>
                    <a
                      href={item.url}
                      className="flex items-center gap-3"
                    >
                      <item.icon className="size-5" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}


              <SidebarMenuItem className="mt-50">
                <SidebarMenuButton>
                  <a
                    href="/settings"
                    className="flex items-center gap-3"
                  >
                    <Settings className="size-5" />
                    <span>Settings</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>

            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

      </SidebarContent>
    </Sidebar>
  );
}
