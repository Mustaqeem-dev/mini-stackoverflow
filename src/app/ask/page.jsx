"use client";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import api from "../../lib/api";

export default function AskPage() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const router = useRouter();

  const createQuestion = useMutation({
    mutationFn: async (question) => {
      const res = await api.post("/questions", question);
      return res.data;
    },
    onSuccess: () => {
      router.push("/questions");
    },
  });

  const onSubmit = (e) => {
    e.preventDefault();
    createQuestion.mutate({ title, body });
  };

  return (
    <div className="max-w-xl mx-auto mt-12 bg-white p-8 rounded shadow">
      <h1 className="text-2xl text-black font-bold mb-6 text-center">Ask a Question</h1>
      <form onSubmit={onSubmit} className="grid gap-4">
        <div className="flex flex-col">
          <label className="mb-1 text-black font-medium">Title</label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border rounded px-3 py-2 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your question title"
          />
        </div>
        <div className="flex flex-col">
          <label className="mb-1 text-black font-medium">Body</label>
          <textarea
            required
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="border rounded px-3 py-2 text-black min-h-[120px] focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Describe your question in detail"
          />
        </div>
        <button
          type="submit"
          disabled={createQuestion.isLoading}
          className="bg-yellow-400 text-blue-900 py-2 rounded hover:bg-yellow-500 transition font-bold disabled:opacity-60"
        >
          {createQuestion.isLoading ? "Posting..." : "Post Question"}
        </button>
      </form>
      {createQuestion.isError && (
        <p className="text-red-600 mt-4 text-center">
          {createQuestion.error?.response?.data?.message || createQuestion.error?.message}
        </p>
      )}
    </div>
  );
}
