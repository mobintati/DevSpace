import React from 'react'
import GithubLoginButton from "@/features/auth/components/GithubLoginButton";

const page = () => {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#070B14] px-4">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0D1422] p-8 shadow-2xl">

        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-white">
            Welcome Back
          </h1>

          <p className="mt-3 text-sm text-gray-400">
            Sign in to your DevSpace account
          </p>
        </div>

        <GithubLoginButton />

        <p className="mt-8 text-center text-xs text-gray-500">
          Secure authentication powered by GitHub
        </p>

      </div>
    </main>
  
   
  )
}

export default page
