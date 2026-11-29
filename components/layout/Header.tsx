
"use client";
import React from "react";
import { Menu } from 'lucide-react';
import { SheetDemo } from "../ui/layout/SheetDemo";
import {
    Search,
    Moon,
    Sun,
    Bell,
    CircleUserRound,
} from "lucide-react";

import {
    useThemeStore,
    type ThemeState,
} from "../../storee/themeStore";

function Header() {
    const theme = useThemeStore(
        (state: ThemeState) => state.theme
    );

    const toggleTheme = useThemeStore(
        (state: ThemeState) => state.toggleTheme
    );

    return (
        <div className="flex h-15 justify-between bg-background text-foreground pt-3 pl-5 max-sm:flex-col max-sm:justify-center max-sm:space-y-2">

            {/* Search */}
          
            <div className="max-sm:mt-5">
                <div className="relative max-sm:mt-2 lg:w-120">
                    <Search
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                        width={17}
                    />

                    <input
                        className="w-full rounded-lg border border-border bg-white dark:bg-[#0B1120] py-2 pl-10 pr-3 text-foreground placeholder:text-muted-foreground outline-none max-lg:w-100 max-md:w-80 max-sm:w-70"
                        type="text"
                        placeholder="Search anything..."
                    />
                </div>
            </div>
            

            <div className="flex pr-3">
                <div className="flex items-center space-x-4">
                    <div className="pt-1.5 md:hidden ">
                    <SheetDemo  />
                    </div>
                     
                    

                    <button
                        onClick={toggleTheme}
                        className="rounded-lg p-2 transition hover:bg-accent"
                        aria-label="Toggle theme"
                    >
                        {theme === "dark" ? (
                            <Sun className="text-foreground" size={20} />
                        ) : (
                            <Moon className="text-foreground" size={20} />
                        )}
                    </button>

                    <button className="rounded-lg p-2 transition hover:bg-accent">
                        <Bell className="text-foreground" size={20} />
                    </button>

                    <button className="rounded-lg p-2 transition hover:bg-accent">
                        <CircleUserRound
                            className="text-foreground"
                            size={20}
                        />
                    </button>

                </div>
            </div>

        </div>
    );
}

export default Header;

