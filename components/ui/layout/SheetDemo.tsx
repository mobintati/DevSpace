"use client";
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Menu } from "lucide-react"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"


import {
  House,
  FolderKanban,
  GitBranch,
  CheckSquare,
  Settings,
  BriefcaseBusiness,
} from "lucide-react";


export function SheetDemo() {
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
  return (
    <Sheet>
      <SheetTrigger><Menu size={20} /></SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>

          <div className="flex items-center space-x-1 px-4 py-6">
            <img width={25} src="/devspace.png" alt="DevSpace logo" />

            <h1 className="text-xl font-bold">
              DevSpace
            </h1>
          </div>
        </SheetHeader>

        <div className="space-y-2 pl-8.5 pt-10">

          {items.map((item) => (
            <div key={item.title}>
              <div>
                <a
                  href={item.url}
                  className="flex items-center gap-3"
                >
                  <item.icon className="size-5" />
                  <span>{item.title}</span>
                </a>
              </div>
            </div>

          ))}
        </div>
        
        <div className="mt-50 pl-8.5">
          <div>
            <a
              href="/settings"
              className="flex items-center gap-3"
            >
              <Settings className="size-5" />
              <span>Settings</span>
            </a>
          </div>
        </div>
      </SheetContent>
      
  
    </Sheet>
  )
}

