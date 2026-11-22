
import { signIn } from "@/auth";

export default function GitHubSignIn() {
  return (
    <form
      action={async () => {
        "use server";
        await signIn("github", { redirectTo: "/portfolio" });
      }}
    >
      <button
        type="submit"
        className="rounded-xl bg-white px-5 py-3 font-medium text-black transition hover:bg-gray-200"
      >
        Continue with GitHub
      </button>
    </form>
  );
}

