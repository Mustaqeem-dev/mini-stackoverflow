"use client";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import api from "../../lib/api";
import useAuthStore from "../../lib/store";

export default function SignupPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signupMutation = useMutation({
    mutationFn: async (userData) => {
      const res = await api.post("/auth/signup", userData);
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
    signupMutation.mutate({ username, email, password });
  };

  return (
    <div className="max-w-xl mx-auto mt-12 bg-white p-8 rounded shadow">
      <h1 className="text-2xl text-black font-bold mb-6 text-center">Sign Up</h1>
      <form onSubmit={onSubmit} className="grid gap-4">
        <div className="flex flex-col">
          <label className="mb-1 text-black font-medium">Username</label>
          <input
            type="text"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="border rounded px-3 py-2 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex flex-col">
          <label className="mb-1 text-black font-medium">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border rounded px-3 py-2 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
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
          disabled={signupMutation.isLoading}
          className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition disabled:opacity-60"
        >
          {signupMutation.isLoading ? "Signing up..." : "Sign Up"}
        </button>
      </form>
      {signupMutation.isError && (
        <p className="text-red-600 mt-4 text-center">
          {signupMutation.error?.response?.data?.message || signupMutation.error?.message}
        </p>
      )}
    </div>
  );
}
