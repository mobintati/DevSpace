import { NextResponse } from "next/server";
import { auth } from "../../../../auth";
export async function GET() {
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
        `https://api.github.com/users/${username}`,
        {
            headers: {
                Accept: "application/vnd.github+json",
            },
            next: { revalidate: 60 },
        }
    );

    if (!response.ok) {
        return NextResponse.json(
            { error: "Failed to fetch GitHub profile" },
            { status: response.status }
        );
    }

    const profile = await response.json();

    return NextResponse.json(profile);
}