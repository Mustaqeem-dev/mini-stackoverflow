import Image from "next/image";
import Link from 'next/link';

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <h1 className="text-3xl font-bold mb-4">Welcome to Mini Stack Overflow!</h1>
        
        <div className="flex gap-4 mb-8">
          <Link
            href="/ask"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Ask a Question
          </Link>
          <Link
            href="/questions"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
          >
            Answer Questions
          </Link>
        </div>
      
      </main>
   
    </div>
  );
}
