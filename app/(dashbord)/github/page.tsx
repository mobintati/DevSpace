

"use client";

import Header from "@/components/layout/Header";
import { useGithubProfile } from "@/features/github/hooks/useGithubProfile";

const Page = () => {
    const { data, isLoading, isError } = useGithubProfile();

    return (
        <div className="min-h-screen bg-white text-[#0F172A] dark:bg-[#070B14] dark:text-white">
            <Header />

            <main className="max-md:w-100 max-w-7xl px-6 py-8">
                <h1 className="mb-6 text-2xl font-semibold">
                    GitHub Profile
                </h1>

                {isLoading && (
                    <p className="text-gray-500 dark:text-gray-400">
                        Loading profile...
                    </p>
                )}

                {isError && (
                    <p className="text-red-500 dark:text-red-400">
                        Failed to load GitHub profile.
                    </p>
                )}

                {data && (
                    <section className="flex max-sm:w-70 max-lg:w-110 max-md:w-100 flex-col gap-5 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:flex-row sm:items-center dark:border-white/10 dark:bg-white/[0.03]">
                        <img
                            src={data.avatar_url}
                            alt={data.login}
                            className="h-24 w-24 rounded-full border border-slate-200 dark:border-white/10"
                        />

                        <div className="min-w-0 flex-1">
                            <h2 className="text-xl font-semibold">
                                {data.name || data.login}
                            </h2>

                            <p className="mt-1 text-sm text-slate-500 dark:text-gray-400">
                                @{data.login}
                            </p>

                            {data.bio && (
                                <p className="mt-3 text-slate-700 dark:text-gray-300">
                                    {data.bio}
                                </p>
                            )}

                            <div className="mt-4 flex flex-wrap gap-5 text-sm text-slate-500 dark:text-gray-400">
                                <span>
                                    <strong className="text-[#0F172A] dark:text-white">
                                        {data.followers}
                                    </strong>{" "}
                                    Followers
                                </span>

                                <span>
                                    <strong className="text-[#0F172A] dark:text-white">
                                        {data.following}
                                    </strong>{" "}
                                    Following
                                </span>

                                <span>
                                    <strong className="text-[#0F172A] dark:text-white">
                                        {data.public_repos}
                                    </strong>{" "}
                                    Repositories
                                </span>
                            </div>

                            <a
                                href={data.html_url}
                                target="_blank"
                                rel="noreferrer"
                                className="mt-5 inline-flex rounded-lg border border-slate-200 px-4 py-2 text-sm transition hover:bg-slate-100 dark:border-white/10 dark:hover:bg-white/10"
                            >
                                View GitHub Profile
                            </a>
                        </div>
                    </section>
                )}
            </main>
        </div>
    );
};

export default Page;


