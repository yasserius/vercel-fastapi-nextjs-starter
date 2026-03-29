"use client";

import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [message, setMessage] = useState<string>("");

  const handleSendHello = async () => {
    try {
      const res = await fetch("/api/hello");
      const data = await res.json();
      setMessage(data.message);
    } catch (error) {
      console.error("Failed to fetch from backend", error);
      setMessage("Error fetching from backend");
    }
  };

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black min-h-screen">
      <main className="flex flex-col items-center justify-center p-24 text-center">
        <h1 className="text-4xl font-bold mb-8 text-black dark:text-white">
          Next.js + FastAPI
        </h1>
        
        <button 
          onClick={handleSendHello}
          className="px-6 py-3 rounded-full bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors mb-6 shadow-md hover:shadow-lg active:scale-95"
        >
          Send hello to backend
        </button>

        {message && (
          <div className="p-4 rounded-xl bg-green-100 dark:bg-green-900/30 border border-green-200 dark:border-green-800 text-green-800 dark:text-green-300 font-medium tracking-wide">
            Backend Response: {message}
          </div>
        )}
      </main>
    </div>
  );
}
