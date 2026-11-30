"use client";

import Header from "@/components/layout/Header";
import { useGithubProfile } from "@/features/github/hooks/useGithubProfile";
import { MapPin, Users, GitFork, BookMarked, ExternalLink } from "lucide-react";

const Page = () => {
    const { data, isLoading, isError } = useGithubProfile();

    return (
        <div className="min-h-screen bg-white text-[#0F172A] dark:bg-[#070B14] dark:text-white">
            <Header />

            <main className="mx-auto w-full max-w-7xl px-6 py-8">
                <div className="mb-8">
                    <p className="text-sm font-medium text-violet-500">DEVELOPER WORKSPACE</p>
                    <h1 className="mt-2 text-2xl font-semibold">GitHub</h1>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                        Your GitHub account, profile, and activity in one place.
                    </p>
                </div>

                {isLoading && (
                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-500 dark:border-white/10 dark:bg-[#0B1120] dark:text-slate-400">
                        Loading your GitHub profile...
                    </div>
                )}

                {isError && (
                    <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-600 dark:border-red-500/20 dark:bg-red-500/5 dark:text-red-400">
                        Could not load your GitHub profile. Please sign in with GitHub again.
                    </div>
                )}

                {data && (
                    <div className="space-y-6">
                        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-[#0B1120]">
                            <div className="h-32 bg-gradient-to-r from-violet-600/80 via-indigo-600/70 to-sky-500/70" />
                            <div className="px-6 pb-6">
                                <div className="-mt-14 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                                    <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
                                        <img
                                            src={data.avatar_url}
                                            alt={data.login + " GitHub avatar"}
                                            className="h-28 w-28 rounded-2xl border-4 border-slate-50 object-cover shadow-xl dark:border-[#0B1120]"
                                        />
                                        <div className="pb-1">
                                            <h2 className="text-2xl font-semibold">
                                                {data.name || data.login}
                                            </h2>
                                            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                                @{data.login}
                                            </p>
                                        </div>
                                    </div>

                                    <a
                                        href={data.html_url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium transition hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
                                    >
                                        View GitHub <ExternalLink size={15} />
                                    </a>
                                </div>

                                {data.bio && (
                                    <p className="mt-6 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">
                                        {data.bio}
                                    </p>
                                )}

                                {data.location && (
                                    <div className="mt-4 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                                        <MapPin size={16} />
                                        {data.location}
                                    </div>
                                )}
                            </div>
                        </section>

                        <section className="grid gap-4 sm:grid-cols-3">
                            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-white/10 dark:bg-[#0B1120]">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-slate-500 dark:text-slate-400">Public repositories</span>
                                    <BookMarked className="text-violet-500" size={19} />
                                </div>
                                <p className="mt-3 text-3xl font-semibold tabular-nums">{data.public_repos}</p>
                            </div>

                            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-white/10 dark:bg-[#0B1120]">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-slate-500 dark:text-slate-400">Followers</span>
                                    <Users className="text-violet-500" size={19} />
                                </div>
                                <p className="mt-3 text-3xl font-semibold tabular-nums">{data.followers}</p>
                            </div>

                            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-white/10 dark:bg-[#0B1120]">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-slate-500 dark:text-slate-400">Following</span>
                                    <GitFork className="text-violet-500" size={19} />
                                </div>
                                <p className="mt-3 text-3xl font-semibold tabular-nums">{data.following}</p>
                            </div>
                        </section>
                    </div>
                )}
            </main>
        </div>
    );
};

export default Page;
