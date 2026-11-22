import { auth } from "../../../../auth";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const session = await auth();

    const username = (
      session?.user as { githubUsername?: string } | undefined
    )?.githubUsername;

    if (!username) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const response = await fetch(
      `https://api.github.com/users/${username}/repos?per_page=10&sort=updated`,
      {
        headers: {
          Accept: "application/vnd.github+json",
        },
      }
    );

    if (!response.ok) {
      return NextResponse.json(
        { error: "Failed to fetch GitHub repositories" },
        { status: response.status }
      );
    }

    const repositories = await response.json();

    return NextResponse.json(repositories);
  } catch (error) {
    console.error("GitHub repositories error:", error);

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

