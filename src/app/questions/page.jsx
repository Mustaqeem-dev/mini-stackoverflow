"use client";


import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import api from "../../lib/api";
import Link from "next/link";
import AnswerForm from "../../components/AnswerForm";
import useAuthStore from "../../lib/store";
import { useRouter } from "next/navigation";

export default function QuestionsPage() {
  const [openAnswerFor, setOpenAnswerFor] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState(null);
  const token = useAuthStore((s) => s.token);
  const router = useRouter();

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["questions"],
    queryFn: async () => {
      const res = await api.get("/questions");
      return res.data;
    },
  });

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) {
      setSearchResults(null);
      return;
    }
    try {
      const res = await api.get(`/questions/search?q=${encodeURIComponent(searchTerm)}`);
      setSearchResults(res.data.questions || res.data);
    } catch (err) {
      console.error('Search error', err);
    }
  };

  const questionsToRender = searchResults || data?.questions || [];

  if (data) {
    console.log("Questions data:", data);
  }

  return (
    <div className="max-w-2xl mx-auto mt-12 bg-white p-8 rounded shadow">
      <h1 className="text-2xl text-black font-bold mb-6 text-center">Questions</h1>

      {searchResults && (
        <p className="text-sm text-gray-600 mb-4">Search results for "{searchTerm}" — {questionsToRender.length} found</p>
      )}

      <form onSubmit={handleSearch} className="mb-6 flex gap-2">
        <input
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 border rounded px-3 py-2"
          placeholder="Search topics or keywords"
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded">Search</button>
        <button
          type="button"
          onClick={() => { setSearchTerm(''); setSearchResults(null); refetch(); }}
          className="ml-2 bg-gray-200 px-3 py-2 rounded"
        >
          Clear
        </button>
      </form>

      {isLoading && <p>Loading questions...</p>}
      {isError && (
        <p className="text-red-600 text-center">{error?.response?.data?.message || error?.message}</p>
      )}
      {questionsToRender && questionsToRender.length === 0 && (
        <p className="text-gray-600 text-center">No questions found.</p>
      )}
      {questionsToRender && questionsToRender.length > 0 && (
        <ul className="space-y-6">
          {questionsToRender.map((q) => {
            const qid = q._id || q.id;
            const isActive = openAnswerFor === qid;
            return (
              <li key={qid} className="border-b pb-4">
                <h2 className="text-lg font-semibold text-blue-900 mb-1">
                  <Link href={`/questions/${qid}`} className="hover:underline">
                    {q.title}
                  </Link>
                </h2>
                <p className="text-gray-800 mb-2">{q.body}</p>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-500">Asked by: {q.author?.username || "Unknown"}</span>
                  <button
                    onClick={() => {
                      if (!token) {
                        router.push("/login");
                        return;
                      }
                      setOpenAnswerFor(isActive ? null : qid);
                    }}
                    className="ml-4 text-sm bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                  >
                    {isActive ? "Cancel" : "Answer"}
                  </button>
                </div>
                {/* Show answers below the question */}
                {q.answers && q.answers.length > 0 && (
                  <div className="mt-4">
                    <h3 className="text-md font-semibold mb-2 text-gray-800">Answers</h3>
                    <ul className="space-y-2">
                      {q.answers.map((a) => (
                        <li key={a._id} className="rounded border p-2">
                          <p className="text-sm font-bold text-gray-900">{a.body}</p>
                          <p className="mt-1 text-xs text-gray-500">By {a.author?.username || a.author}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {/* Answer form toggle */}
                {isActive && (
                  <div className="mt-3">
                    <AnswerForm questionId={qid} />
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
