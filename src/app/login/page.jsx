// src/app/auth/login/page.jsx
"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import api from "../../lib/api";
import useAuthStore from "../../lib/store";

export default function LoginPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // useMutation for the login POST
  const loginMutation = useMutation({
    mutationFn: async (credentials) => {
      const res = await api.post("/auth/login", credentials);
      return res.data;
    },
  onSuccess: (data) => {
  console.log("Login response:", data); // Add this line
  const token = data.token;
  const user = data.user ?? data;
  setAuth(user, token);
  router.push("/");
}
  });

  const onSubmit = (e) => {
    e.preventDefault();
    loginMutation.mutate({ email, password });
  };

return (
    <div className="max-w-xl mx-auto mt-12 bg-white p-8 rounded shadow">
        <h1 className="text-2xl text-black font-bold mb-6 text-center">Login</h1>

        <form onSubmit={onSubmit} className="grid gap-4">
            <div className="flex flex-col">
                <label className="mb-1 text-black font-medium">Email</label>
                <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="border rounded px-3  text-black py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>

            <div className="flex flex-col">
                <label className="mb-1 text-black font-medium">Password</label>
                <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="border rounded px-3 py-2 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>

            <button
                type="submit"
                disabled={loginMutation.isLoading}
                className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition disabled:opacity-60"
            >
                {loginMutation.isLoading ? "Logging in..." : "Login"}
            </button>
        </form>

        {loginMutation.isError && (
            <p className="text-red-600 mt-4 text-center">
                {loginMutation.error?.response?.data?.message || loginMutation.error?.message}
            </p>
        )}

        <div className="mt-6 text-center">
            <span className="text-gray-700">Don't have an account?</span>
            <button
                type="button"
                onClick={() => router.push("/signup")}
                className="ml-2 text-blue-600 hover:underline font-medium hover:cursor-pointer"
            >
                Sign up
            </button>
        </div>
    </div>
);
}
