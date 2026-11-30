
"use client";

import React, { useState, useEffect } from "react";
import Header from "@/components/layout/Header";

const page = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const [tasks, setTasks] = useState([
        {
            id: 1,
            title: "Design dashboard layout",
            description: "Improve the layout and organize dashboard components.",
            priority: "High",
            status: "todo",
        },
        {
            id: 2,
            title: "Create task management page",
            description: "Build a clean interface for managing daily tasks.",
            priority: "Medium",
            status: "todo",
        },
        {
            id: 3,
            title: "Connect GitHub API",
            description: "Fetch profile information and display repositories.",
            priority: "High",
            status: "progress",
        },
        {
            id: 4,
            title: "Setup project structure",
            description: "Configure the app and organize the components.",
            priority: "Low",
            status: "done",
        },
    ]);

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState("Medium");
    const [status, setStatus] = useState("todo");

    const addTask = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!title.trim()) return;

        setTasks((prev) => [
            ...prev,
            {
                id: Date.now(),
                title: title.trim(),
                description: description.trim(),
                priority,
                status,
            },
        ]);

        setTitle("");
        setDescription("");
        setPriority("Medium");
        setStatus("todo");
        setIsModalOpen(false);
    };

    const todoTasks = tasks.filter((task) => task.status === "todo");
    const progressTasks = tasks.filter((task) => task.status === "progress");
    const doneTasks = tasks.filter((task) => task.status === "done");

    const [isTaskLoaded, setIsTaskLoaded] = useState(false);

    useEffect(() => {
        const savedTask = localStorage.getItem("devspace-tasks");

        if (savedTask) {
            try {
                setTasks(JSON.parse(savedTask));
            } catch (error) {
                console.error("faild to load tasks:", error);
            }
        }

        setIsTaskLoaded(true);
    }, []);

    useEffect(() => {
        if (isTaskLoaded) {
            localStorage.setItem("devspace-tasks", JSON.stringify(tasks));
        }
    }, [tasks, isTaskLoaded]);

    return (
        <div className="min-h-screen bg-white text-[#0F172A] dark:bg-[#070B14] dark:text-white">
            <Header />

            <main className="px-6 py-8 md:px-10">

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center max-sm:space-y-3 sm:justify-between">
                    <div className="max-sm:pt-3">
                        <h1 className="text-2xl font-semibold tracking-tight">
                            My Tasks
                        </h1>

                        <p className="mt-2 text-sm max-sm:pt-2 text-slate-500 dark:text-gray-400">
                            Manage your tasks and keep track of your progress.
                        </p>
                    </div>

                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="flex w-fit items-center gap-2 rounded-lg bg-[#0F172A] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700 dark:bg-white dark:text-[#070B14] dark:hover:bg-gray-200"
                    >
                        <span className="text-lg leading-none">+</span>
                        Add Task
                    </button>
                </div>

                <div className="mt-10">
                    <div className="mb-5 flex items-center justify-between">
                        <h2 className="text-lg font-semibold">Task Board</h2>

                        <button className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:border-white/10 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-white">
                            Filter
                        </button>
                    </div>


                    <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">

                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-white/[0.08] dark:bg-[#0B111E]">
                            <div className="mb-4 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <span className="h-2 w-2 rounded-full bg-gray-400" />
                                    <h3 className="text-sm font-medium">To Do</h3>
                                    <span className="rounded-md bg-slate-200 px-2 py-0.5 text-xs text-slate-500 dark:bg-white/[0.06] dark:text-gray-400">
                                        2
                                    </span>
                                </div>

                                <button className="text-xl text-gray-500 transition hover:text-slate-900 dark:hover:text-white">
                                    +
                                </button>
                            </div>

                            <div className="space-y-3">
                                {todoTasks.map((task) => (
                                    <div
                                        key={task.id}
                                        className="rounded-lg border border-slate-200 bg-white p-4 transition hover:border-slate-300 dark:border-white/[0.08] dark:bg-[#101827] dark:hover:border-white/20"
                                    >
                                        <div className="mb-3 flex items-center justify-between">
                                            <span className="text-xs text-gray-500">
                                                DEVELOPMENT
                                            </span>

                                            <span
                                                className={`rounded-md px-2 py-1 text-xs ${task.priority === "High"
                                                    ? "bg-red-500/10 text-red-400"
                                                    : task.priority === "Medium"
                                                        ? "bg-yellow-500/10 text-yellow-500 dark:text-yellow-400"
                                                        : "bg-emerald-500/10 text-emerald-500 dark:text-emerald-400"
                                                    }`}
                                            >
                                                {task.priority}
                                            </span>
                                        </div>

                                        <h4 className="text-sm font-medium">
                                            {task.title}
                                        </h4>

                                        <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-gray-400">
                                            {task.description || "No description provided."}
                                        </p>

                                        <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3 dark:border-white/[0.06]">
                                            <span className="text-xs text-gray-500">
                                                Mobin
                                            </span>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setTasks((prev) =>
                                                        prev.map((item) =>
                                                            item.id === task.id
                                                                ? { ...item, status: "progress" }
                                                                : item
                                                        )
                                                    )
                                                }
                                                className="rounded-md border border-slate-200 px-2 py-1 text-xs text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:border-white/10 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-white"
                                            >
                                                Start task →
                                            </button>
                                        </div>
                                    </div>
                                ))}

                                {todoTasks.length === 0 && (
                                    <p className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-sm text-gray-500 dark:border-white/10">
                                        No tasks yet
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* In Progress */}
                        <div className="space-y-3">
                            {progressTasks.map((task) => (
                                <div
                                    key={task.id}
                                    className="rounded-lg border border-slate-200 bg-white p-4 transition hover:border-slate-300 dark:border-white/[0.08] dark:bg-[#101827] dark:hover:border-white/20"
                                >
                                    <div className="mb-3 flex items-center justify-between">
                                        <span className="text-xs text-gray-500">
                                            DEVELOPMENT
                                        </span>

                                        <span
                                            className={`rounded-md px-2 py-1 text-xs ${task.priority === "High"
                                                ? "bg-red-500/10 text-red-400"
                                                : task.priority === "Medium"
                                                    ? "bg-yellow-500/10 text-yellow-500 dark:text-yellow-400"
                                                    : "bg-emerald-500/10 text-emerald-500 dark:text-emerald-400"
                                                }`}
                                        >
                                            {task.priority}
                                        </span>
                                    </div>

                                    <h4 className="text-sm font-medium">
                                        {task.title}
                                    </h4>

                                    <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-gray-400">
                                        {task.description || "No description provided."}
                                    </p>

                                    <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-200 pt-3 dark:border-white/[0.06]">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setTasks((prev) =>
                                                    prev.map((item) =>
                                                        item.id === task.id
                                                            ? { ...item, status: "todo" }
                                                            : item
                                                    )
                                                )
                                            }
                                            className="rounded-md border border-slate-200 px-2 py-1 text-xs text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:border-white/10 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-white"
                                        >
                                            ← To Do
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setTasks((prev) =>
                                                    prev.map((item) =>
                                                        item.id === task.id
                                                            ? { ...item, status: "done" }
                                                            : item
                                                    )
                                                )
                                            }
                                            className="rounded-md bg-emerald-500/10 px-2 py-1 text-xs text-emerald-500 hover:bg-emerald-500/20 dark:text-emerald-400"
                                        >
                                            Complete ✓
                                        </button>
                                    </div>
                                </div>
                            ))}

                            {progressTasks.length === 0 && (
                                <p className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-sm text-gray-500 dark:border-white/10">
                                    No tasks in progress
                                </p>
                            )}
                        </div>

                        {/* Done */}
                        <div className="space-y-3">
                            {doneTasks.map((task) => (
                                <div
                                    key={task.id}
                                    className="rounded-lg border border-slate-200 bg-white p-4 transition hover:border-slate-300 dark:border-white/[0.08] dark:bg-[#101827] dark:hover:border-white/20"
                                >
                                    <div className="mb-3 flex items-center justify-between">
                                        <span className="text-xs text-gray-500">
                                            DEVELOPMENT
                                        </span>

                                        <span className="rounded-md bg-emerald-500/10 px-2 py-1 text-xs text-emerald-500 dark:text-emerald-400">
                                            Completed
                                        </span>
                                    </div>

                                    <h4 className="text-sm font-medium">
                                        {task.title}
                                    </h4>

                                    <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-gray-400">
                                        {task.description || "No description provided."}
                                    </p>

                                    <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3 dark:border-white/[0.06]">
                                        <span className="text-xs text-emerald-500 dark:text-emerald-400">
                                            <span className="mr-1">✓</span>
                                            Completed
                                        </span>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setTasks((prev) =>
                                                    prev.map((item) =>
                                                        item.id === task.id
                                                            ? { ...item, status: "progress" }
                                                            : item
                                                    )
                                                )
                                            }
                                            className="rounded-md border border-slate-200 px-2 py-1 text-xs text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:border-white/10 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-white"
                                        >
                                            Reopen
                                        </button>
                                    </div>
                                </div>
                            ))}

                            {doneTasks.length === 0 && (
                                <p className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-sm text-gray-500 dark:border-white/10">
                                    No completed tasks
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                
                {isModalOpen && (
                    <div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
                        onClick={() => setIsModalOpen(false)}
                    >
                        <div
                            className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 text-[#0F172A] shadow-2xl dark:border-white/10 dark:bg-[#0D1422] dark:text-white"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="mb-6 flex items-center justify-between">
                                <div>
                                    <h2 className="text-xl font-semibold">
                                        Create new task
                                    </h2>
                                    <p className="mt-1 text-sm text-slate-500 dark:text-gray-400">
                                        Add a new task to your board.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="text-xl text-gray-400 hover:text-slate-900 dark:hover:text-white"
                                >
                                    ×
                                </button>
                            </div>

                            <form onSubmit={addTask} className="space-y-5">
                                <div>
                                    <label className="mb-2 block text-sm text-slate-600 dark:text-gray-300">
                                        Task title
                                    </label>
                                    <input
                                        autoFocus
                                        required
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        placeholder="Enter task title..."
                                        className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-[#0F172A] outline-none placeholder:text-gray-400 focus:border-blue-500 dark:border-white/10 dark:bg-[#070B14] dark:text-white dark:placeholder:text-gray-600"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm text-slate-600 dark:text-gray-300">
                                        Description
                                    </label>
                                    <textarea
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        placeholder="What needs to be done?"
                                        rows={3}
                                        className="w-full resize-none rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-[#0F172A] outline-none placeholder:text-gray-400 focus:border-blue-500 dark:border-white/10 dark:bg-[#070B14] dark:text-white dark:placeholder:text-gray-600"
                                    />
                                </div>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div>
                                        <label className="mb-2 block text-sm text-slate-600 dark:text-gray-300">
                                            Priority
                                        </label>
                                        <select
                                            value={priority}
                                            onChange={(e) => setPriority(e.target.value)}
                                            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-[#0F172A] outline-none focus:border-blue-500 dark:border-white/10 dark:bg-[#070B14] dark:text-white"
                                        >
                                            <option value="Low">Low</option>
                                            <option value="Medium">Medium</option>
                                            <option value="High">High</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm text-slate-600 dark:text-gray-300">
                                            Status
                                        </label>
                                        <select
                                            value={status}
                                            onChange={(e) => setStatus(e.target.value)}
                                            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-[#0F172A] outline-none focus:border-blue-500 dark:border-white/10 dark:bg-[#070B14] dark:text-white"
                                        >
                                            <option value="todo">To Do</option>
                                            <option value="progress">In Progress</option>
                                            <option value="done">Done</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="flex justify-end gap-3 border-t border-slate-200 pt-5 dark:border-white/[0.08]">
                                    <button
                                        type="button"
                                        onClick={() => setIsModalOpen(false)}
                                        className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-100 dark:border-white/10 dark:text-gray-300 dark:hover:bg-white/5"
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        className="rounded-lg bg-[#0F172A] px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-700 dark:bg-white dark:text-[#070B14] dark:hover:bg-gray-200"
                                    >
                                        Create Task
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default page;


