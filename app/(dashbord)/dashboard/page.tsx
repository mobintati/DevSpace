

"use client";

import React from "react";
import Header from "@/components/layout/Header";
import { ArrowUp } from "lucide-react";
import NemodarDash from "@/features/NemodarDash";
import { useProjects } from "@/features/projects/hooks/userprojects";
import { useGithubProfile } from "@/features/github/hooks/useGithubProfile";
import { useGithubRepositories } from "@/features/github/hooks/useGithubRepositories";

function Page() {
  const { data: projects, isLoading: projectsLoading } = useProjects();

  const {
    data: githubProfile,
    isLoading: profileLoading,
    isError: profileError,
  } = useGithubProfile();

  const {
    data: githubRepositories,
    isLoading: repositoriesLoading,
    isError: repositoriesError,
  } = useGithubRepositories();

  const dashcard = [
    {
      id: 1,
      title: "Total Projects",
      value: projectsLoading ? "..." : String(projects?.length ?? 0),
      description: "Loaded projects",
    },
    {
      id: 2,
      title: "GitHub Repositories",
      value: repositoriesLoading
        ? "..."
        : repositoriesError
          ? "Error"
          : String(githubRepositories?.length ?? 0),
      description: "Loaded repositories",
    },
    {
      id: 3,
      title: "Followers",
      value: profileLoading
        ? "..."
        : profileError
          ? "Error"
          : String(githubProfile?.followers ?? 0),
      description: "GitHub followers",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <div className="pt-5 flex max-md:flex-col max-xl:justify-center max-xl:items-center justify-between">
        <div className="pt-2 pl-5">
          <h1 className="text-2xl max-sm:pt-4 text-foreground">
            Good morning
          </h1>

          <p className="text-muted-foreground max-sm:pt-5 text-sm pt-3">
            Here's what's happening with your developer journey today.
          </p>
        </div>

        <div className="max-xl:flex max-xl:items-center max-xl:justify-center">
          <img
            src="/better.png"
            className="max-xl:w-100  max-md:w-90 max-sm:w-80"
            width={300}
            alt="Developer illustration"
          />
        </div>
      </div>
      <div className="flex max-md:flex max-xl:flex-col max-xl:items-center max-xm:pt-5 max-xl:space-y-2 justify-around lg:pt-10">
  {dashcard.map((item) => (
    <div
      className="bg-white dark:bg-[#0B1120] w-60 h-40 p-5 space-y-5 rounded-xl"
      key={item.id}
    >
      <h1 className="text-[#0F172A] dark:text-white text-md pl-1">
        {item.title}
      </h1>

      <h2 className="text-xl text-[#0F172A] dark:text-white pl-1">
        {item.value}
      </h2>

      <p className="text-[#19d3c5] text-sm flex">
        <ArrowUp width={27} className="pb-1.5" />
        {item.description}
      </p>
    </div>
  ))}
</div>  

      <div className="w-[70%] m-auto pt-10 pb-10 max-md:w-[90%]">
        <NemodarDash />
      </div>
    </div>
  );
}

export default Page;

