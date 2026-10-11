"use client";
import React from 'react'
import { useState } from "react";
import Header from "@/components/layout/Header";
import { Plus } from 'lucide-react';
import { Search } from 'lucide-react';
import { useProjects } from '@/features/projects/hooks/userprojects';
import ProjectCard from '@/features/projects/components/ProjectCard';

function page() {
    const { data, isLoading, isError } = useProjects();
    const [search, setSearch] = useState("")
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
    // if (isLoading) {
    //     return <p className="text-gray-400">Loading projects...</p>;
    // }

    // if (isError) {
    //     return <p className="text-red-400">Failed to load projects.</p>;
    // }
    return (
        <div className='h-full bg-[#070B14]'>
            <div>
                <Header />
            </div>
            <div className='pl-5 pt-5  flex justify-between'>
                <div className='space-y-2'>
                    <h1 className='text-xl text-white'>Projects</h1>
                    <p className='text-[#94a3b8] '>manuge and spetore your project</p>
                </div>
                <div>
                    <button className='bg-blue-500  px-4 flex justify-center items-center py-3 text-sm rounded-lg mr-3 text-white'>  <Plus width={20} /> new project</button>
                </div>

            </div>



            <div className="ml-5 mt-10 flex flex-wrap items-center gap-3">
                <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full max-w-xl rounded-lg border border-white/10 bg-[#0B1120] py-2.5 px-3 text-white outline-none focus:border-blue-500"
                    type="text"
                    placeholder="Search projects..."
                />

                <select
                    value={selectedLanguage}
                    onChange={(e) => setSelectedLanguage(e.target.value)}
                    className="rounded-lg border border-white/10 bg-[#0B1120] px-4 py-2.5 text-sm text-white outline-none"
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
                    className="rounded-lg border border-white/10 bg-[#0B1120] px-4 py-2.5 text-sm text-white outline-none focus:border-blue-500"
                >
                    <option value="updated">Recently Updated</option>
                    <option value="stars">Most Stars</option>
                    <option value="forks">Most Forks</option>
                </select>
            </div>

            <div className="ml-5 mr-5 mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {filteredProjects && filteredProjects.length > 0 ? (
                    sortedProjects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))
                    
                ) : (
                    <div className="col-span-full flex flex-col items-center justify-center rounded-xl border border-white/10 bg-[#0B1120] py-16 text-center">
                        <Search size={32} className="mb-4 text-gray-500" />

                        <h3 className="text-base font-semibold text-white">
                            No projects found
                        </h3>

                        <p className="mt-2 text-sm text-gray-400">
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

    )
}

export default page
