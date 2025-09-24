"use client";
import { use } from "react";
import { useQuery } from "@tanstack/react-query";
import api from "../../../lib/api";
import AnswerForm from "../../../components/AnswerForm";

export default function QuestionPage({ params }) {
  // In Next.js 15 params can be a Promise; unwrap it using React.use()
  const resolvedParams = use(params);
  const id = resolvedParams?.id;

  const fetchQuestion = async () => {
    const res = await api.get(`/questions/${id}`);
    return res.data;
  };

  const { data, isLoading, isError } = useQuery({
    queryKey: ["question", id],
    queryFn: fetchQuestion,
    enabled: Boolean(id),
  });

  if (isLoading) return <div className="p-4">Loading question...</div>;
  if (isError) return <div className="p-4 text-red-600">Error loading question.</div>;

  const question = data?.question || data; // adapt to possible shapes

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-2xl font-semibold">{question.title}</h1>
      <p className="mt-2 text-gray-700">{question.body}</p>
      <div className="mt-4">
        <h2 className="text-lg font-medium">Answers</h2>
        {question.answers && question.answers.length > 0 ? (
          <ul className="mt-2 space-y-3">
            {question.answers.map((a) => (
              <li key={a._id} className="rounded border p-3">
                <p className="text-sm">{a.body}</p>
                <p className="mt-2 text-xs text-gray-500">By {a.author?.username || a.author}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-sm text-gray-600">No answers yet — be the first to answer!</p>
        )}
      </div>

      <div className="mt-6">
        <h3 className="text-md font-medium">Your Answer</h3>
        <AnswerForm questionId={id} />
      </div>
    </div>
  );
}
// (removed duplicate placeholder export)
