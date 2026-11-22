
import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [GitHub],

  callbacks: {
    async jwt({ token, profile }) {
      if (profile) {
        token.githubUsername = (profile as { login?: string }).login;
      }

      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        (session.user as typeof session.user & {
          githubUsername?: string;
        }).githubUsername = token.githubUsername as string;
      }

      return session;
    },
  },
});
