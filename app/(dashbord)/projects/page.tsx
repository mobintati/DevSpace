
"use client";

import React, { useState } from "react";
import Header from "@/components/layout/Header";
import { Plus, Search } from "lucide-react";
import { useProjects } from "@/features/projects/hooks/userprojects";
import ProjectCard from "@/features/projects/components/ProjectCard";

function page() {
    const { data, isLoading, isError } = useProjects();

    const [search, setSearch] = useState("");
    const [selectedLanguage, setSelectedLanguage] = useState("all");
    const [sortBy, setSortBy] = useState("updated");

    const languages = [
        ...new Set(
            data
                ?.map((project) => project.language)
                .filter((language): language is string => Boolean(language))
        ),
    ];

    const filteredProjects = data?.filter((project) => {
        const query = search.trim().toLowerCase();

        const matchesSearch =
            project.name.toLowerCase().includes(query) ||
            (project.description ?? "").toLowerCase().includes(query) ||
            (project.language ?? "").toLowerCase().includes(query);

        const matchesLanguage =
            selectedLanguage === "all" ||
            project.language === selectedLanguage;

        return matchesSearch && matchesLanguage;
    });

    const sortedProjects = [...(filteredProjects ?? [])].sort((a, b) => {
        switch (sortBy) {
            case "stars":
                return b.stargazers_count - a.stargazers_count;

            case "forks":
                return b.forks_count - a.forks_count;

            case "updated":
            default:
                return (
                    new Date(b.updated_at).getTime() -
                    new Date(a.updated_at).getTime()
                );
        }
    });

    return (
        <div className="min-h-screen bg-white text-[#0F172A] dark:bg-[#070B14] dark:text-white">
            <Header />

            <div className="md:flex md:justify-between max-md:flex max-md:flex-col  pl-5 pt-5">
                <div className="space-y-2">
                    <h1 className="text-xl max-md:pt-3">Projects</h1>

                    <p className="text-[#64748b] max-sm:px-1 dark:text-[#94a3b8]">
                        manuge and spetore your project
                    </p>
                </div>

                <div>
                    <button className="mr-3 max-md:mt-5 flex items-center justify-center rounded-lg bg-blue-500 px-4 py-3 text-sm text-white max-sm:h-10">
                        <Plus width={20} />
                        new project
                    </button>
                </div>
            </div>

            <div className="ml-5 mt-10 flex  flex-wrap items-center gap-3">
                <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full max-md:w-100 max-sm:w-50 max-w-xl rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-[#0F172A] outline-none placeholder:text-gray-400 focus:border-blue-500 dark:border-white/10 dark:bg-[#0B1120] dark:text-white"
                    type="text"
                    placeholder="Search projects..."
                />

                <select
                    value={selectedLanguage}
                    onChange={(e) => setSelectedLanguage(e.target.value)}
                    className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#0F172A] outline-none dark:border-white/10 dark:bg-[#0B1120] dark:text-white"
                >
                    <option value="all">All Languages</option>

                    {languages.map((language) => (
                        <option key={language} value={language}>
                            {language}
                        </option>
                    ))}
                </select>

                <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#0F172A] outline-none focus:border-blue-500 dark:border-white/10 dark:bg-[#0B1120] dark:text-white"
                >
                    <option value="updated">Recently Updated</option>
                    <option value="stars">Most Stars</option>
                    <option value="forks">Most Forks</option>
                </select>
            </div>

            <div className="ml-5 mr-5 mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {isLoading ? (
                    <p className="col-span-full text-slate-500 dark:text-gray-400">
                        Loading projects...
                    </p>
                ) : isError ? (
                    <p className="col-span-full text-red-500 dark:text-red-400">
                        Failed to load projects.
                    </p>
                ) : filteredProjects && filteredProjects.length > 0 ? (
                    sortedProjects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))
                ) : (
                    <div className="col-span-full flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50 py-16 text-center dark:border-white/10 dark:bg-[#0B1120]">
                        <Search size={32} className="mb-4 text-gray-500" />

                        <h3 className="text-base font-semibold text-[#0F172A] dark:text-white">
                            No projects found
                        </h3>

                        <p className="mt-2 text-sm text-slate-500 dark:text-gray-400">
                            Try searching with a different name, description, or language.
                        </p>

                        {search && (
                            <button
                                onClick={() => setSearch("")}
                                className="mt-4 rounded-lg bg-blue-500 px-4 py-2 text-sm text-white transition hover:bg-blue-600"
                            >
                                Clear search
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default page;

