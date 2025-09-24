"use client";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import api from "../lib/api";
import useAuthStore from "../lib/store";

export default function AnswerForm({ questionId }) {
  const [body, setBody] = useState("");
  const token = useAuthStore((s) => s.token);
  const queryClient = useQueryClient();
  const router = useRouter();

  const mutation = useMutation({
    mutationFn: (newAnswer) =>
      api.post(`/answers`, { ...newAnswer, questionId }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["question", questionId] });
      queryClient.invalidateQueries({ queryKey: ["questions"] });
      setBody("");
    },
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) {
      router.push("/login");
      return;
    }
    if (!body.trim()) return;
    mutation.mutate({ body });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">Your Answer</label>
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        rows={4}
  className="w-full rounded border px-3 py-2 text-black placeholder-gray-700 bg-white focus:bg-white focus:text-black"
        placeholder="Write your answer here..."
      />
      <div>
        <button
          type="submit"
          className="inline-flex items-center rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
        >
          {mutation.isPending ? "Posting..." : "Post Answer"}
        </button>
        {mutation.isError && (
          <p className="text-sm text-red-600">Error posting answer. Try again.</p>
        )}
      </div>
    </form>
  );
}
