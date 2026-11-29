

"use client";

import { useGithubRepositories } from "@/features/github/hooks/useGithubRepositories";
import React from "react";
import Header from "@/components/layout/Header";

const page = () => {
    const {
        data: repositories,
        isPending,
        isError,
    } = useGithubRepositories();


    return (
        <div className="min-h-screen w-full min-w-0 overflow-x-hidden bg-white text-[#0F172A] dark:bg-[#070B14] dark:text-white">
            <Header />

            <div className="w-full min-w-0 max-w-full px-4 sm:px-6 md:px-6 lg:px-8 max-md:mt-5 space-y-2 pt-5">

                {isPending && (
                    <p className="text-slate-500 dark:text-gray-400">
                        Loading repositories...
                    </p>
                )}

                {isError && (
                    <p className="text-red-500 dark:text-red-400">
                        Failed to load repositories.
                    </p>
                )}

                {repositories?.map((repo) => (
                    <a
                        key={repo.id}
                        href={repo.html_url}
                        target="_blank"
                        rel="noreferrer"
                        className="block w-full min-w-0 max-w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-4 transition hover:bg-slate-100 dark:border-white/10 dark:bg-[#0B1428] dark:hover:bg-[#101e35]"
                    >
                        <h3 className="font-semibold break-words">
                            {repo.name}
                        </h3>

                        <p className="mt-2 break-words text-sm text-slate-500 dark:text-gray-400">
                            {repo.description || "No description"}
                        </p>

                        <p className="mt-3 text-xs text-slate-500 dark:text-gray-500">
                            ⭐ {repo.stargazers_count} · {repo.language || "Unknown"}
                        </p>
                    </a>
                ))}
            </div>
        </div>
    );
};

export default page;


